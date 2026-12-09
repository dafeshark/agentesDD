import { logoutAction } from "@/app/auth-actions";
import { getCurrentUser } from "@/server/session";

export async function UserMenu() {
  const user = await getCurrentUser();
  if (!user) return null;
  return (
    <div className="flex items-center justify-end gap-3 border-b border-gray-200 px-4 py-2 text-sm">
      <span className="text-gray-800">Hola, {user.name}</span>
      <form action={logoutAction}>
        <button type="submit" className="text-blue-700 underline focus-visible:ring-2 focus-visible:ring-blue-700">
          Cerrar sesión
        </button>
      </form>
    </div>
  );
}
