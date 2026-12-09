import { AuthShell } from "@/components/auth/AuthShell";
import { RegisterForm } from "@/components/auth/RegisterForm";

export const metadata = { title: "Crear cuenta" };

export default function RegisterPage() {
  return (
    <AuthShell title="Crear cuenta" subtitle="Únete gratis y empieza a aprender hoy.">
      <RegisterForm />
    </AuthShell>
  );
}
