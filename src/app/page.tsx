import Link from "next/link";
import { getCurrentUser } from "@/server/session";

const FEATURES = [
  { icon: "🎯", title: "Cursos para todos los niveles", text: "Desde principiante hasta avanzado, en español, inglés y portugués." },
  { icon: "🔎", title: "Encuentra lo que buscas", text: "Busca por tema y filtra por categoría, idioma y precio en segundos." },
  { icon: "🆓", title: "Opciones gratuitas", text: "Empieza hoy mismo con cursos sin costo y avanza a tu ritmo." },
];

export default async function Home() {
  const user = await getCurrentUser();
  return (
    <main>
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-900 via-brand-700 to-accent-500 text-white">
        <div aria-hidden="true" className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
        <div aria-hidden="true" className="absolute -right-10 bottom-0 h-80 w-80 rounded-full bg-accent-400/30 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-20 sm:px-6 md:grid-cols-2 lg:px-8 lg:py-28">
          <div>
            <p className="inline-block rounded-full bg-white/15 px-4 py-1 text-sm font-medium">🚀 Plataforma de cursos en línea</p>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Aprende nuevas habilidades <span className="text-accent-400">sin límites</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-white/90">
              Explora cientos de cursos de instructores expertos y avanza hacia tus metas profesionales.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/courses" className="rounded-full bg-white px-7 py-3 font-semibold text-brand-700 shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl">
                Ver catálogo
              </Link>
              {user ? (
                <Link href="/profile" className="rounded-full border-2 border-white/70 px-7 py-3 font-semibold text-white hover:bg-white/15">
                  Mi perfil
                </Link>
              ) : (
                <Link href="/register" className="rounded-full border-2 border-white/70 px-7 py-3 font-semibold text-white hover:bg-white/15">
                  Crear cuenta gratis
                </Link>
              )}
            </div>
          </div>
          <div aria-hidden="true" className="hidden justify-center md:flex">
            <div className="animate-float rounded-3xl bg-white/15 p-10 text-9xl shadow-2xl backdrop-blur">🎓</div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-extrabold text-gray-900">¿Por qué aprender con nosotros?</h2>
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {FEATURES.map((f) => (
            <li key={f.title} className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-xl">
              <span aria-hidden="true" className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-2xl">{f.icon}</span>
              <h3 className="mt-4 text-lg font-bold text-gray-900">{f.title}</h3>
              <p className="mt-1 text-gray-700">{f.text}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
