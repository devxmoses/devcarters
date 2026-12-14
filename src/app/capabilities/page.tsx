import Link from "next/link";
import { LevelBadge, PageHeader } from "@/components/ui";
import { capabilityGroups, levelMeta, type Level } from "@/content/capabilities";
import { getProject } from "@/content/projects";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Capabilities",
  description:
    "Technical capabilities across frontend, backend, databases, APIs, IT support, technical customer support, AI engineering and tooling, each marked demonstrated (with a linked project) or hands-on.",
  path: "/capabilities",
});

export default function CapabilitiesPage() {
  return (
    <>
      <PageHeader
        index="02"
        eyebrow="Capabilities"
        title={
          <>
            What I can do, <em className="text-fg-muted">and how you can check.</em>
          </>
        }
        lede="No percentage bars. Each capability says whether a public project shows it, with a line of context and a link to that project."
      />

      <div className="container-page">
        {/* Legend */}
        <section
          aria-labelledby="levels-heading"
          className="grid gap-6 rounded-lg border border-line bg-bg-elevated p-6 md:grid-cols-4 md:p-8"
        >
          <h2 id="levels-heading" className="label">
            How to read the levels
          </h2>
          {(Object.keys(levelMeta) as Level[]).map((l) => (
            <div key={l}>
              <LevelBadge level={l} />
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">{levelMeta[l].description}</p>
            </div>
          ))}
        </section>

        {/* Jump nav */}
        <nav aria-label="Capability groups" className="mt-10 flex flex-wrap gap-2">
          {capabilityGroups.map((g) => (
            <a
              key={g.id}
              href={`#${g.id}`}
              className="rounded-md border border-line-strong px-3 py-1.5 text-sm text-fg-muted transition-colors hover:border-fg/40 hover:text-fg"
            >
              {g.title}
            </a>
          ))}
        </nav>

        {capabilityGroups.map((g, gi) => (
          <section key={g.id} id={g.id} aria-labelledby={`${g.id}-heading`} className="mt-16 scroll-mt-24 md:mt-20">
            <div className="grid gap-4 border-t border-line pt-8 md:grid-cols-12 md:gap-10">
              <div data-reveal className="md:col-span-4">
                <p className="label text-accent-ink">{String(gi + 1).padStart(2, "0")}</p>
                <h2 id={`${g.id}-heading`} className="display mt-3 text-4xl">
                  {g.title}
                </h2>
                <p className="mt-3 max-w-xs leading-relaxed text-fg-muted">{g.summary}</p>
              </div>
              <div className="md:col-span-8">
                <table className="w-full border-collapse text-left">
                  <caption className="sr-only">{g.title}: capability, level, context and evidence</caption>
                  <thead className="sr-only">
                    <tr>
                      <th scope="col">Capability</th>
                      <th scope="col">Level</th>
                      <th scope="col">Context and evidence</th>
                    </tr>
                  </thead>
                  <tbody data-reveal-stagger>
                    {g.items.map((item) => (
                      <tr
                        key={item.name}
                        className="grid gap-2 border-b border-line py-4 sm:grid-cols-[minmax(0,13rem)_10.5rem_1fr] sm:gap-6"
                      >
                        <th scope="row" className="font-medium">
                          {item.name}
                        </th>
                        <td>
                          <LevelBadge level={item.level} />
                        </td>
                        <td className="text-sm leading-relaxed text-fg-muted">
                          {item.context}
                          {item.evidence && item.evidence.length > 0 && (
                            <span className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1">
                              <span className="font-mono text-[0.625rem] tracking-wide text-fg-subtle uppercase">
                                Evidence
                              </span>
                              {item.evidence.map((slug) => {
                                const p = getProject(slug);
                                if (!p) return null;
                                return (
                                  <Link key={slug} href={`/work/${slug}`} className="link-underline text-fg">
                                    {p.name}
                                  </Link>
                                );
                              })}
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
