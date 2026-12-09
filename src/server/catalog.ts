import type { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import type { CatalogSort, CatalogResponse, CategoryDTO, CourseDTO, Level } from "@/lib/types";
import type { CatalogQuery } from "@/lib/validators/catalog";

export function buildCourseWhere(
  query: Pick<CatalogQuery, "q" | "category" | "level" | "language" | "price">,
): Prisma.CourseWhereInput {
  const where: Prisma.CourseWhereInput = {};
  if (query.q) {
    where.OR = [
      { title: { contains: query.q } },
      { description: { contains: query.q } },
      { instructorName: { contains: query.q } },
    ];
  }
  if (query.category) where.category = { slug: query.category };
  if (query.level) where.level = query.level;
  if (query.language) where.language = query.language;
  if (query.price === "free") where.priceCents = 0;
  else if (query.price === "paid") where.priceCents = { gt: 0 };
  return where;
}

export function buildCourseOrderBy(sort: CatalogSort): Prisma.CourseOrderByWithRelationInput[] {
  const tie: Prisma.CourseOrderByWithRelationInput = { id: "asc" };
  switch (sort) {
    case "rating":
      return [{ rating: "desc" }, { ratingCount: "desc" }, tie];
    case "newest":
      return [{ createdAt: "desc" }, tie];
    case "price_asc":
      return [{ priceCents: "asc" }, tie];
    case "price_desc":
      return [{ priceCents: "desc" }, tie];
    case "popular":
      return [{ enrollmentCount: "desc" }, tie];
    case "relevance":
    default:
      return [{ enrollmentCount: "desc" }, { rating: "desc" }, tie];
  }
}

type CourseWithCategory = Prisma.CourseGetPayload<{ include: { category: true } }>;

function toCourseDTO(c: CourseWithCategory): CourseDTO {
  return {
    id: c.id,
    title: c.title,
    slug: c.slug,
    description: c.description,
    imageUrl: c.imageUrl,
    level: c.level as Level,
    language: c.language,
    priceCents: c.priceCents,
    rating: c.rating,
    ratingCount: c.ratingCount,
    enrollmentCount: c.enrollmentCount,
    instructorName: c.instructorName,
    category: { id: c.category.id, name: c.category.name, slug: c.category.slug },
    createdAt: c.createdAt.toISOString(),
  };
}

export async function searchCourses(query: CatalogQuery): Promise<CatalogResponse> {
  const where = buildCourseWhere(query);
  const [rows, total] = await Promise.all([
    db.course.findMany({
      where,
      orderBy: buildCourseOrderBy(query.sort),
      skip: (query.page - 1) * query.pageSize,
      take: query.pageSize,
      include: { category: true },
    }),
    db.course.count({ where }),
  ]);
  return { items: rows.map(toCourseDTO), total, page: query.page, pageSize: query.pageSize };
}

export async function listCategories(): Promise<CategoryDTO[]> {
  const rows = await db.category.findMany({ orderBy: { name: "asc" } });
  return rows.map(({ id, name, slug }) => ({ id, name, slug }));
}
