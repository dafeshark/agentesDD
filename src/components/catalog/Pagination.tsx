import Link from "next/link";
import { buildQueryString, getPageItems, type QueryValue } from "./helpers";

export interface PaginationProps {
  page: number;
  pageSize: number;
  total: number;
  /** Parámetros actuales de la URL, para conservar los filtros. */
  params: Record<string, QueryValue>;
  basePath?: string;
}

const linkClass =
  "inline-flex min-w-10 items-center justify-center rounded border border-gray-300 px-3 py-2 text-sm text-gray-900 hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600";

export function Pagination({ page, pageSize, total, params, basePath = "/courses" }: PaginationProps) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  if (totalPages <= 1) return null;
  const href = (p: number) => {
    const qs = buildQueryString(params, { page: p });
    return qs ? `${basePath}?${qs}` : basePath;
  };
  return (
    <nav aria-label="Paginación" className="mt-8">
      <ul className="flex flex-wrap items-center justify-center gap-2">
        <li>
          {page > 1 ? (
            <Link href={href(page - 1)} className={linkClass} rel="prev">
              Anterior
            </Link>
          ) : (
            <span aria-disabled="true" className={`${linkClass} cursor-not-allowed opacity-50`}>Anterior</span>
          )}
        </li>
        {getPageItems(page, totalPages).map((item, i) =>
          item === null ? (
            <li key={`gap-${i}`} aria-hidden="true" className="px-1 text-gray-600">…</li>
          ) : (
            <li key={item}>
              <Link
                href={href(item)}
                aria-label={`Página ${item}`}
                aria-current={item === page ? "page" : undefined}
                className={`${linkClass} ${item === page ? "border-brand-600 bg-brand-600 text-white hover:bg-brand-600" : ""}`}
              >
                {item}
              </Link>
            </li>
          ),
        )}
        <li>
          {page < totalPages ? (
            <Link href={href(page + 1)} className={linkClass} rel="next">
              Siguiente
            </Link>
          ) : (
            <span aria-disabled="true" className={`${linkClass} cursor-not-allowed opacity-50`}>Siguiente</span>
          )}
        </li>
      </ul>
    </nav>
  );
}
