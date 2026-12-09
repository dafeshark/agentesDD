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

const THEMES = [
  "from-indigo-500 to-purple-600",
  "from-pink-500 to-rose-500",
  "from-emerald-500 to-teal-600",
  "from-amber-500 to-orange-600",
  "from-sky-500 to-blue-600",
  "from-fuchsia-500 to-violet-600",
];

function themeFor(slug: string): string {
  let h = 0;
  for (const ch of slug) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return THEMES[h % THEMES.length];
}

export function CourseCard({ course }: CourseCardProps) {
  const free = course.priceCents <= 0;
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-md transition duration-200 hover:-translate-y-1 hover:shadow-xl focus-within:ring-2 focus-within:ring-brand-600">
      {course.imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={course.imageUrl} alt="" loading="lazy" className="aspect-video w-full object-cover" />
      ) : (
        <div aria-hidden="true" className={`flex aspect-video w-full items-center justify-center bg-gradient-to-br ${themeFor(course.slug)}`}>
          <span className="text-5xl font-black text-white/90 drop-shadow transition-transform duration-200 group-hover:scale-110">
            {course.title.trim().charAt(0).toUpperCase()}
          </span>
        </div>
      )}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-xs font-bold uppercase tracking-wider text-brand-700">{course.category.name}</p>
        <h3 className="text-lg font-semibold leading-snug text-gray-900">
          <a href={`/courses/${course.slug}`} className="rounded focus:outline-none hover:text-brand-700 focus-visible:underline after:absolute after:inset-0">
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
          <li className="rounded-full bg-brand-50 px-2.5 py-0.5 font-medium text-brand-800">{LEVEL_LABELS[course.level]}</li>
          <li className="rounded-full bg-gray-100 px-2.5 py-0.5">{LANGUAGE_LABELS[course.language] ?? course.language}</li>
        </ul>
        <p className="mt-auto pt-2">
          <span className={`inline-block rounded-full px-3 py-1 text-base font-bold ${free ? "bg-green-100 text-green-800" : "bg-gray-900 text-white"}`}>
            {formatPrice(course.priceCents)}
          </span>
        </p>
      </div>
    </article>
  );
}
