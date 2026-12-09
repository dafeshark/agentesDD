import Link from "next/link";
import { logoutAction } from "@/app/auth-actions";
import { getCurrentUser } from "@/server/session";
import { Avatar } from "./Avatar";

export async function SiteHeader() {
  const user = await getCurrentUser();
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-gradient-to-r from-brand-900 via-brand-700 to-brand-600 shadow-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 text-xl font-extrabold tracking-tight text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
          <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 text-lg">🎓</span>
          Aprendia
        </Link>

        <nav aria-label="Principal" className="flex items-center gap-2 sm:gap-4">
          <Link href="/courses" className="rounded-lg px-3 py-2 text-sm font-medium text-white/90 hover:bg-white/15 hover:text-white focus-visible:outline-2 focus-visible:outline-white">
            Catálogo
          </Link>

          {user ? (
            <details className="group relative">
              <summary className="flex cursor-pointer list-none items-center gap-2 rounded-full bg-white/10 py-1 pl-1 pr-3 text-sm font-medium text-white hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white [&::-webkit-details-marker]:hidden">
                <Avatar name={user.name} />
                <span className="hidden max-w-32 truncate sm:inline">{user.name}</span>
                <span aria-hidden="true" className="text-xs transition-transform group-open:rotate-180">▾</span>
              </summary>
              <div className="absolute right-0 mt-2 w-64 overflow-hidden rounded-xl bg-white text-gray-900 shadow-2xl ring-1 ring-black/5">
                <div className="border-b border-gray-100 bg-brand-50 px-4 py-3">
                  <p className="truncate font-semibold">{user.name}</p>
                  <p className="truncate text-sm text-gray-600">{user.email}</p>
                </div>
                <Link href="/profile" className="block px-4 py-2.5 text-sm hover:bg-brand-50 focus-visible:bg-brand-50">
                  👤 Mi perfil
                </Link>
                <form action={logoutAction}>
                  <button type="submit" className="w-full px-4 py-2.5 text-left text-sm text-red-700 hover:bg-red-50 focus-visible:bg-red-50">
                    ↩ Cerrar sesión
                  </button>
                </form>
              </div>
            </details>
          ) : (
            <>
              <Link href="/login" className="rounded-lg px-3 py-2 text-sm font-medium text-white hover:bg-white/15">
                Iniciar sesión
              </Link>
              <Link href="/register" className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-brand-700 shadow hover:bg-brand-50">
                Registrarse
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
