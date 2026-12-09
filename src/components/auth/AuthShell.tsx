import Link from "next/link";

export function AuthShell({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <main className="mx-auto grid min-h-[calc(100vh-60px)] max-w-5xl items-center gap-8 px-4 py-10 md:grid-cols-2">
      <section aria-hidden="true" className="relative hidden overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 via-brand-600 to-accent-500 p-10 text-white shadow-2xl md:block">
        <div className="animate-float text-7xl">🎓</div>
        <h2 className="mt-6 text-3xl font-extrabold leading-tight">Aprende a tu ritmo, donde quieras.</h2>
        <ul className="mt-6 space-y-3 text-white/90">
          <li>✅ Cursos de instructores expertos</li>
          <li>✅ Filtra por nivel, idioma y precio</li>
          <li>✅ Opciones gratuitas para empezar hoy</li>
        </ul>
        <div className="absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-white/10" />
        <div className="absolute -right-4 top-10 h-24 w-24 rounded-full bg-white/10" />
      </section>
      <section className="rounded-3xl bg-white p-8 shadow-xl ring-1 ring-black/5">
        <h1 className="text-3xl font-extrabold text-gray-900">{title}</h1>
        <p className="mb-6 mt-1 text-gray-600">{subtitle}</p>
        {children}
        <p className="mt-6 text-center text-xs text-gray-500">
          <Link href="/" className="underline hover:text-brand-700">Volver al inicio</Link>
        </p>
      </section>
    </main>
  );
}
