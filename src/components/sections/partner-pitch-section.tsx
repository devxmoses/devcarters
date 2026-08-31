import { Wallet, TrendingUp } from "lucide-react";
import { LinkButton } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

function EarningsVisual() {
  return (
    <div className="animate-float shadow-card relative overflow-hidden rounded-2xl border border-border bg-surface">
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <span className="size-2.5 rounded-full bg-ink-fg-subtle/30" />
        <span className="size-2.5 rounded-full bg-ink-fg-subtle/30" />
        <span className="size-2.5 rounded-full bg-ink-fg-subtle/30" />
        <span className="ml-3 rounded-md bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-ink-fg-subtle">
          example payout
        </span>
      </div>

      <div className="flex flex-col gap-4 p-5 sm:p-6">
        <div className="rounded-xl border border-border bg-surface-2/60 p-4">
          <div className="flex items-center gap-1.5 text-[11px] text-ink-fg-subtle">
            <TrendingUp className="size-3 text-violet" strokeWidth={2} />
            referred project value
          </div>
          <div className="mt-3 font-display text-2xl font-semibold text-ink-fg">
            ₦2,400,000
          </div>
          <div className="mt-0.5 text-[11px] text-ink-fg-subtle">
            an e-commerce build, 12% tier
          </div>
        </div>

        <div className="rounded-xl border border-primary-soft/30 bg-gradient-to-br from-primary/10 to-violet/10 p-4">
          <div className="flex items-center gap-1.5 text-[11px] text-ink-fg-subtle">
            <Wallet className="size-3 text-primary-soft" strokeWidth={2} />
            your commission
          </div>
          <div className="mt-3 bg-gradient-to-br from-primary-soft to-violet bg-clip-text font-display text-3xl font-semibold text-transparent">
            ₦288,000
          </div>
          <div className="mt-0.5 text-[11px] text-ink-fg-subtle">
            for one introduction, paid within 5 business days
          </div>
        </div>
      </div>
    </div>
  );
}

export function PartnerPitchSection() {
  return (
    <section className="theme-light border-b border-border bg-ink py-24 sm:py-32">
      <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-6 sm:px-8 lg:grid-cols-[1fr_0.9fr] lg:gap-14">
        <div>
          <Reveal>
            <div className="text-xs font-mono uppercase tracking-[0.2em] text-primary-soft">
              Partnership Program
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="mt-6 max-w-lg text-balance font-display text-3xl font-semibold leading-snug tracking-tight text-ink-fg sm:text-4xl">
              That conversation you keep having is worth money now.
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="mt-6 max-w-lg space-y-4 text-balance text-base leading-relaxed text-ink-fg-muted">
              <p>
                It usually goes the same way: a business owner mentions they
                need a website, or admits their current one embarrasses
                them, and you nod along and move on because it&apos;s not
                what you do. That moment has a price on it now.
              </p>
              <p>
                Refer them to DevCarters. If it becomes a paid project, you
                earn a real commission, not points, not a discount, actual
                money. We handle the entire relationship from proposal to
                delivery, so all it costs you is the introduction.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.24}>
            <LinkButton href="#apply" withArrow className="mt-9">
              Become a partner
            </LinkButton>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <EarningsVisual />
        </Reveal>
      </div>
    </section>
  );
}
