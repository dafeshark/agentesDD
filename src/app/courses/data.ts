import type { CatalogResponse, CategoryDTO } from "@/lib/types";
import type { CatalogQuery } from "@/lib/validators/catalog";
import { listCategories, searchCourses } from "@/server/catalog";

export function getCatalog(query: CatalogQuery): Promise<CatalogResponse> {
  return searchCourses(query);
}

export function getCategories(): Promise<CategoryDTO[]> {
  return listCategories();
}
