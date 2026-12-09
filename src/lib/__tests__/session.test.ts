// @vitest-environment node
import { SignJWT } from "jose";
import { beforeEach, describe, expect, it } from "vitest";
import { safeNext } from "@/lib/safe-redirect";
import { signSession, verifySession } from "@/lib/session";

const p = { sub: "u1", name: "Ana", email: "ana@example.com", role: "student" };

beforeEach(() => {
  process.env.AUTH_SECRET = "a".repeat(40);
});

describe("sesión JWT", () => {
  it("firma y verifica", async () => {
    expect(await verifySession(await signSession(p))).toEqual(p);
  });
  it("sin token o token basura => null", async () => {
    expect(await verifySession(undefined)).toBeNull();
    expect(await verifySession("")).toBeNull();
    expect(await verifySession("abc.def.ghi")).toBeNull();
  });
  it("token alterado => null", async () => {
    const t = await signSession(p);
    expect(await verifySession(t.slice(0, -2) + (t.endsWith("AA") ? "BB" : "AA"))).toBeNull();
  });
  it("firmado con otro secreto => null", async () => {
    const t = await signSession(p);
    process.env.AUTH_SECRET = "b".repeat(40);
    expect(await verifySession(t)).toBeNull();
  });
  it("token expirado => null", async () => {
    const t = await new SignJWT({}).setProtectedHeader({ alg: "HS256" }).setSubject("u1")
      .setExpirationTime(Math.floor(Date.now() / 1000) - 10).sign(new TextEncoder().encode("a".repeat(40)));
    expect(await verifySession(t)).toBeNull();
  });
  it("token sin sub => null", async () => {
    const t = await new SignJWT({}).setProtectedHeader({ alg: "HS256" }).setExpirationTime("1h")
      .sign(new TextEncoder().encode("a".repeat(40)));
    expect(await verifySession(t)).toBeNull();
  });
  it("exige AUTH_SECRET de al menos 32 caracteres", async () => {
    process.env.AUTH_SECRET = "corto";
    await expect(signSession(p)).rejects.toThrow(/AUTH_SECRET/);
  });
});

describe("safeNext", () => {
  it.each(["/courses", "/courses?q=js&page=2"])("permite %s", (v) => expect(safeNext(v)).toBe(v));
  it.each(["//evil.com", "/\\evil.com", "https://evil.com", "javascript:alert(1)", "", undefined, 5])(
    "bloquea %s", (v) => expect(safeNext(v)).toBe("/courses"));
});
