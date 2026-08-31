import { TrendingUp } from "lucide-react";
import { LinkButton } from "@/components/ui/button";
import { BlobField } from "@/components/ui/blob-field";
import { Reveal } from "@/components/ui/reveal";

function DeliveryVisual() {
  return (
    <div className="animate-float shadow-card relative overflow-hidden rounded-2xl border border-border bg-surface">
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
    <section className="theme-light relative overflow-hidden border-b border-border bg-ink py-24 sm:py-32">
      <BlobField className="opacity-70" />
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
            <div className="mt-6 max-w-lg space-y-4 text-balance text-base leading-relaxed text-ink-fg-muted">
              <p>
                Customers decide to trust and rely on your business by how easy and stress free it is to get what they want and the quality of what they receive.
                If the only way to find out what you have is to find your store only when they pass your area, they would just leave you behind in this modern
                era and go with whoever they can check out what they need at anytime, from anywhere they are, like the comfort of their home, work place or leisure area.
              </p>
              <p>
                A website puts you in that comparison, it shows up when
                someone searches for what you do, letting them see your
                work and reach out to you without a phone call. This gives them
                a way to buy or make orders before they even leave the
                house or wherever they are.
              </p>
             
            </div>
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
