import type { Level } from "@/lib/types";

export const LEVEL_LABELS: Record<Level, string> = {
  beginner: "Principiante",
  intermediate: "Intermedio",
  advanced: "Avanzado",
};

export const LANGUAGE_LABELS: Record<string, string> = {
  es: "Español",
  en: "Inglés",
  pt: "Portugués",
};

export const PRICE_LABELS: Record<string, string> = {
  free: "Gratis",
  paid: "De pago",
};

export const SORT_LABELS: Record<string, string> = {
  relevance: "Relevancia",
  rating: "Mejor valorados",
  newest: "Más recientes",
  price_asc: "Precio: menor a mayor",
  price_desc: "Precio: mayor a menor",
  popular: "Más populares",
};

/** Formatea centavos como precio; 0 => "Gratis". */
export function formatPrice(priceCents: number, currency = "USD", locale = "es-ES"): string {
  if (priceCents <= 0) return "Gratis";
  return new Intl.NumberFormat(locale, { style: "currency", currency }).format(priceCents / 100);
}

export function formatRating(rating: number): string {
  return rating.toFixed(1);
}

export type QueryValue = string | number | null | undefined;

/**
 * Construye un query string (sin "?") a partir de `current` aplicando `updates`.
 * Valores vacíos/null/undefined se eliminan. Si `updates` cambia algo distinto
 * de `page`, page se reinicia (se elimina) salvo que `updates` lo indique.
 */
export function buildQueryString(
  current: Record<string, QueryValue> | URLSearchParams,
  updates: Record<string, QueryValue> = {},
): string {
  const base: Record<string, QueryValue> =
    current instanceof URLSearchParams ? Object.fromEntries(current.entries()) : { ...current };
  const merged: Record<string, QueryValue> = { ...base, ...updates };
  if (!("page" in updates)) delete merged.page;
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(merged)) {
    if (value === null || value === undefined || value === "") continue;
    if (key === "page" && Number(value) === 1) continue;
    params.set(key, String(value));
  }
  return params.toString();
}

/** Páginas a mostrar; usa null para elipsis. */
export function getPageItems(current: number, totalPages: number): (number | null)[] {
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
  const pages = new Set([1, totalPages, current - 1, current, current + 1]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= totalPages).sort((a, b) => a - b);
  const out: (number | null)[] = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) out.push(null);
    out.push(p);
  });
  return out;
}
