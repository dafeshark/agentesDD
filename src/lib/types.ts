export type Level = "beginner" | "intermediate" | "advanced";

export type CatalogSort =
  | "relevance"
  | "rating"
  | "newest"
  | "price_asc"
  | "price_desc"
  | "popular";

export interface CategoryDTO {
  id: string;
  name: string;
  slug: string;
}

export interface CourseDTO {
  id: string;
  title: string;
  slug: string;
  description: string;
  imageUrl: string | null;
  level: Level;
  language: string;
  priceCents: number; // 0 = gratis
  rating: number;
  ratingCount: number;
  enrollmentCount: number;
  instructorName: string;
  category: CategoryDTO;
  createdAt: string; // ISO 8601
}

export interface CatalogResponse {
  items: CourseDTO[];
  total: number;
  page: number;
  pageSize: number;
}
