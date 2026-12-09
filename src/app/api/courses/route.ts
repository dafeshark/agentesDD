import { NextResponse } from "next/server";
import { searchCourses } from "@/server/catalog";
import { catalogQuerySchema } from "@/lib/validators/catalog";

export async function GET(request: Request) {
  const params = Object.fromEntries(new URL(request.url).searchParams);
  const parsed = catalogQuerySchema.safeParse(params);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid query parameters", issues: parsed.error.issues },
      { status: 400 },
    );
  }
  return NextResponse.json(await searchCourses(parsed.data));
}
