import type { Metadata } from "next";
import { Suspense } from "react";
import { CourseGrid, FilterPanel, Pagination, SearchBar } from "@/components/catalog";
import type { QueryValue } from "@/components/catalog";
import { UserMenu } from "@/components/auth/UserMenu";
import { catalogQuerySchema } from "@/lib/validators/catalog";
import { getCatalog, getCategories } from "./data";

export const metadata: Metadata = {
  title: "Catálogo de cursos",
  description: "Explora cursos por categoría, nivel, idioma y precio",
};

type SearchParams = Record<string, string | string[] | undefined>;

export default async function CoursesPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const raw = await searchParams;
  const flat: Record<string, string | undefined> = {};
  for (const [k, v] of Object.entries(raw)) flat[k] = Array.isArray(v) ? v[0] : v;

  const parsed = catalogQuerySchema.safeParse(flat);
  const query = parsed.success ? parsed.data : catalogQuerySchema.parse({});

  const [result, categories] = await Promise.all([getCatalog(query), getCategories()]);

  const params: Record<string, QueryValue> = {
    q: query.q,
    category: query.category,
    level: query.level,
    language: query.language,
    price: query.price,
    sort: query.sort === "relevance" ? undefined : query.sort,
  };

  return (
    <>
    <Suspense fallback={null}>
      <UserMenu />
    </Suspense>
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900">Catálogo de cursos</h1>
      <div className="mt-6">
        <Suspense fallback={null}>
          <SearchBar initialValue={query.q ?? ""} />
        </Suspense>
      </div>
      <div className="mt-8 grid gap-8 lg:grid-cols-[16rem_1fr]">
        <aside aria-label="Filtros del catálogo">
          <Suspense fallback={null}>
            <FilterPanel categories={categories} />
          </Suspense>
        </aside>
        <section aria-labelledby="results-heading">
          <h2 id="results-heading" className="mb-4 text-sm text-gray-700" aria-live="polite">
            {result.total === 1 ? "1 curso encontrado" : `${result.total} cursos encontrados`}
          </h2>
          <CourseGrid courses={result.items} />
          <Pagination page={result.page} pageSize={result.pageSize} total={result.total} params={params} />
        </section>
      </div>
    </main>
    </>
  );
}
