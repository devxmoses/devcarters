import type { Metadata } from "next";
import Link from "next/link";
import {
  GitBranch,
  MessagesSquare,
  PackageCheck,
  ScrollText,
  Sparkles,
  Mic2,
  LineChart,
  Wrench,
  HeartPulse,
  BedDouble,
  Check,
  X,
  Globe2,
} from "lucide-react";
import { PageHeader } from "@/components/sections/page-header";
import { CtaSection } from "@/components/sections/cta-section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "DevCarters is a web development studio building apps, websites, and e-commerce platforms for growing businesses, wherever they are.",
};

const principles = [
  {
    icon: MessagesSquare,
    title: "Direct communication",
    description:
      "You talk to whoever is building your project. Questions get answered in hours, not routed through a support ticket.",
  },
  {
    icon: ScrollText,
    title: "Scope before code",
    description:
      "Every project starts with a written scope and timeline both sides sign off on, so there's no ambiguity about what's being built.",
  },
  {
    icon: GitBranch,
    title: "Progress you can see",
    description:
      "A staging environment updates as we build, so you're reviewing real progress throughout the project, not just at the deadline.",
  },
  {
    icon: PackageCheck,
    title: "Delivery includes documentation",
    description:
      "Every handoff includes the code, deployment access, and enough documentation that another developer could pick it up cold.",
  },
];

const stackGroups = [
  { label: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
  { label: "Backend", items: ["Node.js", "Python & FastAPI", "PostgreSQL", "REST & GraphQL APIs"] },
  { label: "Commerce", items: ["Stripe", "Paystack", "Custom checkout flows"] },
  { label: "Design & Ops", items: ["Figma", "Vercel", "CI/CD pipelines"] },
];

const industries = [
  { icon: Sparkles, label: "Beauty & Skincare" },
  { icon: Mic2, label: "Talent & Entertainment" },
  { icon: LineChart, label: "Finance" },
  { icon: Wrench, label: "Field Service" },
  { icon: HeartPulse, label: "Health" },
  { icon: BedDouble, label: "Hospitality" },
];

const goodFit = [
  "You need a real product, a storefront, a dashboard, a booking flow, not a five-page brochure site.",
  "You can describe what the business needs, even roughly. We'll help turn that into a scope.",
  "You want to own the result: your domain, your data, your codebase, with nothing held hostage by a platform.",
  "You're ready to make a decision once a proposal is in front of you, not gather quotes indefinitely.",
];

const notAFit = [
  "You need something live by tomorrow. Good scoping and building both take real time.",
  "You want a template with your logo dropped in. That's a page builder, not what we do here.",
  "You're not sure you want a website or app at all yet. Start with that decision first, we're glad to talk it through.",
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="A studio, not a template shop"
        description="DevCarters exists because too many small and mid-sized businesses get stuck choosing between an agency they can't afford and a page builder their business outgrows in a year."
      />

      <section className="theme-light border-b border-border bg-ink py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-6 sm:px-8">
          <Reveal>
            <p className="text-balance font-display text-2xl font-medium leading-snug tracking-tight text-ink-fg sm:text-3xl">
              We build the same way we&apos;d want it built if it were our
              own product: properly architected, honestly scoped, and
              handed over in a state someone else could maintain.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-ink-fg-muted">
              <p>
                That means a Next.js and React stack instead of a proprietary
                platform, a fixed price instead of an open-ended hourly
                clock, and direct access to the person writing the code
                instead of a project manager relaying your questions.
              </p>
              <p>
                We work with service businesses, retailers, healthcare
                practices, and small teams: anyone who needs a website or
                application to actually run part of their business, not just
                exist. Most of the people we build for don&apos;t have a
                website yet. A smaller number have one that&apos;s stopped
                doing its job. Either way, the process is the same.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="theme-light border-b border-border bg-ink py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="Who we build for"
            title="Range across industries, not one niche"
            description="The common thread isn't the industry, it's a business that needs its product to actually work."
          />
          <RevealGroup className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {industries.map((industry) => (
              <RevealItem
                key={industry.label}
                className="shadow-card flex flex-col items-center gap-3 rounded-2xl bg-surface px-4 py-6 text-center"
              >
                <industry.icon
                  className="size-5 text-primary-soft"
                  strokeWidth={1.75}
                />
                <span className="text-sm font-medium text-ink-fg">
                  {industry.label}
                </span>
              </RevealItem>
            ))}
          </RevealGroup>
          <Reveal delay={0.1}>
            <Link
              href="/work"
              className="mt-8 inline-block text-sm font-medium text-primary-soft transition-colors hover:text-primary-2"
            >
              See the work behind these →
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="theme-light border-b border-border bg-ink py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="How we operate"
            title="Four principles that don't flex per project"
          />
          <RevealGroup className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2">
            {principles.map((principle) => (
              <RevealItem key={principle.title} className="flex gap-4">
                <principle.icon
                  className="mt-0.5 size-5 shrink-0 text-primary-soft"
                  strokeWidth={1.75}
                />
                <div>
                  <h3 className="font-display text-base font-semibold text-ink-fg">
                    {principle.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-fg-muted">
                    {principle.description}
                  </p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="theme-light border-b border-border bg-ink py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="Fit check"
            title="Who this is built for"
            description="We'd rather tell you this up front than find out three weeks into a project."
          />
          <RevealGroup className="mt-12 grid gap-6 lg:grid-cols-2">
            <RevealItem className="shadow-card rounded-2xl bg-surface p-7">
              <h3 className="font-display text-base font-semibold text-ink-fg">
                A good fit if
              </h3>
              <ul className="mt-5 flex flex-col gap-3.5">
                {goodFit.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink-fg-muted">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary-soft" strokeWidth={2} />
                    {item}
                  </li>
                ))}
              </ul>
            </RevealItem>
            <RevealItem className="shadow-card rounded-2xl bg-surface p-7">
              <h3 className="font-display text-base font-semibold text-ink-fg">
                Probably not yet if
              </h3>
              <ul className="mt-5 flex flex-col gap-3.5">
                {notAFit.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink-fg-muted">
                    <X className="mt-0.5 size-4 shrink-0 text-ink-fg-subtle" strokeWidth={2} />
                    {item}
                  </li>
                ))}
              </ul>
            </RevealItem>
          </RevealGroup>
        </div>
      </section>

      <section className="theme-light border-b border-border bg-ink py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <SectionHeading eyebrow="Stack" title="What we build with" />
          <RevealGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {stackGroups.map((group) => (
              <RevealItem
                key={group.label}
                className="shadow-card rounded-2xl bg-surface p-6"
              >
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-primary-soft">
                  {group.label}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {group.items.map((item) => (
                    <li key={item} className="text-sm text-ink-fg-muted">
                      {item}
                    </li>
                  ))}
                </ul>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="theme-light bg-ink py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-6 text-center sm:px-8">
          <Reveal>
            <Globe2 className="mx-auto size-6 text-primary-soft" strokeWidth={1.75} />
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="mt-5 text-balance font-display text-2xl font-semibold tracking-tight text-ink-fg sm:text-3xl">
              Remote by default, wherever your business is
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-4 max-w-xl text-balance text-base leading-relaxed text-ink-fg-muted">
              There&apos;s no office to visit and no reason there needs to be
              one. Calls, screen shares, and a staging link do the same job
              a conference room would, and they work whether your business
              is down the road or on another continent.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
