import { RegisterForm } from "@/components/auth/RegisterForm";

export const metadata = { title: "Crear cuenta" };

export default function RegisterPage() {
  return (
    <main className="mx-auto max-w-md p-8">
      <h1 className="mb-6 text-2xl font-bold">Crear cuenta</h1>
      <RegisterForm />
    </main>
  );
}
