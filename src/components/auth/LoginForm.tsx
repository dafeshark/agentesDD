"use client";

import Link from "next/link";
import { useActionState } from "react";
import { loginAction, type AuthFormState } from "@/app/auth-actions";
import { Field } from "./Field";

export function LoginForm({ next }: { next?: string }) {
  const [state, action, pending] = useActionState<AuthFormState, FormData>(loginAction, {});
  return (
    <form action={action} noValidate className="space-y-4">
      {next ? <input type="hidden" name="next" value={next} /> : null}
      {state.error ? (
        <div role="alert" className="rounded-md border border-red-300 bg-red-50 p-3 text-sm text-red-800">
          {state.error}
        </div>
      ) : null}
      <Field id="email" name="email" label="Correo electrónico" type="email" autoComplete="email"
        defaultValue={state.values?.email} errors={state.fieldErrors?.email} />
      <Field id="password" name="password" label="Contraseña" type="password" autoComplete="current-password"
        errors={state.fieldErrors?.password} />
      <button type="submit" disabled={pending}
        className="w-full rounded-md bg-gradient-to-r from-brand-600 to-accent-500 px-4 py-2.5 font-semibold text-white shadow-md hover:opacity-95 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-600 disabled:opacity-60">
        {pending ? "Ingresando…" : "Iniciar sesión"}
      </button>
      <p className="text-center text-sm text-gray-700">
        ¿No tienes cuenta?{" "}
        <Link href="/register" className="font-medium text-brand-700 underline">Regístrate</Link>
      </p>
    </form>
  );
}
