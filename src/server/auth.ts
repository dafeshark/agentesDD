import bcrypt from "bcryptjs";
import { db } from "@/lib/db";
import { loginSchema, registerSchema, type FieldErrors } from "@/lib/validators/auth";

export type SessionUser = { id: string; name: string; email: string; role: string };

export type AuthResult =
  | { ok: true; user: SessionUser }
  | { ok: false; error: string; fieldErrors?: FieldErrors };

export const INVALID_CREDENTIALS = "Correo o contraseña incorrectos";
export const EMAIL_TAKEN = "Ya existe una cuenta con este correo";

// Hash ficticio: se compara cuando el usuario no existe para que la respuesta
// tarde lo mismo y no se pueda averiguar qué correos están registrados.
const DUMMY_HASH = bcrypt.hashSync("dummy-password-for-timing", 10);

function toSessionUser(u: SessionUser): SessionUser {
  return { id: u.id, name: u.name, email: u.email, role: u.role };
}

export async function registerUser(input: unknown): Promise<AuthResult> {
  const parsed = registerSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: "Revisa los datos del formulario",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }
  const { name, email, password } = parsed.data;

  const existing = await db.user.findUnique({ where: { email } });
  if (existing) {
    return { ok: false, error: EMAIL_TAKEN, fieldErrors: { email: [EMAIL_TAKEN] } };
  }

  const passwordHash = await bcrypt.hash(password, 10);
  try {
    const user = await db.user.create({ data: { name, email, passwordHash } });
    return { ok: true, user: toSessionUser(user) };
  } catch (e) {
    // Carrera: otro registro con el mismo correo entre el findUnique y el create.
    if (typeof e === "object" && e && "code" in e && e.code === "P2002") {
      return { ok: false, error: EMAIL_TAKEN, fieldErrors: { email: [EMAIL_TAKEN] } };
    }
    throw e;
  }
}

export async function authenticate(input: unknown): Promise<AuthResult> {
  const parsed = loginSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: "Revisa los datos del formulario",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }
  const { email, password } = parsed.data;

  const user = await db.user.findUnique({ where: { email } });
  const valid = await bcrypt.compare(password, user?.passwordHash ?? DUMMY_HASH);
  if (!user || !valid) return { ok: false, error: INVALID_CREDENTIALS };

  return { ok: true, user: toSessionUser(user) };
}
