import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { DisciplineRail } from "@/components/discipline-rail";
import { ProjectFeature, ProjectRow } from "@/components/project-card";
import { StackGroups } from "@/components/stack-groups";
import { TraceHero } from "@/components/trace-hero";
import { Backdrop, ButtonLink, ResumeLink, Section } from "@/components/ui";
import { capabilityGroups } from "@/content/capabilities";
import { projects } from "@/content/projects";
import { site, tracks } from "@/content/site";
import { method } from "@/content/support";

const heroStack = [
  { label: "Support", items: ["Zendesk", "Remote desktop", "Windows & Linux", "Networks & DNS", "Sentry"] },
  { label: "Build", items: ["TypeScript", "NestJS", "Next.js", "PostgreSQL", "Python", "LLMs"] },
  { label: "Cloud", items: ["AWS", "Cloudflare", "Vercel", "Docker"] },
];

export default function HomePage() {
  const featured = projects.filter((p) => p.featured);
  const more = projects.filter((p) => !p.featured);

  return (
    <>
      {/* Hero */}
      <div className="relative isolate -mt-16 overflow-hidden pt-16">
        <Backdrop />
        <section aria-labelledby="hero-title" className="container-page relative pt-10 pb-10 md:pt-16 md:pb-14">
          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
            <div className="page-enter lg:col-span-7">
              {site.availability.open && (
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/80 py-1 pr-3.5 pl-1 text-sm shadow-[0_1px_2px_rgb(20_20_19/0.05)] backdrop-blur-sm transition-colors hover:border-line-strong"
                >
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-ok-soft px-2.5 py-0.5 text-xs font-medium text-ok">
                    <span aria-hidden className="pulse-dot relative inline-block size-1.5 rounded-full bg-ok text-ok" />
                    {site.availability.label}
                  </span>
                  <span className="text-fg-muted">{site.name}</span>
                  <ArrowRight
                    aria-hidden
                    className="size-3.5 text-fg-muted transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
              )}
              <h1
                id="hero-title"
                className="display mt-8 text-[1.65rem] leading-[1.06] min-[380px]:text-[1.8rem] sm:text-[3.1rem] md:text-[3.4rem] lg:text-[2.95rem] xl:text-[3.6rem]"
              >
                {site.headline.lead}{" "}
                <em className="text-accent-gradient">
                  {/* Keep compound terms like "full-stack" from breaking at the hyphen */}
                  {site.headline.emphasis.split(/(\S*-\S*)/).map((part, i) =>
                    part.includes("-") ? (
                      <span key={i} className="whitespace-nowrap">
                        {part}
                      </span>
                    ) : (
                      part
                    ),
                  )}
                </em>
              </h1>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-fg-muted">{site.intro}</p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <ButtonLink href="/work">View my work</ButtonLink>
                <ButtonLink href="/contact" variant="secondary" icon="none">
                  Get in touch
                </ButtonLink>
                <ResumeLink variant="ghost" />
              </div>

              <div className="mt-10 border-t border-line pt-6">
                <p className="label">Works across</p>
                <StackGroups groups={heroStack} className="mt-3" />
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
              <TraceHero className="relative" />

              <div
                aria-hidden
                className="float-slow absolute -bottom-14 -left-4 z-10 hidden items-center gap-2.5 rounded-xl border border-line bg-surface/95 px-3 py-2 shadow-float backdrop-blur sm:flex xl:-left-10"
              >
                <span className="flex size-7 items-center justify-center rounded-lg bg-ok-soft text-ok">
                  <CheckCircle2 className="size-4" />
                </span>
                <span className="leading-tight">
                  <span className="block text-sm font-medium">708 tests</span>
                  <span className="block font-mono text-[0.625rem] text-fg-muted">601 unit · 107 e2e</span>
                </span>
              </div>
              <div
                aria-hidden
                className="float-slower absolute -top-11 -right-3 z-10 hidden items-center gap-2.5 rounded-xl border border-line bg-surface/95 px-3 py-2 shadow-float backdrop-blur sm:flex xl:-right-8"
              >
                <span className="flex size-7 items-center justify-center rounded-lg bg-accent-soft text-accent-ink">
                  <ShieldCheck className="size-4" />
                </span>
                <span className="leading-tight">
                  <span className="block text-sm font-medium">Prevented, not patched</span>
                  <span className="block font-mono text-[0.625rem] text-fg-muted">root cause → regression guard</span>
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Disciplines: horizontal stacking rail on a tinted band with margin columns */}
      <div className="relative isolate mt-10 overflow-hidden md:mt-16">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          {/* Tinted band that fades in and out at its edges */}
          <div className="absolute inset-0 bg-linear-to-b from-transparent from-30% via-band via-60% to-transparent" />
          {/* Hairlines that frame the band */}
          <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-line-strong to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-line-strong to-transparent" />
        </div>
        <section aria-labelledby="disciplines-heading" className="container-page pt-16 pb-14 md:pt-24 md:pb-20">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="label">01 · What I do</p>
              <h2 id="disciplines-heading" className="display mt-5 max-w-4xl text-4xl md:text-5xl">
                One engineer, five disciplines. They all start with understanding the system.
              </h2>
            </div>
          </div>

          <div className="mt-12">
            <DisciplineRail items={tracks} />
          </div>
        </section>
      </div>

      {/* Selected work */}
      <section aria-labelledby="work-heading" className="container-page">
        <div
          data-reveal
          className="flex flex-col gap-4 border-t border-line pt-14 md:flex-row md:items-end md:justify-between md:pt-20"
        >
          <div>
            <p className="label">02 · Selected work</p>
            <h2 id="work-heading" className="display mt-5 text-4xl md:text-5xl">
              Engineering case studies
            </h2>
          </div>
          <p className="max-w-md text-fg-muted">
            Each one covers the problem, the decisions, the architecture and what went wrong along the way.
          </p>
        </div>
        <div className="mt-10">
          {featured.map((p, i) => (
            <ProjectFeature key={p.slug} project={p} index={i} />
          ))}
          {more.map((p) => (
            <ProjectRow key={p.slug} project={p} />
          ))}
        </div>
        <div className="border-t border-line pt-8">
          <ButtonLink href="/work" variant="secondary">
            All projects
          </ButtonLink>
        </div>
      </section>

      {/* Method */}
      <Section
        id="method"
        label="03 · How I troubleshoot"
        className="mt-14 md:mt-20"
        title="Reproduce. Isolate. Find the real cause. Write it down."
        intro="The same method works for a user who can't sign in and for a race condition in a payments ledger. It's what makes me useful in a support queue and careful in a codebase."
      >
        <ol
          data-reveal-stagger
          className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line shadow-[0_1px_2px_rgb(20_20_19/0.04)] sm:grid-cols-4"
        >
          {method.map((step, i) => (
            <li key={step.id} className="spotlight relative bg-surface p-5">
              {/* Progress rail: the accent strengthens as the method advances */}
              <span
                aria-hidden
                className="absolute inset-x-0 top-0 h-[2px] bg-linear-to-r from-accent to-transparent"
                style={{ opacity: 0.2 + i * 0.1 }}
              />
              <span className="label text-accent-ink">{String(i + 1).padStart(2, "0")}</span>
              <p className="mt-3 font-medium">{step.verb}</p>
              <p className="mt-1 text-sm leading-snug text-fg-muted">{step.goal}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8">
          <ButtonLink href="/technical-support" variant="secondary">
            The full support method
          </ButtonLink>
        </div>
      </Section>

      {/* Capabilities summary */}
      <Section
        id="capabilities"
        label="04 · Capabilities"
        title="Breadth where it helps, depth where it counts."
        intro="Every capability is marked as demonstrated in a public project, with a link to it, or hands-on in practice."
      >
        <ul data-reveal-stagger className="grid gap-x-10 sm:grid-cols-2">
          {capabilityGroups.map((g) => {
            const shown = g.items.filter((i) => i.level === "demonstrated").slice(0, 4);
            const list = shown.length > 0 ? shown : g.items.slice(0, 4);
            return (
              <li key={g.id} className="border-t border-line py-5">
                <Link href={`/capabilities#${g.id}`} className="group flex items-baseline justify-between gap-4">
                  <span className="font-medium transition-colors group-hover:text-accent-ink">{g.title}</span>
                  <span className="font-mono text-[0.6875rem] text-fg-muted">{g.items.length} areas</span>
                </Link>
                <p className="mt-1.5 text-sm text-fg-muted">{list.map((i) => i.name).join(" · ")}</p>
              </li>
            );
          })}
        </ul>
        <div className="mt-8">
          <ButtonLink href="/capabilities" variant="secondary">
            All capabilities, with evidence
          </ButtonLink>
        </div>
      </Section>

      {/* CTA */}
      <section aria-labelledby="cta-heading" className="container-page">
        <div
          data-reveal="scale"
          className="relative isolate overflow-hidden rounded-3xl bg-fg px-6 py-14 text-bg shadow-float md:px-14 md:py-20"
        >
          <p className="label !text-bg/60">05 · Next step</p>
          <h2 id="cta-heading" className="display mt-5 max-w-3xl text-4xl md:text-6xl">
            Hiring for engineering, support or AI?{" "}
            <em className="text-accent dark:text-[#b13a17]">I&rsquo;d like to hear about it.</em>
          </h2>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-bg px-5 text-sm font-medium text-fg transition-colors hover:bg-bg/90"
            >
              Get in touch <ArrowRight aria-hidden className="size-4" />
            </Link>
            <Link
              href="/resume"
              className="inline-flex h-11 items-center gap-2 rounded-md border border-bg/25 px-5 text-sm font-medium text-bg transition-colors hover:border-bg/60"
            >
              Resume
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
