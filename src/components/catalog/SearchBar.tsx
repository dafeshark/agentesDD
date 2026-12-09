"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { buildQueryString } from "./helpers";

export interface SearchBarProps {
  initialValue?: string;
  debounceMs?: number;
}

export function SearchBar({ initialValue = "", debounceMs = 400 }: SearchBarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [value, setValue] = useState(initialValue);
  const first = useRef(true);
  const paramsRef = useRef(searchParams);
  useEffect(() => {
    paramsRef.current = searchParams;
  }, [searchParams]);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const t = setTimeout(() => {
      const current = paramsRef.current;
      if ((current.get("q") ?? "") === value.trim()) return;
      const qs = buildQueryString(current, { q: value.trim() });
      router.replace(qs ? `${pathname}?${qs}` : pathname);
    }, debounceMs);
    return () => clearTimeout(t);
  }, [value, debounceMs, pathname, router]);

  return (
    <form role="search" onSubmit={(e) => e.preventDefault()} className="w-full">
      <label htmlFor="catalog-search" className="sr-only">
        Buscar cursos
      </label>
      <input
        id="catalog-search"
        type="search"
        value={value}
        maxLength={100}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Buscar cursos..."
        className="w-full rounded-lg border border-gray-400 bg-white px-4 py-2.5 text-gray-900 placeholder:text-gray-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
      />
    </form>
  );
}
