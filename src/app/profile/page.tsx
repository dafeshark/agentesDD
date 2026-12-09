import Link from "next/link";
import { redirect } from "next/navigation";
import { logoutAction } from "@/app/auth-actions";
import { Avatar } from "@/components/layout/Avatar";
import { db } from "@/lib/db";
import { ROLE_LABELS, formatMemberSince } from "@/lib/profile";
import { getCurrentUser } from "@/server/session";

export const metadata = { title: "Mi perfil" };

export default async function ProfilePage() {
  const session = await getCurrentUser();
  if (!session) redirect("/login?next=/profile");

  const user = await db.user.findUnique({
    where: { id: session.id },
    select: { id: true, name: true, email: true, role: true, createdAt: true },
  });
  if (!user) redirect("/login");

  const rows: [string, string][] = [
    ["Nombre", user.name],
    ["Correo electrónico", user.email],
    ["Rol", ROLE_LABELS[user.role] ?? user.role],
    ["Miembro desde", formatMemberSince(user.createdAt)],
  ];

  return (
    <>
      <section className="bg-gradient-to-br from-brand-700 via-brand-600 to-accent-500 pb-20 pt-10 text-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h1 className="text-3xl font-extrabold tracking-tight">Mi perfil</h1>
          <p className="mt-1 text-white/90">Consulta la información de tu cuenta.</p>
        </div>
      </section>
      <main className="mx-auto -mt-14 max-w-3xl px-4 pb-12 sm:px-6">
        <div className="overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-black/5">
          <div className="flex flex-col items-center gap-4 bg-brand-50 px-6 py-8 text-center sm:flex-row sm:text-left">
            <Avatar name={user.name} size="xl" />
            <div className="min-w-0">
              <h2 className="truncate text-2xl font-bold text-gray-900">{user.name}</h2>
              <p className="truncate text-gray-600">{user.email}</p>
              <span className="mt-2 inline-block rounded-full bg-brand-600 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
                {ROLE_LABELS[user.role] ?? user.role}
              </span>
            </div>
          </div>
          <dl className="divide-y divide-gray-100 px-6">
            {rows.map(([k, v]) => (
              <div key={k} className="grid gap-1 py-4 sm:grid-cols-3">
                <dt className="text-sm font-medium text-gray-600">{k}</dt>
                <dd className="break-words text-gray-900 sm:col-span-2">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap gap-3 border-t border-gray-100 px-6 py-5">
            <Link href="/courses" className="rounded-full bg-gradient-to-r from-brand-600 to-accent-500 px-5 py-2.5 text-sm font-semibold text-white shadow hover:opacity-95">
              Explorar cursos
            </Link>
            <form action={logoutAction}>
              <button type="submit" className="rounded-full border border-red-300 px-5 py-2.5 text-sm font-semibold text-red-700 hover:bg-red-50">
                Cerrar sesión
              </button>
            </form>
          </div>
        </div>
      </main>
    </>
  );
}
