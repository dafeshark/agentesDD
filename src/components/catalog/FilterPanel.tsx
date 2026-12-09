"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { CategoryDTO } from "@/lib/types";
import { LANGUAGES, LEVELS, PRICE_FILTERS, SORTS } from "@/lib/validators/catalog";
import { LANGUAGE_LABELS, LEVEL_LABELS, PRICE_LABELS, SORT_LABELS, buildQueryString } from "./helpers";

export interface FilterPanelProps {
  categories: CategoryDTO[];
}

const selectClass =
  "w-full rounded border border-gray-400 bg-white px-3 py-2 text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600";

interface FieldProps {
  id: string;
  label: string;
  value: string;
  allLabel?: string;
  options: { value: string; label: string }[];
  onChange: (v: string) => void;
}

function Field({ id, label, value, allLabel, options, onChange }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-gray-900">
        {label}
      </label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={selectClass}>
        {allLabel !== undefined && <option value="">{allLabel}</option>}
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export function FilterPanel({ categories }: FilterPanelProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const update = (key: string, value: string) => {
    const qs = buildQueryString(searchParams, { [key]: value });
    router.replace(qs ? `${pathname}?${qs}` : pathname);
  };

  const clear = () => {
    const q = searchParams.get("q");
    const qs = buildQueryString({ q }, {});
    router.replace(qs ? `${pathname}?${qs}` : pathname);
  };

  const hasFilters = ["category", "level", "language", "price", "sort"].some((k) => searchParams.get(k));

  return (
    <form aria-label="Filtros" onSubmit={(e) => e.preventDefault()} className="space-y-4">
      <Field
        id="filter-category"
        label="Categoría"
        allLabel="Todas"
        value={searchParams.get("category") ?? ""}
        options={categories.map((c) => ({ value: c.slug, label: c.name }))}
        onChange={(v) => update("category", v)}
      />
      <Field
        id="filter-level"
        label="Nivel"
        allLabel="Todos"
        value={searchParams.get("level") ?? ""}
        options={LEVELS.map((l) => ({ value: l, label: LEVEL_LABELS[l] }))}
        onChange={(v) => update("level", v)}
      />
      <Field
        id="filter-language"
        label="Idioma"
        allLabel="Todos"
        value={searchParams.get("language") ?? ""}
        options={LANGUAGES.map((l) => ({ value: l, label: LANGUAGE_LABELS[l] }))}
        onChange={(v) => update("language", v)}
      />
      <Field
        id="filter-price"
        label="Precio"
        allLabel="Todos"
        value={searchParams.get("price") ?? ""}
        options={PRICE_FILTERS.map((p) => ({ value: p, label: PRICE_LABELS[p] }))}
        onChange={(v) => update("price", v)}
      />
      <Field
        id="filter-sort"
        label="Ordenar por"
        value={searchParams.get("sort") ?? "relevance"}
        options={SORTS.map((s) => ({ value: s, label: SORT_LABELS[s] }))}
        onChange={(v) => update("sort", v === "relevance" ? "" : v)}
      />
      <button
        type="button"
        onClick={clear}
        disabled={!hasFilters}
        className="w-full rounded border border-gray-400 px-3 py-2 text-sm font-medium text-gray-900 hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Limpiar filtros
      </button>
    </form>
  );
}
