"use server";

import { redirect } from "next/navigation";
import { safeNext } from "@/lib/safe-redirect";
import { authenticate, registerUser } from "@/server/auth";
import { createSession, destroySession } from "@/server/session";
import type { FieldErrors } from "@/lib/validators/auth";

export type AuthFormState = {
  error?: string;
  fieldErrors?: FieldErrors;
  values?: { name?: string; email?: string };
};

function str(fd: FormData, key: string): string {
  const v = fd.get(key);
  return typeof v === "string" ? v : "";
}

export async function loginAction(_prev: AuthFormState, fd: FormData): Promise<AuthFormState> {
  const email = str(fd, "email");
  const result = await authenticate({ email, password: str(fd, "password") });
  if (!result.ok) {
    return { error: result.error, fieldErrors: result.fieldErrors, values: { email } };
  }
  await createSession(result.user);
  redirect(safeNext(str(fd, "next")));
}

export async function registerAction(_prev: AuthFormState, fd: FormData): Promise<AuthFormState> {
  const name = str(fd, "name");
  const email = str(fd, "email");
  const result = await registerUser({
    name,
    email,
    password: str(fd, "password"),
    confirmPassword: str(fd, "confirmPassword"),
  });
  if (!result.ok) {
    return { error: result.error, fieldErrors: result.fieldErrors, values: { name, email } };
  }
  await createSession(result.user);
  redirect("/courses");
}

export async function logoutAction(): Promise<void> {
  await destroySession();
  redirect("/login");
}
