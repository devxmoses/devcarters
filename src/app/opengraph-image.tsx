import { site } from "@/content/site";
import { ogSize, renderOg } from "@/lib/og";

export const alt = `${site.name}: software engineer working across full-stack, technical support and AI`;
export const size = ogSize;
export const contentType = "image/png";

export default async function Image() {
  return renderOg({
    eyebrow: "Software · Support · AI",
    title: site.headline.lead,
    emphasis: site.headline.emphasis,
    footer: "TypeScript · NestJS · Next.js · PostgreSQL · Python",
  });
}
