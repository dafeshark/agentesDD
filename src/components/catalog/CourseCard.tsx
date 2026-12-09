import type { CourseDTO } from "@/lib/types";
import { LANGUAGE_LABELS, LEVEL_LABELS, formatPrice, formatRating } from "./helpers";

export interface CourseCardProps {
  course: CourseDTO;
}

function Stars({ rating }: { rating: number }) {
  const rounded = Math.round(rating);
  return (
    <span aria-hidden="true" className="text-amber-500">
      {"★".repeat(rounded)}
      <span className="text-gray-300">{"★".repeat(Math.max(0, 5 - rounded))}</span>
    </span>
  );
}

export function CourseCard({ course }: CourseCardProps) {
  const free = course.priceCents <= 0;
  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm focus-within:ring-2 focus-within:ring-blue-600">
      {course.imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={course.imageUrl} alt="" loading="lazy" className="aspect-video w-full object-cover" />
      ) : (
        <div aria-hidden="true" className="aspect-video w-full bg-gradient-to-br from-blue-100 to-indigo-200" />
      )}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-blue-800">{course.category.name}</p>
        <h3 className="text-lg font-semibold leading-snug text-gray-900">
          <a href={`/courses/${course.slug}`} className="rounded focus:outline-none focus-visible:underline after:absolute after:inset-0">
            {course.title}
          </a>
        </h3>
        <p className="line-clamp-2 text-sm text-gray-700">{course.description}</p>
        <p className="text-sm text-gray-700">{course.instructorName}</p>
        <div className="flex items-center gap-2 text-sm">
          <Stars rating={course.rating} />
          <span className="font-medium text-gray-900">
            <span className="sr-only">Valoración: </span>
            {formatRating(course.rating)}
            <span className="sr-only"> de 5</span>
          </span>
          <span className="text-gray-700">({course.ratingCount})</span>
        </div>
        <ul className="flex flex-wrap gap-2 text-xs text-gray-800">
          <li className="rounded bg-gray-100 px-2 py-0.5">{LEVEL_LABELS[course.level]}</li>
          <li className="rounded bg-gray-100 px-2 py-0.5">{LANGUAGE_LABELS[course.language] ?? course.language}</li>
        </ul>
        <p className={`mt-auto pt-2 text-lg font-bold ${free ? "text-green-800" : "text-gray-900"}`}>
          {formatPrice(course.priceCents)}
        </p>
      </div>
    </article>
  );
}
