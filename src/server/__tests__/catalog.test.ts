import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/db", () => ({
  db: {
    course: { findMany: vi.fn(), count: vi.fn() },
    category: { findMany: vi.fn() },
  },
}));

import { db } from "@/lib/db";
import { buildCourseOrderBy, buildCourseWhere, listCategories, searchCourses } from "../catalog";
import { catalogQuerySchema } from "@/lib/validators/catalog";

describe("buildCourseWhere", () => {
  it("returns empty where without filters", () => {
    expect(buildCourseWhere({})).toEqual({});
  });

  it("searches q in title, description and instructorName", () => {
    expect(buildCourseWhere({ q: "js" })).toEqual({
      OR: [
        { title: { contains: "js" } },
        { description: { contains: "js" } },
        { instructorName: { contains: "js" } },
      ],
    });
  });

  it("filters by category slug, level and language", () => {
    expect(buildCourseWhere({ category: "dev", level: "beginner", language: "es" })).toEqual({
      category: { slug: "dev" },
      level: "beginner",
      language: "es",
    });
  });

  it("maps price filter", () => {
    expect(buildCourseWhere({ price: "free" })).toEqual({ priceCents: 0 });
    expect(buildCourseWhere({ price: "paid" })).toEqual({ priceCents: { gt: 0 } });
  });

  it("combines all filters", () => {
    const w = buildCourseWhere({ q: "a", category: "c", level: "advanced", language: "en", price: "paid" });
    expect(Object.keys(w).sort()).toEqual(["OR", "category", "language", "level", "priceCents"]);
  });
});

describe("buildCourseOrderBy", () => {
  it.each([
    ["relevance", [{ enrollmentCount: "desc" }, { rating: "desc" }, { id: "asc" }]],
    ["popular", [{ enrollmentCount: "desc" }, { id: "asc" }]],
    ["rating", [{ rating: "desc" }, { ratingCount: "desc" }, { id: "asc" }]],
    ["newest", [{ createdAt: "desc" }, { id: "asc" }]],
    ["price_asc", [{ priceCents: "asc" }, { id: "asc" }]],
    ["price_desc", [{ priceCents: "desc" }, { id: "asc" }]],
  ] as const)("orders by %s", (sort, expected) => {
    expect(buildCourseOrderBy(sort)).toEqual(expected);
  });

  it("always ends with id asc, including unknown sorts", () => {
    for (const s of ["relevance", "popular", "rating", "newest", "price_asc", "price_desc"] as const) {
      const o = buildCourseOrderBy(s);
      expect(o[o.length - 1]).toEqual({ id: "asc" });
    }
    const fallback = buildCourseOrderBy("bogus" as never);
    expect(fallback[fallback.length - 1]).toEqual({ id: "asc" });
  });
});

describe("searchCourses / listCategories (mocked db)", () => {
  beforeEach(() => vi.clearAllMocks());

  const row = {
    id: "c1", title: "T", slug: "t", description: "D", imageUrl: null, level: "beginner",
    language: "es", priceCents: 0, rating: 4.5, ratingCount: 3, enrollmentCount: 10,
    instructorName: "Ana", categoryId: "k1", createdAt: new Date("2024-01-02T03:04:05.000Z"),
    category: { id: "k1", name: "Dev", slug: "dev" },
  };

  it("paginates, filters and maps rows to DTOs", async () => {
    vi.mocked(db.course.findMany).mockResolvedValue([row] as never);
    vi.mocked(db.course.count).mockResolvedValue(25 as never);
    const query = catalogQuerySchema.parse({ page: "3", pageSize: "10", price: "free", sort: "newest" });
    const res = await searchCourses(query);

    expect(db.course.findMany).toHaveBeenCalledWith({
      where: { priceCents: 0 },
      orderBy: [{ createdAt: "desc" }, { id: "asc" }],
      skip: 20,
      take: 10,
      include: { category: true },
    });
    expect(db.course.count).toHaveBeenCalledWith({ where: { priceCents: 0 } });
    expect(res.total).toBe(25);
    expect(res.page).toBe(3);
    expect(res.pageSize).toBe(10);
    expect(res.items[0]).toEqual({
      id: "c1", title: "T", slug: "t", description: "D", imageUrl: null, level: "beginner",
      language: "es", priceCents: 0, rating: 4.5, ratingCount: 3, enrollmentCount: 10,
      instructorName: "Ana", category: { id: "k1", name: "Dev", slug: "dev" },
      createdAt: "2024-01-02T03:04:05.000Z",
    });
  });

  it("lists categories ordered by name with only id/name/slug", async () => {
    vi.mocked(db.category.findMany).mockResolvedValue([
      { id: "k1", name: "Dev", slug: "dev", extra: "x" },
    ] as never);
    const res = await listCategories();
    expect(db.category.findMany).toHaveBeenCalledWith({ orderBy: { name: "asc" } });
    expect(res).toEqual([{ id: "k1", name: "Dev", slug: "dev" }]);
  });
});
