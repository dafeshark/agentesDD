import { cookies } from "next/headers";
import { SESSION_COOKIE, SESSION_MAX_AGE, signSession, verifySession } from "@/lib/session";
import type { SessionUser } from "@/server/auth";

export async function createSession(user: SessionUser): Promise<void> {
  const token = await signSession({ sub: user.id, name: user.name, email: user.email, role: user.role });
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
}

export async function destroySession(): Promise<void> {
  (await cookies()).delete(SESSION_COOKIE);
}

export async function getCurrentUser(): Promise<SessionUser | null> {
  const s = await verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  return s ? { id: s.sub, name: s.name, email: s.email, role: s.role } : null;
}
