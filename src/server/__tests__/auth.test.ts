// @vitest-environment node
import bcrypt from "bcryptjs";
import { beforeEach, describe, expect, it, vi } from "vitest";

const findUnique = vi.fn();
const create = vi.fn();
vi.mock("@/lib/db", () => ({ db: { user: { findUnique: (...a: unknown[]) => findUnique(...a), create: (...a: unknown[]) => create(...a) } } }));

import { authenticate, EMAIL_TAKEN, INVALID_CREDENTIALS, registerUser } from "@/server/auth";

const valid = { name: "Ana Pérez", email: "Ana@Example.com", password: "clave1234", confirmPassword: "clave1234" };

beforeEach(() => {
  findUnique.mockReset();
  create.mockReset();
});

describe("registerUser", () => {
  it("crea la cuenta, normaliza el correo y guarda un hash (no la contraseña)", async () => {
    findUnique.mockResolvedValue(null);
    create.mockImplementation(async ({ data }) => ({ id: "u1", role: "student", ...data }));
    const r = await registerUser(valid);
    expect(r.ok).toBe(true);
    const data = create.mock.calls[0][0].data;
    expect(data.email).toBe("ana@example.com");
    expect(data.passwordHash).not.toBe("clave1234");
    expect(await bcrypt.compare("clave1234", data.passwordHash)).toBe(true);
    if (r.ok) expect(r.user).not.toHaveProperty("passwordHash");
  });

  it("rechaza un correo ya registrado", async () => {
    findUnique.mockResolvedValue({ id: "u1" });
    const r = await registerUser(valid);
    expect(r).toMatchObject({ ok: false, error: EMAIL_TAKEN });
    expect(create).not.toHaveBeenCalled();
  });

  it("maneja la carrera de correo duplicado (P2002)", async () => {
    findUnique.mockResolvedValue(null);
    create.mockRejectedValue({ code: "P2002" });
    expect(await registerUser(valid)).toMatchObject({ ok: false, error: EMAIL_TAKEN });
  });

  it.each([
    ["correo inválido", { email: "no-es-correo" }, "email"],
    ["correo vacío", { email: "" }, "email"],
    ["nombre corto", { name: "A" }, "name"],
    ["contraseña corta", { password: "a1", confirmPassword: "a1" }, "password"],
    ["contraseña sin número", { password: "sololetras", confirmPassword: "sololetras" }, "password"],
    ["contraseña sin letra", { password: "12345678", confirmPassword: "12345678" }, "password"],
    ["contraseñas distintas", { confirmPassword: "otra12345" }, "confirmPassword"],
  ])("rechaza: %s", async (_n, override, field) => {
    const r = await registerUser({ ...valid, ...override });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.fieldErrors?.[field]?.length).toBeGreaterThan(0);
    expect(findUnique).not.toHaveBeenCalled();
  });

  it("rechaza entradas que no son objeto o con tipos incorrectos", async () => {
    expect((await registerUser(null)).ok).toBe(false);
    expect((await registerUser({ name: 1, email: {}, password: [], confirmPassword: null })).ok).toBe(false);
  });
});

describe("authenticate", () => {
  const hash = bcrypt.hashSync("clave1234", 10);
  const user = { id: "u1", name: "Ana", email: "ana@example.com", role: "student", passwordHash: hash };

  it("acepta credenciales correctas (correo sin distinguir mayúsculas)", async () => {
    findUnique.mockResolvedValue(user);
    const r = await authenticate({ email: "ANA@example.com", password: "clave1234" });
    expect(findUnique).toHaveBeenCalledWith({ where: { email: "ana@example.com" } });
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.user).toEqual({ id: "u1", name: "Ana", email: "ana@example.com", role: "student" });
  });

  it("contraseña incorrecta", async () => {
    findUnique.mockResolvedValue(user);
    expect(await authenticate({ email: user.email, password: "equivocada1" })).toEqual({ ok: false, error: INVALID_CREDENTIALS });
  });

  it("la cuenta no existe: mismo mensaje genérico (no revela si el correo está registrado)", async () => {
    findUnique.mockResolvedValue(null);
    expect(await authenticate({ email: "nadie@example.com", password: "clave1234" })).toEqual({ ok: false, error: INVALID_CREDENTIALS });
  });

  it("campos vacíos o correo inválido no consultan la base de datos", async () => {
    const r1 = await authenticate({ email: "", password: "" });
    const r2 = await authenticate({ email: "x", password: "clave1234" });
    expect(r1.ok).toBe(false);
    expect(r2.ok).toBe(false);
    if (!r1.ok) expect(r1.fieldErrors?.email && r1.fieldErrors?.password).toBeTruthy();
    expect(findUnique).not.toHaveBeenCalled();
  });

  it("no acepta un hash como contraseña ni inyección SQL como correo", async () => {
    findUnique.mockResolvedValue(user);
    expect((await authenticate({ email: user.email, password: hash })).ok).toBe(false);
    expect((await authenticate({ email: "' OR 1=1 --", password: "x" })).ok).toBe(false);
  });
});
