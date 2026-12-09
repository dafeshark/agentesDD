import { AuthShell } from "@/components/auth/AuthShell";
import { safeNext } from "@/lib/safe-redirect";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata = { title: "Iniciar sesión" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string | string[] }> }) {
  const sp = await searchParams;
  const raw = Array.isArray(sp.next) ? sp.next[0] : sp.next;
  return (
    <AuthShell title="Iniciar sesión" subtitle="Bienvenido de nuevo. Ingresa para continuar aprendiendo.">
      <LoginForm next={raw ? safeNext(raw) : undefined} />
    </AuthShell>
  );
}
