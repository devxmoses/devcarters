import Link from "next/link";
import { Activity, ArrowRight, ShieldCheck } from "lucide-react";
import { ProjectFeature } from "@/components/project-card";
import { SkillsGrid, SkillsLegend } from "@/components/skills-grid";
import { PipelinePanel } from "@/components/pipeline-panel";
import { Backdrop, ButtonLink, Eyebrow, ResumeLink, Section } from "@/components/ui";
import { Timeline } from "@/components/timeline";
import { capabilityGroups } from "@/content/capabilities";
import { roles } from "@/content/experience";
import { engineeringSteps, writeDownWhy } from "@/content/engineering";
import { getProject } from "@/content/projects";
import { cn } from "@/lib/utils";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Software Engineering",
  description:
    "Software engineering across the stack: TypeScript backends on PostgreSQL, Next.js and React interfaces, and AI engineering in Python with LLMs, retrieval, extraction and measured evaluation.",
  path: "/software-engineering",
});

/** Up to five, in this order. Projects without screenshots show their architecture diagram. */
const featuredSlugs = ["nuvita", "omniledger", "reventam", "sensedoc", "klick-autos"];

/** Featured projects that also show their architecture diagram under the screenshot. */
const withDiagram = ["nuvita", "sensedoc"];

const skillGroups = ["backend", "frontend", "data", "apis", "ai", "tooling"];

