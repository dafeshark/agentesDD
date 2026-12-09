import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl p-8">
      <h1 className="text-3xl font-bold">Plataforma de cursos</h1>
      <Link className="text-blue-700 underline" href="/courses">
        Ver catálogo
      </Link>
    </main>
  );
}
