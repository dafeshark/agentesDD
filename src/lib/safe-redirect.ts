/** Solo permite rutas internas ("/algo"); evita open redirects como "//evil.com" o "/\evil.com". */
export function safeNext(next: unknown, fallback = "/courses"): string {
  if (typeof next !== "string") return fallback;
  if (!next.startsWith("/") || next.startsWith("//") || next.startsWith("/\\")) return fallback;
  return next;
}
