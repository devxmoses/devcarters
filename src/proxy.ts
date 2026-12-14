import { NextResponse, type NextRequest } from "next/server";
import { projects } from "@/content/projects";

const known = new Set(projects.map((p) => p.slug));

/**
 * With Partial Prerendering, an unknown /works/[slug] would stream the static
 * shell with a 200 before `notFound()` resolves. Rejecting unknown slugs here,
 * before rendering, guarantees crawlers receive a real 404 status.
 */
export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2];
  if (slug && !known.has(slug)) {
    return NextResponse.rewrite(new URL("/_not-found", request.url), { status: 404 });
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/works/:slug",
};
