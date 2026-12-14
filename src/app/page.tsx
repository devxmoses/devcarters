import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { DisciplinePanel } from "@/components/discipline-panel";
import { ProjectFeature } from "@/components/project-card";
import { SkillsGrid, SkillsLegend } from "@/components/skills-grid";
import { StackGroups } from "@/components/stack-groups";
import { PrincipleNote, StepGrid } from "@/components/step-grid";
import { Timeline } from "@/components/timeline";
import { Backdrop, ButtonLink, ResumeLink, Section } from "@/components/ui";
import { capabilityGroups } from "@/content/capabilities";
import { engineeringSteps, writeDownWhy } from "@/content/engineering";
import { education, experience } from "@/content/experience";
import { getProject } from "@/content/projects";
import { site, tracks } from "@/content/site";
import { method } from "@/content/support";

const heroStack = [
  { label: "Support", items: ["Zendesk", "Remote desktop", "Windows & Linux", "Networks & DNS", "Sentry"] },
  { label: "Build", items: ["TypeScript", "NestJS", "Next.js", "PostgreSQL", "Python", "LLMs"] },
  { label: "Cloud", items: ["AWS", "Cloudflare", "Vercel", "Docker"] },
];

/** Projects on the home page, in this order. The Work page uses each project's `featured` flag. */
const homeFeatured = ["nuvita", "hercules-support", "reventam", "omniledger", "klick-autos"];

export default function HomePage() {
  const featured = homeFeatured.map((slug) => getProject(slug)).filter((p) => p !== undefined);

  return (
    <>
      {/* Hero */}
      <div className="grain relative isolate -mt-16 overflow-hidden pt-16">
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
                  <span className="flex items-center gap-2 text-fg-muted">
                    <Image
                      src="/images/moses-oparah-avatar.jpg"
                      alt=""
                      width={48}
                      height={48}
                      className="size-6 rounded-full border border-line object-cover"
                    />
                    {site.name}
                  </span>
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
                <em>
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
                <ButtonLink href="/works">View my work</ButtonLink>
                <ButtonLink href="/contact" variant="secondary" icon="none">
                  Get in touch
                </ButtonLink>
                <ResumeLink />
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
              <DisciplinePanel items={tracks} className="relative" />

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

      {/* Selected work */}
      <section aria-labelledby="work-heading" className="container-page">
        <div
          data-reveal
          className="flex flex-col gap-4 border-t border-line pt-14 md:flex-row md:items-end md:justify-between md:pt-20"
        >
          <div>
            <p className="label">01 · Selected work</p>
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
            <ProjectFeature key={p.slug} project={p} index={i} compact />
          ))}
        </div>
        <div className="border-t border-line pt-8">
          <ButtonLink href="/works" variant="secondary">
            All projects
          </ButtonLink>
        </div>
      </section>

      {/* Experience: every role, engineering and support combined */}
      <Section
        id="experience"
        label="02 · Experience"
        className="mt-14 md:mt-20"
        title="Where I&rsquo;ve worked"
        intro="Engineering and technical support, often in the same role."
      >
        <Timeline entries={experience} />
        {education.length > 0 && (
          <ul className="mt-12 border-t border-line">
            {education.map((e) => (
              <li
                key={e.qualification}
                className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line py-4"
              >
                <span className="font-medium">{e.qualification}</span>
                <span className="text-sm text-fg-muted">
                  {e.institution} · {e.period}
                </span>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-8">
          <ResumeLink />
        </div>
      </Section>

      {/* Skills: every capability group, with what's shown in a public project marked */}
      <Section
        id="skills"
        label="03 · Skills"
        title="Skills across support, engineering and AI"
        intro={<SkillsLegend />}
      >
        <SkillsGrid groups={capabilityGroups} />
      </Section>

      {/* How I engineer software: same card grid as troubleshooting, so the two read as a pair */}
      <Section
        id="engineering"
        label="04 · How I engineer software"
        className="mt-14 md:mt-20"
        title="Understand. Model the rules. Design for failure. Write down why."
        intro="The same habits whether it's a checkout, a payments ledger or an AI feature: correct first, then fast, and easy for the next person to change."
      >
        <StepGrid steps={engineeringSteps} />
        <div className="mt-8">
          <PrincipleNote headline={writeDownWhy.headline} body={writeDownWhy.body} />
        </div>
        <div className="mt-8">
          <ButtonLink href="/software-engineering#how-i-work" variant="secondary">
            How I engineer software
          </ButtonLink>
        </div>
      </Section>

      {/* Method */}
      <Section
        id="method"
        label="05 · How I troubleshoot"
        className="mt-14 md:mt-20"
        title="Reproduce. Isolate. Find the real cause. Write it down."
        intro="The same method works for a user who can't sign in and for a race condition in a payments ledger. It's what makes me useful in a support queue and careful in a codebase."
      >
        <StepGrid steps={method} />
        <div className="mt-8">
          <ButtonLink href="/technical-support" variant="secondary">
            The full support method
          </ButtonLink>
        </div>
      </Section>

      {/* CTA */}
      <section aria-labelledby="cta-heading" className="container-page">
        <div
          data-reveal="scale"
          className="relative isolate overflow-hidden rounded-3xl bg-fg px-6 py-14 text-bg shadow-float md:px-14 md:py-20"
        >
          <p className="label !text-bg/60">06 · Next step</p>
          <h2 id="cta-heading" className="display mt-5 max-w-3xl text-4xl md:text-6xl">
            Hiring for engineering, support or AI? <em>I&rsquo;d like to hear about it.</em>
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
