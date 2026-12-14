import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { GithubIcon } from "@/components/brand-icons";
import { ArchitectureDiagram } from "@/components/architecture-diagram";
import { StatusPill } from "@/components/project-card";
import { Section, Tag } from "@/components/ui";
import { getAdjacentProjects, getProject, projects } from "@/content/projects";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/works/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };
  return pageMetadata({
    title: `${project.name}: ${project.tagline}`,
    description: project.summary,
    path: `/works/${project.slug}`,
  });
}

export default async function ProjectPage({ params }: PageProps<"/works/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { prev, next } = getAdjacentProjects(project.slug);
  const isSupport = project.kind === "support";
  const [hero, ...gallery] = project.screenshots;

  const jsonLd = {
    "@context": "https://schema.org",
    ...(project.repo
      ? {
          "@type": "SoftwareSourceCode",
          codeRepository: project.repo,
          programmingLanguage: project.stack.slice(0, 4),
        }
      : { "@type": "CreativeWork" }),
    name: project.name,
    description: project.summary,
    author: { "@type": "Person", name: site.name, url: site.url },
    url: `${site.url}/works/${project.slug}`,
  };

  let n = 0;
  const idx = () => String(++n).padStart(2, "0");

  return (
    <article>
      <header className="container-page page-enter pt-10 pb-12 md:pt-16 md:pb-16">
        <Link
          href="/works"
          className="group inline-flex items-center gap-2 text-sm text-fg-muted transition-colors hover:text-fg"
        >
          <ArrowLeft aria-hidden className="size-4 transition-transform group-hover:-translate-x-0.5" /> All works
        </Link>

        <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2">
          <p className="label">Case study</p>
          <StatusPill status={project.status} />
        </div>
        <h1 className="display mt-5 text-6xl md:text-8xl">{project.name}</h1>
        <p className="mt-5 max-w-3xl text-xl leading-relaxed text-fg-muted md:text-2xl">{project.tagline}</p>

        <dl className="mt-10 grid gap-6 border-t border-line pt-6 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className="label">Role</dt>
            <dd className="mt-2 text-sm leading-relaxed">{project.role}</dd>
          </div>
          <div>
            <dt className="label">Timeline</dt>
            <dd className="mt-2 text-sm">{project.period}</dd>
          </div>
          <div>
            <dt className="label">{project.repo ? "Source" : "Links"}</dt>
            <dd className="mt-2 flex flex-col gap-1.5 text-sm">
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline inline-flex items-center gap-1.5"
                >
                  <GithubIcon className="size-3.5" /> {project.repo.replace("https://github.com/", "")}
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              )}
              {project.report && (
                <a href={project.report.href} className="link-underline">
                  {project.report.label}
                </a>
              )}
              {project.live ? (
                <a href={project.live} target="_blank" rel="noreferrer" className="link-underline">
                  {isSupport ? "App I built on it" : "Live demo"}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : project.sourceNote ? (
                <span className="text-fg-muted">{project.sourceNote}</span>
              ) : (
                <span className="text-fg-muted">No hosted demo yet. Run it locally from the README.</span>
              )}
            </dd>
          </div>
          <div>
            <dt className="label">{isSupport ? "Tools" : "Stack"}</dt>
            <dd className="mt-2 flex flex-wrap gap-1.5">
              {project.stack.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </dd>
          </div>
        </dl>
      </header>

      {/* Metrics */}
      <section aria-label="Key figures" className="border-y border-line bg-bg-elevated">
        <dl className="container-page grid grid-cols-2 gap-y-6 py-8 md:grid-cols-4">
          {project.metrics.map((m) => (
            <div key={m.label} className="pr-4">
              <dt className="text-sm text-fg-muted">{m.label}</dt>
              <dd className="display order-first text-4xl md:text-5xl">{m.value}</dd>
              {m.note && <dd className="mt-1 font-mono text-[0.6875rem] text-fg-subtle">{m.note}</dd>}
            </div>
          ))}
        </dl>
      </section>

      {hero && (
        <figure data-reveal="scale" className="container-page mt-12 md:mt-16">
          <div className="overflow-hidden rounded-lg border border-line bg-surface shadow-panel">
            <Image
              src={hero.src}
              alt={hero.alt}
              width={hero.width}
              height={hero.height}
              sizes="(min-width: 1216px) 1152px, 100vw"
              preload
              className="h-auto w-full"
            />
          </div>
          <figcaption className="mt-3 text-sm text-fg-muted">{hero.caption}</figcaption>
        </figure>
      )}

      <Section id="problem" label={`${idx()} · The problem`} bordered={!hero} className={hero ? "mt-8" : undefined}>
        <p className="max-w-3xl text-xl leading-relaxed md:text-2xl md:leading-relaxed">{project.problem}</p>
      </Section>

      <Section id="contribution" label={`${idx()} · My contribution`}>
        <ul className="max-w-3xl space-y-4">
          {project.contribution.map((c) => (
            <li key={c} className="grid grid-cols-[1.25rem_1fr] gap-3 leading-relaxed text-fg-muted">
              <span aria-hidden className="mt-[0.7em] h-px w-3 bg-accent" />
              <span>{c}</span>
            </li>
          ))}
        </ul>
      </Section>

      {project.issues && project.issues.length > 0 && (
        <Section
          id="issues"
          label={`${idx()} · Issue log`}
          title="Every issue, rated"
          intro="Severity goes from 1 (critical) to 4 (minor); priority from P1 (fix now) to P4."
        >
          <div className="overflow-x-auto rounded-lg border border-line bg-surface" tabIndex={0}>
            <table className="w-full min-w-[40rem] text-left text-sm">
              <caption className="sr-only">Issues logged, with type, severity, priority and frequency</caption>
              <thead className="border-b border-line bg-bg-elevated">
                <tr>
                  {["ID", "Issue", "Type", "Severity", "Priority", "How often"].map((h) => (
                    <th key={h} scope="col" className="label px-4 py-3 font-normal">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {project.issues.map((issue) => (
                  <tr key={issue.id} className="align-top">
                    <th scope="row" className="px-4 py-3 font-mono text-xs font-normal whitespace-nowrap text-fg-muted">
                      {issue.id}
                    </th>
                    <td className="px-4 py-3 leading-snug">{issue.title}</td>
                    <td className="px-4 py-3 text-fg-muted">{issue.type}</td>
                    <td className="px-4 py-3 font-mono">{issue.severity}</td>
                    <td className="px-4 py-3 font-mono">{issue.priority}</td>
                    <td className="px-4 py-3 text-fg-muted">{issue.frequency}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>
      )}

      <Section
        id="architecture"
        label={`${idx()} · ${isSupport ? "Method" : "Architecture"}`}
        title={isSupport ? "How the study ran" : "How it fits together"}
      >
        <ArchitectureDiagram architecture={project.architecture} />
      </Section>

      <Section
        id="decisions"
        label={`${idx()} · ${isSupport ? "Findings" : "Engineering decisions"}`}
        title={isSupport ? "What I found" : "Decisions worth explaining"}
      >
        <ol
          data-reveal-stagger
          className="grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-2"
        >
          {project.decisions.map((d, i) => (
            <li key={d.title} className="spotlight bg-bg p-6 md:last:odd:col-span-2">
              <span className="label text-accent-ink">D{i + 1}</span>
              <h3 className="mt-3 text-lg font-medium tracking-[-0.01em]">{d.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-fg-muted">{d.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="challenges" label={`${idx()} · Challenges`} title="What went wrong, and how I fixed it">
        <ol data-reveal-stagger className="space-y-px overflow-hidden rounded-lg border border-line bg-line">
          {project.challenges.map((c, i) => (
            <li key={c.challenge} className="grid gap-4 bg-bg p-6 md:grid-cols-2 md:gap-8">
              <div>
                <p className="label">Challenge {i + 1}</p>
                <p className="mt-2 leading-relaxed">{c.challenge}</p>
              </div>
              <div>
                <p className="label text-ok">Solution</p>
                <p className="mt-2 leading-relaxed text-fg-muted">{c.solution}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {project.artifact && (
        <Section id="artifact" label={`${idx()} · From the code`} title={project.artifact.title}>
          <figure className="overflow-hidden rounded-lg border border-line bg-code">
            <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
              <span className="font-mono text-[0.6875rem] text-fg-muted uppercase">{project.artifact.language}</span>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-[0.8125rem] leading-relaxed text-fg" tabIndex={0}>
              <code>{project.artifact.code}</code>
            </pre>
            <figcaption className="border-t border-line px-4 py-3 text-xs text-fg-muted">
              {project.artifact.caption}
            </figcaption>
          </figure>
        </Section>
      )}

      {gallery.length > 0 && (
        <Section id="screens" label={`${idx()} · Screens`} title="More screens">
          <div data-reveal-stagger className="grid gap-8 md:grid-cols-2">
            {gallery.map((s) => (
              <figure key={s.src}>
                <div className="overflow-hidden rounded-lg border border-line bg-surface">
                  <Image
                    src={s.src}
                    alt={s.alt}
                    width={s.width}
                    height={s.height}
                    sizes="(min-width: 768px) 560px, 100vw"
                    className="h-auto w-full"
                  />
                </div>
                <figcaption className="mt-3 text-sm text-fg-muted">{s.caption}</figcaption>
              </figure>
            ))}
          </div>
        </Section>
      )}

      {project.next && project.next.length > 0 && (
        <Section id="next" label={`${idx()} · What's next`}>
          <ul className="flex flex-wrap gap-2">
            {project.next.map((x) => (
              <li
                key={x}
                className="rounded-md border border-dashed border-line-strong px-3 py-1.5 text-sm text-fg-muted"
              >
                {x}
              </li>
            ))}
          </ul>
        </Section>
      )}

      <nav aria-label="More case studies" className="container-page mt-6">
        <div className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
          {prev ? (
            <Link href={`/works/${prev.slug}`} className="group bg-bg p-6 transition-colors hover:bg-bg-elevated">
              <span className="label inline-flex items-center gap-2">
                <ArrowLeft aria-hidden className="size-3.5" /> Previous
              </span>
              <span className="display mt-3 block text-3xl group-hover:text-accent-ink">{prev.name}</span>
            </Link>
          ) : (
            <Link href="/works" className="group bg-bg p-6 transition-colors hover:bg-bg-elevated">
              <span className="label">Index</span>
              <span className="display mt-3 block text-3xl group-hover:text-accent-ink">All works</span>
            </Link>
          )}
          {next ? (
            <Link
              href={`/works/${next.slug}`}
              className="group bg-bg p-6 text-right transition-colors hover:bg-bg-elevated"
            >
              <span className="label inline-flex items-center gap-2">
                Next <ArrowRight aria-hidden className="size-3.5" />
              </span>
              <span className="display mt-3 block text-3xl group-hover:text-accent-ink">{next.name}</span>
            </Link>
          ) : (
            <Link href="/contact" className="group bg-bg p-6 text-right transition-colors hover:bg-bg-elevated">
              <span className="label">Next step</span>
              <span className="display mt-3 block text-3xl group-hover:text-accent-ink">Get in touch</span>
            </Link>
          )}
        </div>
      </nav>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </article>
  );
}
