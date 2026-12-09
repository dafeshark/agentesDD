import { describe, expect, it } from "vitest";
import { buildQueryString, formatPrice, formatRating, getPageItems } from "../helpers";

describe("formatPrice", () => {
  it("returns Gratis for 0 and negatives", () => {
    expect(formatPrice(0)).toBe("Gratis");
    expect(formatPrice(-5)).toBe("Gratis");
  });
  it("formats cents as currency", () => {
    const s = formatPrice(1999);
    expect(s).toContain("19,99");
    expect(s).toMatch(/US\$|\$/);
  });
});

describe("formatRating", () => {
  it("uses one decimal", () => {
    expect(formatRating(4)).toBe("4.0");
    expect(formatRating(4.56)).toBe("4.6");
  });
});

describe("buildQueryString", () => {
  it("removes empty, null and undefined values", () => {
    expect(buildQueryString({ a: "1", b: "", c: null, d: undefined }, {})).toBe("a=1");
  });
  it("applies updates and removes keys set to empty", () => {
    expect(buildQueryString({ q: "x", level: "beginner" }, { level: "" })).toBe("q=x");
    expect(buildQueryString({ q: "x" }, { level: "advanced" })).toBe("q=x&level=advanced");
  });
  it("drops page unless updates include it", () => {
    expect(buildQueryString({ q: "x", page: "4" }, { level: "advanced" })).toBe("q=x&level=advanced");
    expect(buildQueryString({ q: "x", page: "4" }, { page: 2 })).toBe("q=x&page=2");
  });
  it("omits page=1", () => {
    expect(buildQueryString({ q: "x" }, { page: 1 })).toBe("q=x");
    expect(buildQueryString({ q: "x" }, { page: "1" })).toBe("q=x");
  });
  it("accepts URLSearchParams", () => {
    expect(buildQueryString(new URLSearchParams("q=a&page=3"), { sort: "newest" })).toBe("q=a&sort=newest");
  });
  it("encodes special characters", () => {
    expect(buildQueryString({}, { q: "a b&c" })).toBe("q=a+b%26c");
  });
});

describe("getPageItems", () => {
  it("lists all pages when <= 7", () => {
    expect(getPageItems(1, 1)).toEqual([1]);
    expect(getPageItems(3, 7)).toEqual([1, 2, 3, 4, 5, 6, 7]);
  });
  it("adds ellipsis at the end", () => {
    expect(getPageItems(1, 10)).toEqual([1, 2, null, 10]);
  });
  it("adds ellipsis at the start", () => {
    expect(getPageItems(10, 10)).toEqual([1, null, 9, 10]);
  });
  it("adds ellipsis on both sides", () => {
    expect(getPageItems(5, 10)).toEqual([1, null, 4, 5, 6, null, 10]);
  });
  it("has no ellipsis when adjacent", () => {
    expect(getPageItems(3, 10)).toEqual([1, 2, 3, 4, null, 10]);
  });
});
