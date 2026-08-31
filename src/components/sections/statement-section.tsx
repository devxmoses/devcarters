import { Search, TrendingUp, Zap, MousePointerClick } from "lucide-react";
import { BlobField } from "@/components/ui/blob-field";
import { LinkButton } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

const points = [
  {
    icon: Search,
    text: "Show up when someone searches for what you do, instead of losing that moment to whichever competitor built a better site.",
  },
  {
    icon: Zap,
    text: "A site that loads in under two seconds instead of losing visitors before it finishes loading.",
  },
  {
    icon: MousePointerClick,
    text: "A clear path to \"contact\" or \"buy\" instead of a visitor hunting for it and giving up.",
  },
  {
    icon: TrendingUp,
    text: "Design that reads as established and trustworthy, not like a weekend template.",
  },
];

function DeliveryVisual() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-[0_30px_80px_-20px_rgba(5,7,13,0.6)]">
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <span className="size-2.5 rounded-full bg-ink-fg-subtle/30" />
        <span className="size-2.5 rounded-full bg-ink-fg-subtle/30" />
        <span className="size-2.5 rounded-full bg-ink-fg-subtle/30" />
        <span className="ml-3 rounded-md bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-ink-fg-subtle">
          yourbusiness.com
        </span>
      </div>

      <div className="flex flex-col gap-4 p-5 sm:p-6">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-border bg-surface-2/60 p-3.5">
            <div className="h-2 w-1/2 rounded-full bg-ink-fg-subtle/40" />
            <div className="mt-3 font-display text-lg font-semibold text-ink-fg">
              1.1s
            </div>
            <div className="mt-0.5 text-[11px] text-ink-fg-subtle">
              page load time
            </div>
          </div>
          <div className="rounded-xl border border-border bg-surface-2/60 p-3.5">
            <div className="h-2 w-2/3 rounded-full bg-ink-fg-subtle/40" />
            <div className="mt-3 font-display text-lg font-semibold text-ink-fg">
              100
            </div>
            <div className="mt-0.5 flex items-center gap-1 text-[11px] text-primary-soft">
              <TrendingUp className="size-3" strokeWidth={2} />
              performance score
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-surface-2/60 p-3.5">
          <div className="h-2 w-1/3 rounded-full bg-ink-fg-subtle/40" />
          <div className="mt-4 flex h-16 items-end gap-2">
            {[35, 55, 45, 70, 60, 85, 95].map((h, i) => (
              <span
                key={i}
                className="flex-1 rounded-t-sm bg-gradient-to-t from-primary/70 to-primary-soft"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
          <div className="mt-2 text-[11px] text-ink-fg-subtle">
            Visitor engagement, first 7 days after launch
          </div>
        </div>
      </div>
    </div>
  );
}

export function StatementSection() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-noise py-24 sm:py-32">
      <BlobField className="opacity-50" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-6 sm:px-8 lg:grid-cols-[1fr_0.9fr] lg:gap-14">
        <div>
          <Reveal>
            <div className="text-xs font-mono uppercase tracking-[0.2em] text-primary-soft">
              Why it matters
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="mt-6 max-w-lg text-balance font-display text-3xl font-semibold leading-snug tracking-tight text-ink-fg sm:text-4xl">
              Your website should be doing more of the selling.
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-lg text-balance text-base leading-relaxed text-ink-fg-muted">
              Most visitors decide whether to trust a business in the
              first few seconds on its site — and a fast, clear,
              well-designed one turns that snap judgment in your favor
              before you&apos;ve said a word. Whether you&apos;re launching
              your first site or replacing one that&apos;s underselling
              you, we build the version that actually earns the click,
              the call, or the sale.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <ul className="mt-8 flex flex-col gap-4">
              {points.map((point) => (
                <li key={point.text} className="flex items-start gap-3">
                  <point.icon
                    className="mt-0.5 size-4 shrink-0 text-primary-soft"
                    strokeWidth={2}
                  />
                  <span className="text-sm leading-relaxed text-ink-fg-muted">
                    {point.text}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.24}>
            <LinkButton href="/contact" withArrow className="mt-9">
              Let&apos;s build yours
            </LinkButton>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <DeliveryVisual />
        </Reveal>
      </div>
    </section>
  );
}
