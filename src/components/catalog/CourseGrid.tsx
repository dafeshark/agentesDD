import type { CourseDTO } from "@/lib/types";
import { CourseCard } from "./CourseCard";

export interface CourseGridProps {
  courses: CourseDTO[];
}

export function CourseGrid({ courses }: CourseGridProps) {
  if (courses.length === 0) {
    return (
      <div role="status" className="rounded-2xl border-2 border-dashed border-brand-100 bg-white p-12 text-center">
        <p aria-hidden="true" className="text-4xl">🔍</p>
        <p className="mt-2 text-lg font-semibold text-gray-900">No se encontraron cursos</p>
        <p className="mt-1 text-gray-700">Prueba con otra búsqueda o limpia los filtros.</p>
      </div>
    );
  }
  return (
    <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {courses.map((course) => (
        <li key={course.id}>
          <CourseCard course={course} />
        </li>
      ))}
    </ul>
  );
}
