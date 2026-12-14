import { ProjectFeature } from "@/components/project-card";
import { ProjectFilter } from "@/components/project-filter";
import { ExternalLink, PageHeader } from "@/components/ui";
import { projectCategories, projects } from "@/content/projects";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Works",
  description:
    "Engineering case studies: a multi-vendor marketplace API, a double-entry payments ledger, AI document extraction with RAG, and more.",
  path: "/works",
});

export default function WorkPage() {
  // Featured projects in this order; any other featured project follows.
  const order = ["nuvita", "hercules-support", "reventam", "omniledger", "klick-autos", "skinrx", "sensedoc"];
  const rank = (slug: string) => (order.includes(slug) ? order.indexOf(slug) : order.length);
  const featured = projects.filter((p) => p.featured).sort((a, b) => rank(a.slug) - rank(b.slug));
  return (
    <>
      <PageHeader
        index="03"
        eyebrow="Works"
        title={
          <>
            Things I&rsquo;ve built, <em>and why they&rsquo;re built that way.</em>
          </>
        }
        lede="Case studies, not thumbnails. Each covers the problem, my contribution, the decisions, the architecture and what went wrong along the way. Source code and write-ups are public."
      >
        <ExternalLink href={site.github} className="link-underline text-sm font-medium">
          github.com/{site.handle}
        </ExternalLink>
      </PageHeader>

      <section aria-labelledby="featured-heading" className="container-page">
        <h2 id="featured-heading" className="label border-t border-line pt-6">
          Featured case studies
        </h2>
        <div className="mt-2">
          {featured.map((p, i) => (
            <ProjectFeature key={p.slug} project={p} index={i} preload={i === 0} />
          ))}
        </div>
      </section>

      <section aria-labelledby="index-heading" className="container-page mt-10">
        <div className="border-t border-line pt-12">
          <h2 id="index-heading" className="display text-4xl md:text-5xl">
            Project index
          </h2>
          <p className="mt-3 max-w-xl text-fg-muted">Filter by the kind of engineering involved.</p>
          <div className="mt-8">
            <ProjectFilter projects={projects} categories={projectCategories} />
          </div>
        </div>
      </section>
    </>
  );
}