export default function SoftwareEngineeringPage() {
  const featured = featuredSlugs.map((slug) => getProject(slug)).filter((p) => p !== undefined);
  const skills = skillGroups.map((id) => capabilityGroups.find((g) => g.id === id)).filter((g) => g !== undefined);

  return (
    <>
      {/* Hero: the offer on the left, the engineering disciplines (animated) on the right */}
      <div className="grain relative isolate -mt-16 overflow-hidden pt-16">
        <Backdrop />
        <header className="container-page relative pt-12 pb-14 md:pt-20 md:pb-20">
          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
            <div className="page-enter lg:col-span-7">
              <Eyebrow index="02">Software engineering</Eyebrow>
              <h1 className="display mt-7 text-[2.4rem] leading-[1.06] sm:text-[3.4rem] lg:text-[3.1rem] xl:text-[3.6rem]">
                Software that holds up, <em>from the database to the language model.</em>
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-fg-muted">
                I build full-stack products in TypeScript, with Node.js backends on PostgreSQL and Next.js interfaces,
                and AI services in Python that put LLMs to practical work. Then I test and measure whether they actually
                work.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <ButtonLink href="#featured">See the projects</ButtonLink>
                <ButtonLink href="/contact" variant="secondary" icon="none">
                  Get in touch
                </ButtonLink>
                <ResumeLink version="software-engineer" label="Resume" />
                <ResumeLink version="ai-engineer" label="AI resume" />
              </div>
            </div>

            <div className="page-enter-delay relative lg:col-span-5">
              {/* Layered stage: two ghost sheets behind the live panel */}
              <div
                aria-hidden
                className="absolute inset-x-8 top-8 -bottom-5 rounded-xl border border-line bg-surface/60 shadow-panel"
              />
              <div
                aria-hidden
                className="absolute inset-x-4 top-4 -bottom-2.5 rounded-xl border border-line bg-surface/85"
              />
              <PipelinePanel className="relative" />
              <div
                aria-hidden
                className="float-slow absolute -bottom-12 -left-4 z-10 hidden items-center gap-2.5 rounded-xl border border-line bg-surface/95 px-3 py-2 shadow-float backdrop-blur sm:flex xl:-left-10"
              >
                <span className="flex size-7 items-center justify-center rounded-lg bg-ok-soft text-ok">
                  <ShieldCheck className="size-4" />
                </span>
                <span className="leading-tight">
                  <span className="block text-sm font-medium">Designed for failure</span>
                  <span className="block font-mono text-[0.625rem] text-fg-muted">
                    retries · idempotency · rollbacks
                  </span>
                </span>
              </div>
              <div
                aria-hidden
                className="float-slower absolute -top-11 -right-3 z-10 hidden items-center gap-2.5 rounded-xl border border-line bg-surface/95 px-3 py-2 shadow-float backdrop-blur sm:flex xl:-right-8"
              >
                <span className="flex size-7 items-center justify-center rounded-lg bg-accent-soft text-accent-ink">
                  <Activity className="size-4" />
                </span>
                <span className="leading-tight">
                  <span className="block text-sm font-medium">Observable</span>
                  <span className="block font-mono text-[0.625rem] text-fg-muted">logs · traces · alerts</span>
                </span>
              </div>
            </div>
          </div>
        </header>
      </div>

      {/* Full container width, like the Work page, so screenshots and diagrams aren't squeezed. */}
      <section id="featured" aria-labelledby="featured-heading" className="container-page">
        <div className="border-t border-line pt-14 md:pt-20">
          <p className="label">01 · Featured projects</p>
          <h2 id="featured-heading" data-reveal className="display mt-6 max-w-3xl text-4xl md:text-5xl">
            Featured projects
          </h2>
          <p data-reveal className="mt-5 max-w-2xl text-base leading-relaxed text-fg-muted md:text-lg">
            Marketplaces, payments, AI document processing and client websites, each with a full case study.
          </p>
        </div>
        <div className="mt-8 border-b border-line">
          {featured.map((p, i) => (
            <ProjectFeature key={p.slug} project={p} index={i} withDiagram={withDiagram.includes(p.slug)} />
          ))}
        </div>
        <div className="pt-8">
          <ButtonLink href="/works" variant="secondary">
            All projects
          </ButtonLink>
        </div>
      </section>

      <Section id="experience" label="02 · Experience" title="Where I&rsquo;ve built software">
        <Timeline entries={roles} />
      </Section>

      <Section
        id="how-i-work"
        label="03 · How I work"
        title="How I engineer software"
        intro="The same habits whether it's a checkout, a payments ledger or an AI feature: correct first, then fast, and easy for the next person to change."
      >
        <div className="grid gap-12 lg:grid-cols-[1fr_minmax(0,24rem)] lg:gap-14">
          <ol aria-label="Engineering method" className="relative">
            {engineeringSteps.map((step, i) => {
              const featured = step.id === "document";
              return (
                <li key={step.id} data-reveal className="relative grid grid-cols-[2.25rem_1fr] gap-4 pb-8 last:pb-0">
                  {i < engineeringSteps.length - 1 && (
                    <span aria-hidden className="absolute top-9 bottom-0 left-[1.0625rem] w-px bg-line" />
                  )}
                  <span
                    className={cn(
                      "relative flex size-9 items-center justify-center rounded-full border font-mono text-xs",
                      featured ? "border-accent bg-accent text-white" : "border-line-strong bg-surface text-accent-ink",
                    )}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="pt-1.5">
                    <p className="flex flex-wrap items-center gap-2">
                      <span className={cn("text-lg font-medium tracking-[-0.01em]", featured && "text-accent-ink")}>
                        {step.verb}
                      </span>
                      {step.group === "ai" && (
                        <span className="rounded-full bg-accent-soft px-2 py-0.5 font-mono text-[0.625rem] text-accent-ink">
                          AI
                        </span>
                      )}
                    </p>
                    <p className="mt-1.5 leading-relaxed text-fg-muted">{step.body}</p>
                  </div>
                </li>
              );
            })}
          </ol>

          <aside aria-labelledby="write-down-why" className="lg:sticky lg:top-24 lg:self-start">
            <div className="overflow-hidden rounded-2xl border-2 border-accent bg-surface shadow-float">
              <div className="p-6">
                <p className="label text-accent-ink">Step 06 · in practice</p>
                <h3 id="write-down-why" className="display mt-3 text-3xl leading-tight">
                  {writeDownWhy.headline}
                </h3>
                <p className="mt-3 leading-relaxed text-fg-muted">{writeDownWhy.body}</p>
              </div>
              <figure className="border-t border-line bg-bg-elevated p-5">
                <figcaption className="flex items-center gap-2 font-mono text-[0.6875rem] text-fg-muted">
                  <span aria-hidden className="size-1.5 rounded-full bg-accent" />
                  {writeDownWhy.example.source}
                </figcaption>
                <dl className="mt-4 space-y-3 rounded-lg border border-line bg-surface p-4 text-sm">
                  {writeDownWhy.example.fields.map((f) => (
                    <div key={f.label} className="grid grid-cols-[4.5rem_1fr] gap-3">
                      <dt className="font-mono text-[0.6875rem] tracking-wide text-accent-ink uppercase">{f.label}</dt>
                      <dd className="leading-snug">{f.value}</dd>
                    </div>
                  ))}
                </dl>
                <Link
                  href={writeDownWhy.example.href}
                  className="group mt-4 inline-flex items-center gap-1.5 text-sm font-medium"
                >
                  Read the OmniLedger case study
                  <ArrowRight aria-hidden className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </figure>
            </div>
          </aside>
        </div>
      </Section>

      <Section id="skills" label="04 · Skills" title="Engineering and AI skills" intro={<SkillsLegend />}>
        <SkillsGrid groups={skills} />
      </Section>
    </>
  );
}
