export const ROLE_LABELS: Record<string, string> = {
  student: "Estudiante",
  instructor: "Instructor",
  admin: "Administrador",
};

export function formatMemberSince(date: Date, locale = "es-ES"): string {
  return new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric" }).format(date);
}
