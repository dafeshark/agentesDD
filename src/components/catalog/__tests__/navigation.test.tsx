import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const replace = vi.fn();
let search = new URLSearchParams();

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace }),
  usePathname: () => "/courses",
  useSearchParams: () => search,
}));

import { SearchBar } from "../SearchBar";
import { FilterPanel } from "../FilterPanel";

beforeEach(() => {
  replace.mockClear();
  search = new URLSearchParams();
});

describe("FilterPanel", () => {
  const categories = [{ id: "1", name: "Desarrollo", slug: "dev" }];

  it("updates the URL on change and resets page", () => {
    search = new URLSearchParams("q=js&page=3");
    render(<FilterPanel categories={categories} />);
    fireEvent.change(screen.getByLabelText("Nivel"), { target: { value: "advanced" } });
    expect(replace).toHaveBeenCalledWith("/courses?q=js&level=advanced");
  });

  it("sets category by slug", () => {
    render(<FilterPanel categories={categories} />);
    fireEvent.change(screen.getByLabelText("Categoría"), { target: { value: "dev" } });
    expect(replace).toHaveBeenCalledWith("/courses?category=dev");
  });

  it("removes param when selecting 'all' and omits relevance sort", () => {
    search = new URLSearchParams("level=advanced&sort=newest");
    render(<FilterPanel categories={categories} />);
    fireEvent.change(screen.getByLabelText("Nivel"), { target: { value: "" } });
    expect(replace).toHaveBeenLastCalledWith("/courses?sort=newest");
    fireEvent.change(screen.getByLabelText("Ordenar por"), { target: { value: "relevance" } });
    expect(replace).toHaveBeenLastCalledWith("/courses?level=advanced");
  });

  it("clear button keeps only q and is disabled without filters", () => {
    const { unmount } = render(<FilterPanel categories={categories} />);
    expect(screen.getByRole("button", { name: "Limpiar filtros" })).toBeDisabled();
    unmount();
    search = new URLSearchParams("q=js&level=advanced&price=free&page=2");
    render(<FilterPanel categories={categories} />);
    fireEvent.click(screen.getByRole("button", { name: "Limpiar filtros" }));
    expect(replace).toHaveBeenCalledWith("/courses?q=js");
  });
});

describe("SearchBar", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("debounces and updates q, resetting page", () => {
    search = new URLSearchParams("level=beginner&page=4");
    render(<SearchBar debounceMs={300} />);
    const input = screen.getByLabelText("Buscar cursos");
    fireEvent.change(input, { target: { value: "  react " } });
    act(() => vi.advanceTimersByTime(299));
    expect(replace).not.toHaveBeenCalled();
    act(() => vi.advanceTimersByTime(1));
    expect(replace).toHaveBeenCalledTimes(1);
    expect(replace).toHaveBeenCalledWith("/courses?level=beginner&q=react");
  });

  it("does not navigate on mount or when q is unchanged", () => {
    search = new URLSearchParams("q=react");
    render(<SearchBar initialValue="react" debounceMs={100} />);
    act(() => vi.advanceTimersByTime(500));
    expect(replace).not.toHaveBeenCalled();
    fireEvent.change(screen.getByLabelText("Buscar cursos"), { target: { value: "react " } });
    act(() => vi.advanceTimersByTime(500));
    expect(replace).not.toHaveBeenCalled();
  });

  it("removes q when cleared", () => {
    search = new URLSearchParams("q=react&level=advanced");
    render(<SearchBar initialValue="react" debounceMs={100} />);
    fireEvent.change(screen.getByLabelText("Buscar cursos"), { target: { value: "" } });
    act(() => vi.advanceTimersByTime(100));
    expect(replace).toHaveBeenCalledWith("/courses?level=advanced");
  });
});
