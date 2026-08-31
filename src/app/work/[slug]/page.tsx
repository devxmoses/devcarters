import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { BlobField } from "@/components/ui/blob-field";
import { Reveal } from "@/components/ui/reveal";
import { LinkButton } from "@/components/ui/button";
import { CtaSection } from "@/components/sections/cta-section";
import { workItems } from "@/lib/data";

export function generateStaticParams() {
  return workItems.map((item) => ({ slug: item.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = workItems.find((w) => w.id === slug);
  if (!item) return {};
  return {
    title: item.title,
    description: item.description,
  };
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = workItems.findIndex((w) => w.id === slug);
  if (index === -1) notFound();

  const item = workItems[index];
  const next = workItems[(index + 1) % workItems.length];

  return (
    <>
      <section className="relative overflow-hidden border-b border-border bg-noise">
        <BlobField className="opacity-70" />
        <div className="relative mx-auto max-w-6xl px-6 pt-32 pb-14 sm:px-8 sm:pt-36">
          <Reveal>
            <Link
              href="/work"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink-fg-muted transition-colors hover:text-ink-fg"
            >
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
              All work
            </Link>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-primary-soft">
              {item.category}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="mt-5 max-w-2xl text-balance font-display text-4xl font-semibold tracking-tight text-ink-fg sm:text-5xl">
              {item.title}
            </h1>
          </Reveal>

          <Reveal delay={0.14}>
            <p className="mt-5 max-w-xl text-balance text-base leading-relaxed text-ink-fg-muted sm:text-lg">
              {item.description}
            </p>
          </Reveal>

          {item.liveUrl || (item.images && item.images.length > 1) ? (
            <Reveal delay={0.17}>
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
                {item.liveUrl ? (
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-soft transition-colors hover:text-primary-2"
                  >
                    Visit the live site
                    <ArrowUpRight className="size-4" />
                  </a>
                ) : null}
                {item.images && item.images.length > 1 ? (
                  <a
                    href="#more-screens"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-fg-muted transition-colors hover:text-ink-fg"
                  >
                    See more screens
                    <ArrowUpRight className="size-4 rotate-90" />
                  </a>
                ) : null}
              </div>
            </Reveal>
          ) : null}

          <Reveal delay={0.18}>
            <div className="mt-9 grid max-w-xl grid-cols-2 gap-6 border-t border-border pt-6 sm:grid-cols-3">
              <div>
                <div className="font-mono text-xs uppercase tracking-[0.15em] text-ink-fg-subtle">
                  Role
                </div>
                <div className="mt-1.5 text-sm text-ink-fg">{item.role}</div>
              </div>
              <div>
                <div className="font-mono text-xs uppercase tracking-[0.15em] text-ink-fg-subtle">
                  Timeline
                </div>
                <div className="mt-1.5 text-sm text-ink-fg">{item.timeline}</div>
              </div>
              <div>
                <div className="font-mono text-xs uppercase tracking-[0.15em] text-ink-fg-subtle">
                  Stack
                </div>
                <div className="mt-1.5 text-sm text-ink-fg">
                  {item.stack.join(", ")}
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="relative mx-auto max-w-6xl px-6 pb-16 sm:px-8">
          <Reveal delay={0.2}>
            <div className="relative aspect-[2/1] overflow-hidden rounded-2xl border border-border-strong bg-surface-2">
              <Image
                src={item.image}
                alt={`${item.title} preview`}
                fill
                sizes="(min-width: 1152px) 1152px, 100vw"
                priority
                className="object-cover object-top"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="theme-light bg-ink py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-14 px-6 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-primary-soft">
              The problem
            </h2>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="max-w-2xl text-balance font-display text-xl font-medium leading-snug text-ink-fg sm:text-2xl">
              {item.problem}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="theme-light border-b border-border bg-ink py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <Reveal>
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-primary-soft">
              Our approach
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {item.approach.map((step, i) => (
              <Reveal key={step} delay={i * 0.05}>
                <div className="shadow-card flex gap-4 rounded-xl bg-surface p-5">
                  <span className="font-display text-lg font-semibold text-ink-fg-subtle">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="text-sm leading-relaxed text-ink-fg-muted">
                    {step}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {item.images && item.images.length > 1 ? (
        <section id="more-screens" className="scroll-mt-24 border-b border-border bg-ink-2 py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-6 sm:px-8">
            <Reveal>
              <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-primary-soft">
                More screens
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {item.images.map((src, i) => (
                <Reveal key={src} delay={Math.min(i * 0.04, 0.3)}>
                  <div className="overflow-hidden rounded-xl border border-border-strong">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={src}
                      alt={`${item.title} screen ${i + 1}`}
                      className="block h-auto w-full"
                      loading="lazy"
                    />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="theme-light bg-ink py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="shadow-card grid gap-10 rounded-2xl bg-surface p-8 sm:p-12 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-14">
            <Check className="size-8 shrink-0 text-primary" strokeWidth={1.75} />
            <div>
              <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-primary-soft">
                The outcome
              </h2>
              <p className="mt-4 max-w-2xl text-balance text-base leading-relaxed text-ink-fg-muted sm:text-lg">
                {item.outcome}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="theme-light border-b border-border bg-ink py-16">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 sm:px-8">
          <Link
            href={`/work/${next.id}`}
            className="group flex items-center gap-4"
          >
            <div>
              <div className="text-xs text-ink-fg-subtle">Next project</div>
              <div className="mt-1 font-display text-lg font-semibold text-ink-fg transition-colors group-hover:text-primary-soft">
                {next.title}
              </div>
            </div>
            <ArrowUpRight className="size-5 text-ink-fg-subtle transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary-soft" />
          </Link>
          <LinkButton href="/contact" variant="outline" withArrow>
            Start a project
          </LinkButton>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
