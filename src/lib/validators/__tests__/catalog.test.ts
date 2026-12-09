import { describe, expect, it } from "vitest";
import { catalogQuerySchema } from "../catalog";

const parse = (input: Record<string, unknown>) => catalogQuerySchema.safeParse(input);

describe("catalogQuerySchema", () => {
  it("applies defaults for an empty object", () => {
    const r = catalogQuerySchema.parse({});
    expect(r).toMatchObject({ sort: "relevance", page: 1, pageSize: 12 });
    expect(r.q).toBeUndefined();
    expect(r.category).toBeUndefined();
    expect(r.level).toBeUndefined();
    expect(r.language).toBeUndefined();
    expect(r.price).toBeUndefined();
  });

  it("treats empty strings as absent", () => {
    const r = catalogQuerySchema.parse({
      q: "", category: "", level: "", language: "", price: "", sort: "", page: "", pageSize: "",
    });
    expect(r).toEqual({ sort: "relevance", page: 1, pageSize: 12 });
  });

  it("accepts valid values and coerces numbers", () => {
    const r = catalogQuerySchema.parse({
      q: "react", category: "dev", level: "advanced", language: "pt", price: "paid",
      sort: "price_desc", page: "3", pageSize: "50",
    });
    expect(r).toEqual({
      q: "react", category: "dev", level: "advanced", language: "pt", price: "paid",
      sort: "price_desc", page: 3, pageSize: 50,
    });
  });

  it.each(["relevance", "rating", "newest", "price_asc", "price_desc", "popular"])("accepts sort %s", (sort) => {
    expect(parse({ sort }).success).toBe(true);
  });

  it("trims q and category", () => {
    const r = catalogQuerySchema.parse({ q: "  hola  ", category: "  cat " });
    expect(r.q).toBe("hola");
    expect(r.category).toBe("cat");
  });

  it("enforces max 100 on q and category", () => {
    expect(parse({ q: "a".repeat(100) }).success).toBe(true);
    expect(parse({ q: "a".repeat(101) }).success).toBe(false);
    expect(parse({ category: "a".repeat(100) }).success).toBe(true);
    expect(parse({ category: "a".repeat(101) }).success).toBe(false);
  });

  it("rejects invalid enum values", () => {
    expect(parse({ level: "expert" }).success).toBe(false);
    expect(parse({ language: "fr" }).success).toBe(false);
    expect(parse({ price: "cheap" }).success).toBe(false);
    expect(parse({ sort: "random" }).success).toBe(false);
  });

  it("validates page bounds", () => {
    expect(parse({ page: "0" }).success).toBe(false);
    expect(parse({ page: "-1" }).success).toBe(false);
    expect(parse({ page: "1.5" }).success).toBe(false);
    expect(parse({ page: "abc" }).success).toBe(false);
    expect(parse({ page: "1" }).success).toBe(true);
  });

  it("validates pageSize bounds", () => {
    expect(parse({ pageSize: "0" }).success).toBe(false);
    expect(parse({ pageSize: "51" }).success).toBe(false);
    expect(parse({ pageSize: "50" }).success).toBe(true);
    expect(parse({ pageSize: "1" }).success).toBe(true);
  });
});
