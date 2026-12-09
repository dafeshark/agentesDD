"use client";

import Link from "next/link";
import { useActionState } from "react";
import { registerAction, type AuthFormState } from "@/app/auth-actions";
import { Field } from "./Field";

export function RegisterForm() {
  const [state, action, pending] = useActionState<AuthFormState, FormData>(registerAction, {});
  const fe = state.fieldErrors;
  return (
    <form action={action} noValidate className="space-y-4">
      {state.error ? (
        <div role="alert" className="rounded-md border border-red-300 bg-red-50 p-3 text-sm text-red-800">
          {state.error}
        </div>
      ) : null}
      <Field id="name" name="name" label="Nombre" autoComplete="name" defaultValue={state.values?.name} errors={fe?.name} />
      <Field id="email" name="email" label="Correo electrónico" type="email" autoComplete="email"
        defaultValue={state.values?.email} errors={fe?.email} />
      <Field id="password" name="password" label="Contraseña (mín. 8, con letra y número)" type="password"
        autoComplete="new-password" errors={fe?.password} />
      <Field id="confirmPassword" name="confirmPassword" label="Confirmar contraseña" type="password"
        autoComplete="new-password" errors={fe?.confirmPassword} />
      <button type="submit" disabled={pending}
        className="w-full rounded-md bg-gradient-to-r from-brand-600 to-accent-500 px-4 py-2.5 font-semibold text-white shadow-md hover:opacity-95 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-600 disabled:opacity-60">
        {pending ? "Creando cuenta…" : "Crear cuenta"}
      </button>
      <p className="text-center text-sm text-gray-700">
        ¿Ya tienes cuenta?{" "}
        <Link href="/login" className="font-medium text-brand-700 underline">Inicia sesión</Link>
      </p>
    </form>
  );
}
