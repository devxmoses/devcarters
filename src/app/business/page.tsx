import Link from "next/link";
import {
  ArrowRight,
  Check,
  FileSignature,
  Globe,
  Layers,
  LifeBuoy,
  MessageCircle,
  Minus,
  PenTool,
  Plus,
  Search,
  ShoppingBag,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { AvailabilityPill, Backdrop, ButtonLink, Section, Tag } from "@/components/ui";
import { faqs, fit, partnership, process, proof, whyOnline, sampleProposal, services, terms } from "@/content/business";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Business",
  description:
    "Websites, web apps, online stores and SaaS products for businesses, at a fixed price, with support after launch and a referral partnership.",
  path: "/business",
});

const serviceIcons: Record<(typeof services)[number]["icon"], LucideIcon> = {
  web: Globe,
  store: ShoppingBag,
  saas: Layers,
  design: PenTool,
  growth: TrendingUp,
  support: LifeBuoy,
};

export default function BusinessPage() {
  return (
    <>
      {/* Hero: the offer on the left, what a proposal looks like on the right */}
      <div className="relative isolate -mt-16 overflow-hidden pt-16">
        <Backdrop />
        <header className="container-page relative pt-10 pb-10 md:pt-16 md:pb-14">
          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
            <div className="page-enter lg:col-span-7">
              <AvailabilityPill />
              <h1 className="display mt-8 text-[1.65rem] leading-[1.06] min-[380px]:text-[1.8rem] sm:text-[3.1rem] md:text-[3.4rem] lg:text-[2.95rem] xl:text-[3.6rem]">
                Websites and apps that <em className="text-accent-gradient">run part of your business.</em>
              </h1>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-fg-muted">
                Your business needs a place where customers can find you and buy from anywhere, at any time. I design,
                build and support it, at a price agreed before work starts.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <ButtonLink href="/contact">Start a project</ButtonLink>
                <ButtonLink href="#partnership" variant="secondary" icon="none">
                  Become a partner
                </ButtonLink>
              </div>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-fg-muted">
                {["Fixed price", "You own the code", "Support after launch"].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <Check aria-hidden className="size-4 text-accent-ink" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <div className="page-enter-delay relative lg:col-span-5">
              <div
                aria-hidden
                className="absolute inset-x-8 top-8 -bottom-5 rounded-xl border border-line bg-surface/60 shadow-panel"
              />
              <div
                aria-hidden
                className="absolute inset-x-4 top-4 -bottom-2.5 rounded-xl border border-line bg-surface/85"
              />
              <ProposalCard />
            </div>
          </div>
        </header>
      </div>

      {/* Proof band */}
      <section aria-label="In numbers" className="container-page">
        <ul
          data-reveal-stagger
          className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-4"
        >
          {proof.map((p) => (
            <li key={p.label} className="bg-surface p-6">
              <p className="display text-5xl text-accent-ink">{p.value}</p>
              <p className="mt-2 text-sm leading-snug text-fg-muted">{p.label}</p>
            </li>
          ))}
        </ul>
      </section>

      <Section id="why-online" label="01 · Why it matters" title={whyOnline.headline}>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
          <div className="space-y-5 text-lg leading-relaxed text-fg-muted">
            {whyOnline.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div data-reveal-stagger className="grid gap-4 sm:grid-cols-2">
            <JourneyCard title="Without a website" icon={MessageCircle} steps={whyOnline.without} />
            <JourneyCard title="With a website" icon={Search} steps={whyOnline.with} highlight />
          </div>
        </div>
      </Section>

      <Section id="services" label="02 · Services" title="What I build for businesses">
        <ul data-reveal-stagger className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => {
            const Icon = serviceIcons[s.icon];
            return (
              <li
                key={s.title}
                className="spotlight flex flex-col rounded-xl border border-line bg-surface p-6 transition-shadow duration-300 hover:shadow-float"
              >
                <span className="flex size-10 items-center justify-center rounded-lg bg-accent-soft text-accent-ink">
                  <Icon aria-hidden className="size-5" />
                </span>
                <h3 className="mt-5 text-lg font-medium tracking-[-0.01em]">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{s.summary}</p>
                <ul className="mt-5 space-y-2 border-t border-line pt-4 text-sm">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-2">
                      <Check aria-hidden className="mt-0.5 size-3.5 shrink-0 text-accent-ink" />
                      {p}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section id="process" label="03 · Process" title="How a project runs">
        <ol aria-label="Project steps" className="grid gap-8 md:grid-cols-4 md:gap-6">
          {process.map((p, i) => (
            <li key={p.step} className="relative">
              {i < process.length - 1 && (
                <span
                  aria-hidden
                  className="absolute top-[1.125rem] left-10 hidden h-0.5 w-[calc(100%-2.5rem+1.5rem)] bg-accent/40 md:block"
                />
              )}
              <span className="relative flex size-9 items-center justify-center rounded-full border-2 border-accent bg-bg font-mono text-xs text-accent-ink">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-medium">{p.step}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">{p.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="terms" label="04 · Working together" title="What you can count on">
        <dl
          data-reveal-stagger
          className="grid gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-2"
        >
          {terms.map((t) => (
            <div key={t.title} className="bg-bg p-6">
              <dt className="flex items-center gap-2.5 font-medium">
                <span className="flex size-6 items-center justify-center rounded-full bg-accent-soft text-accent-ink">
                  <Check aria-hidden className="size-3.5" />
                </span>
                {t.title}
              </dt>
              <dd className="mt-2 pl-[2.125rem] leading-relaxed text-fg-muted">{t.body}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <div className="rounded-xl border-2 border-accent bg-surface p-6">
            <h3 className="font-medium text-accent-ink">A good fit if</h3>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed">
              {fit.good.map((f) => (
                <li key={f} className="grid grid-cols-[1.25rem_1fr] gap-2">
                  <Check aria-hidden className="mt-0.5 size-4 text-accent-ink" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-line bg-bg-elevated p-6">
            <h3 className="font-medium">Not the right time if</h3>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-fg-muted">
              {fit.notYet.map((f) => (
                <li key={f} className="grid grid-cols-[1.25rem_1fr] gap-2">
                  <Minus aria-hidden className="mt-0.5 size-4" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section id="pricing" label="05 · Pricing & timelines" title="Common questions">
        <div className="divide-y divide-line border-y border-line">
          {faqs.map((f) => (
            <details key={f.q} className="group py-1">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 font-medium [&::-webkit-details-marker]:hidden">
                {f.q}
                <Plus
                  aria-hidden
                  className="size-4 shrink-0 text-fg-muted transition-transform duration-200 group-open:rotate-45"
                />
              </summary>
              <p className="max-w-3xl pb-5 leading-relaxed text-fg-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </Section>

      <Section id="partnership" label="06 · Partnership" title={partnership.pitch} intro={partnership.intro}>
        <div className="overflow-hidden rounded-2xl bg-fg text-bg shadow-float">
          <ul className="grid gap-px bg-bg/15 sm:grid-cols-3">
            {partnership.rates.map((r) => (
              <li key={r.label} className="bg-fg p-6 md:p-8">
                <p className="display text-5xl text-accent dark:text-[#b13a17]">{r.value}</p>
                <p className="mt-2 text-sm text-bg/70">{r.label}</p>
              </li>
            ))}
          </ul>
          <ol className="grid gap-8 border-t border-bg/15 p-6 md:grid-cols-3 md:p-8">
            {partnership.steps.map((s, i) => (
              <li key={s.step}>
                <span className="font-mono text-xs text-bg/60">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 font-medium">{s.step}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-bg/70">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>

        <h3 className="mt-10 font-medium">Who refers</h3>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {partnership.audiences.map((a) => (
            <li key={a}>
              <Tag>{a}</Tag>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-fg-muted">{partnership.note}</p>
        <div className="mt-8">
          <ButtonLink href="/contact" variant="secondary">
            Introduce a business
          </ButtonLink>
        </div>
      </Section>

      {/* Closing CTA */}
      <section aria-labelledby="business-cta-heading" className="container-page mt-20 md:mt-28">
        <div
          data-reveal="scale"
          className="relative isolate overflow-hidden rounded-3xl bg-fg px-6 py-14 text-bg shadow-float md:px-14 md:py-20"
        >
          <p className="label !text-bg/60">Have a project in mind?</p>
          <h2 id="business-cta-heading" className="display mt-5 max-w-3xl text-4xl md:text-6xl">
            Tell me what the business needs. <em>I&rsquo;ll send a fixed quote.</em>
          </h2>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-bg px-5 text-sm font-medium text-fg transition-colors hover:bg-bg/90"
            >
              Start a project <ArrowRight aria-hidden className="size-4" />
            </Link>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex h-11 items-center gap-2 rounded-md border border-bg/25 px-5 text-sm font-medium text-bg transition-colors hover:border-bg/60"
            >
              {site.email}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

/** A customer's path to buying, step by step. */
function JourneyCard({
  title,
  icon: Icon,
  steps,
  highlight = false,
}: {
  title: string;
  icon: LucideIcon;
  steps: string[];
  highlight?: boolean;
}) {
  return (
    <figure
      className={
        highlight
          ? "rounded-xl border-2 border-accent bg-surface p-5 shadow-float"
          : "rounded-xl border border-line bg-bg-elevated p-5"
      }
    >
      <figcaption className="flex items-center gap-2 text-sm font-medium">
        <Icon aria-hidden className={highlight ? "size-4 text-accent-ink" : "size-4 text-fg-muted"} />
        <span className={highlight ? "text-accent-ink" : undefined}>{title}</span>
      </figcaption>
      <ol className="mt-4 space-y-3">
        {steps.map((s, i) => (
          <li key={s} className="grid grid-cols-[1.5rem_1fr] gap-2 text-sm leading-snug">
            <span
              className={
                highlight
                  ? "flex size-5 items-center justify-center rounded-full bg-accent-soft font-mono text-[0.625rem] text-accent-ink"
                  : "flex size-5 items-center justify-center rounded-full bg-line font-mono text-[0.625rem] text-fg-muted"
              }
            >
              {i + 1}
            </span>
            <span className={highlight ? undefined : "text-fg-muted"}>{s}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

/** An example proposal, so visitors see what they get before they ask. Not a real client. */
function ProposalCard() {
  const p = sampleProposal;
  return (
    <figure
      aria-labelledby="proposal-caption"
      className="relative overflow-hidden rounded-xl border border-line bg-surface shadow-float"
    >
      <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3.5">
        <span className="flex items-center gap-2 text-sm font-medium">
          <FileSignature aria-hidden className="size-4 text-accent-ink" />
          Proposal
        </span>
        <span className="rounded-full bg-accent-soft px-2.5 py-0.5 font-mono text-[0.625rem] text-accent-ink">
          Example
        </span>
      </div>
      <div className="space-y-5 px-5 py-5">
        <p className="text-lg font-medium tracking-[-0.01em]">{p.title}</p>
        <div>
          <p className="label">Scope</p>
          <ul className="mt-2 space-y-1.5 text-sm">
            {p.scope.map((s) => (
              <li key={s} className="flex items-center gap-2">
                <Check aria-hidden className="size-3.5 text-accent-ink" />
                {s}
              </li>
            ))}
          </ul>
        </div>
        <dl className="grid grid-cols-2 gap-4 border-t border-line pt-4 text-sm">
          <div>
            <dt className="label">Price</dt>
            <dd className="mt-1">{p.price}</dd>
          </div>
          <div>
            <dt className="label">Timeline</dt>
            <dd className="mt-1">{p.timeline}, weekly staging link</dd>
          </div>
        </dl>
        <div className="border-t border-line pt-4">
          <p className="label">You receive</p>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {p.handover.map((h) => (
              <li key={h}>
                <Tag>{h}</Tag>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <figcaption id="proposal-caption" className="sr-only">
        An example proposal: scope, fixed price, timeline and what you receive at handover.
      </figcaption>
    </figure>
  );
}
