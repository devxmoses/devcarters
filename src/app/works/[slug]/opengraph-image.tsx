import { getProject, projects } from "@/content/projects";
import { ogSize, renderOg } from "@/lib/og";

export const alt = "Engineering case study";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  return renderOg({
    eyebrow: "Case study",
    title: project?.name ?? "Case study",
    emphasis: project?.tagline,
    footer: project ? project.stack.slice(0, 5).join(" · ") : "",
  });
}
