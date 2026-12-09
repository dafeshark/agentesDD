import { safeNext } from "@/lib/safe-redirect";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata = { title: "Iniciar sesión" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string | string[] }> }) {
  const sp = await searchParams;
  const raw = Array.isArray(sp.next) ? sp.next[0] : sp.next;
  return (
    <main className="mx-auto max-w-md p-8">
      <h1 className="mb-6 text-2xl font-bold">Iniciar sesión</h1>
      <LoginForm next={raw ? safeNext(raw) : undefined} />
    </main>
  );
}
