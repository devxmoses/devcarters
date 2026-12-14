import Image from "next/image";
import Link from "next/link";
import { ButtonLink, PageHeader, ResumeLink, Section } from "@/components/ui";
import { independentWork } from "@/content/experience";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About",
  description: `About ${site.name}: an engineer who builds software, understands systems, solves technical problems and works with emerging technology.`,
  path: "/about",
});

const philosophy = [
  {
    title: "Make the important rules impossible to break",
    body: "If something must always be true (debits equal credits, a buyer only sees their own address), it belongs in the schema, the type or the query, not in a comment or a code review.",
  },
  {
    title: "Write for the next reader",
    body: "Design notes explain why a strange-looking choice exists, so nobody 'simplifies' it into a bug. Most of my READMEs are longer than they need to be, on purpose.",
  },
  {
    title: "Side effects never break the core path",
    body: "Emails, notifications and caches are useful, but a failing email should never fail a checkout. Run them after the commit and guard them.",
  },
  {
    title: "Tests should test what production runs",
    body: "The end-to-end suite boots the same app configuration and applies the same migrations as production. Anything else is testing a different system.",
  },
];

const troubleshooting = [
  [
    "Start with the person",
    "What were you trying to do, what happened instead, and when did it start? The answer usually narrows the search in one step.",
  ],
  ["Reproduce before theorising", "A fault I can trigger on demand is a fault I can fix and prove fixed."],
  [
    "Change one thing at a time",
    "Halve the search space with each check: device, network, DNS, service, application, data.",
  ],
  [
    "Fix the cause, then the class",
    "Resolve this ticket, then ask what would stop the whole category of ticket from happening again.",
  ],
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        index="04"
        eyebrow="About"
        title={
          <>
            I care about the system, <em>and the person using it.</em>
          </>
        }
      />

      <section className="container-page">
        <div className="grid gap-10 border-t border-line pt-12 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-3">
            <p className="label">Background</p>
            <figure className="mt-6 max-w-xs md:max-w-none">
              <div className="overflow-hidden rounded-2xl border border-line bg-bg-elevated shadow-float">
                <Image
                  src="/images/moses-oparah.jpg"
                  alt={`Portrait of ${site.name}`}
                  width={960}
                  height={1200}
                  sizes="(min-width: 768px) 22vw, 320px"
                  preload
                  className="h-auto w-full"
                />
              </div>
              <figcaption className="mt-3 font-mono text-[0.6875rem] text-fg-muted">
                {site.name}
                {site.location ? ` · ${site.location}` : ""}
              </figcaption>
            </figure>
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-fg-muted md:col-span-8">
            <p>
              <span className="text-fg">I&rsquo;m {site.name}, a software engineer who works across the stack.</span> I
              build backend services in TypeScript and Node.js on PostgreSQL, interfaces in React and Next.js, and AI
              services in Python. The projects I&rsquo;m proudest of are the ones where correctness really matters: a
              ledger that refuses unbalanced money, a marketplace checkout that is all-or-nothing, a document pipeline
              that won&rsquo;t guess a product SKU.
            </p>
            <p>
              Support is half of what I do, and it shapes the other half. Every ticket and every feature gets the same
              treatment: understand what the person needs, find the real cause, fix it properly, and leave a record so
              the next person moves faster. I&rsquo;m as comfortable in a support queue as in a code review, and I write
              documentation people actually read.
            </p>
            <p>
              I&rsquo;m most interested in emerging technology where it meets real constraints: language models that
              return validated data, cite their sources and send uncertain cases to a human instead of making something
              up.
            </p>
          </div>
        </div>
      </section>

      <Section id="philosophy" label="Engineering philosophy" title="How I build software" className="mt-16">
        <ol
          data-reveal-stagger
          className="grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-2"
        >
          {philosophy.map((p, i) => (
            <li key={p.title} className="spotlight bg-bg p-6 md:p-7">
              <span className="label text-accent-ink">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-lg font-medium tracking-[-0.01em]">{p.title}</h3>
              <p className="mt-2 leading-relaxed text-fg-muted">{p.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="troubleshooting" label="Approach to troubleshooting" title="How I solve problems">
        <dl data-reveal-stagger className="divide-y divide-line border-y border-line">
          {troubleshooting.map(([k, v]) => (
            <div key={k} className="grid gap-2 py-5 md:grid-cols-[16rem_1fr] md:gap-8">
              <dt className="font-medium">{k}</dt>
              <dd className="leading-relaxed text-fg-muted">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-sm text-fg-muted">
          See the full method, with a worked root cause analysis, on the{" "}
          <Link href="/technical-support" className="link-underline text-fg">
            support page
          </Link>
          .
        </p>
      </Section>

      <Section id="timeline" label="Recent work" title="What I've been building">
        <ol className="border-b border-line">
          {independentWork.map((e) => (
            <li key={e.title} className="grid gap-1 border-t border-line py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
              <span className="font-mono text-xs text-fg-muted sm:pt-1">{e.period}</span>
              <span>
                {e.href ? (
                  <Link href={e.href} className="link-underline font-medium">
                    {e.title}
                  </Link>
                ) : (
                  <span className="font-medium">{e.title}</span>
                )}
                <span className="mt-1 block text-sm text-fg-muted">{e.summary}</span>
              </span>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/#experience" variant="secondary">
            Full experience
          </ButtonLink>
          <ResumeLink />
        </div>
      </Section>
    </>
  );
}
