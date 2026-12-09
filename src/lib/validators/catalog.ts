import { z } from "zod";
import type { CatalogSort, Level } from "@/lib/types";

export const LEVELS = ["beginner", "intermediate", "advanced"] as const satisfies readonly Level[];
export const LANGUAGES = ["es", "en", "pt"] as const;
export const PRICE_FILTERS = ["free", "paid"] as const;
export const SORTS = [
  "relevance",
  "rating",
  "newest",
  "price_asc",
  "price_desc",
  "popular",
] as const satisfies readonly CatalogSort[];

// Los parámetros vacíos (?q=) se tratan como ausentes.
const emptyToUndefined = (v: unknown) => (v === "" ? undefined : v);

export const catalogQuerySchema = z.object({
  q: z.preprocess(emptyToUndefined, z.string().trim().max(100).optional()),
  category: z.preprocess(emptyToUndefined, z.string().trim().max(100).optional()),
  level: z.preprocess(emptyToUndefined, z.enum(LEVELS).optional()),
  language: z.preprocess(emptyToUndefined, z.enum(LANGUAGES).optional()),
  price: z.preprocess(emptyToUndefined, z.enum(PRICE_FILTERS).optional()),
  sort: z.preprocess(emptyToUndefined, z.enum(SORTS).default("relevance")),
  page: z.preprocess(emptyToUndefined, z.coerce.number().int().min(1).default(1)),
  pageSize: z.preprocess(emptyToUndefined, z.coerce.number().int().min(1).max(50).default(12)),
});

export type CatalogQuery = z.infer<typeof catalogQuerySchema>;
