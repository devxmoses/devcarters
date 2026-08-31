import type { Metadata } from "next";
import { GitBranch, MessagesSquare, PackageCheck, ScrollText } from "lucide-react";
import { PageHeader } from "@/components/sections/page-header";
import { CtaSection } from "@/components/sections/cta-section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "DevCarters is a web development studio building applications, e-commerce platforms, and marketing sites for growing businesses.",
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
  { label: "Commerce", items: ["Stripe", "Custom checkout flows"] },
  { label: "Design & Ops", items: ["Figma", "Vercel", "CI/CD pipelines"] },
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
                exist.
              </p>
            </div>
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

      <section className="theme-light bg-ink py-20 sm:py-28">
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

      <CtaSection />
    </>
  );
}
