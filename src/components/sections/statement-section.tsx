import { TrendingUp, Users } from "lucide-react";
import { LinkButton } from "@/components/ui/button";
import { BlobField } from "@/components/ui/blob-field";
import { Reveal } from "@/components/ui/reveal";

const barColors = [
  "bg-primary/60",
  "bg-violet/60",
  "bg-primary-soft/70",
  "bg-primary/70",
  "bg-violet/70",
  "bg-primary-soft/80",
  "bg-gradient-to-t from-primary to-violet",
];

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
        <span className="relative ml-auto flex size-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-soft opacity-75" />
          <span className="relative inline-flex size-1.5 rounded-full bg-primary-soft" />
        </span>
      </div>

      <div className="flex flex-col gap-4 p-5 sm:p-6">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-border bg-surface-2/60 p-3.5">
            <div className="flex items-center gap-1.5 text-[11px] text-ink-fg-subtle">
              <Users className="size-3 text-primary-soft" strokeWidth={2} />
              website visitors
            </div>
            <div className="mt-3 font-display text-lg font-semibold text-ink-fg">
              12.4K
            </div>
            <div className="mt-0.5 text-[11px] text-ink-fg-subtle">
              first 90 days live
            </div>
          </div>
          <div className="rounded-xl border border-border bg-surface-2/60 p-3.5">
            <div className="flex items-center gap-1.5 text-[11px] text-ink-fg-subtle">
              <TrendingUp className="size-3 text-violet" strokeWidth={2} />
              tracked sales
            </div>
            <div className="mt-3 font-display text-lg font-semibold text-ink-fg">
              ₦33.6M
            </div>
            <div className="mt-0.5 text-[11px] text-ink-fg-subtle">
              from the site alone
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-surface-2/60 p-3.5">
          <div className="h-2 w-1/3 rounded-full bg-ink-fg-subtle/40" />
          <div className="mt-4 flex h-16 items-end gap-2">
            {[35, 55, 45, 70, 60, 85, 95].map((h, i) => (
              <span
                key={i}
                className={`flex-1 origin-bottom animate-bar-pulse rounded-t-sm ${barColors[i % barColors.length]}`}
                style={{ height: `${h}%`, animationDelay: `${i * 0.15}s` }}
              />
            ))}
          </div>
          <div className="mt-2 text-[11px] text-ink-fg-subtle">
            Visitors and sales, first 90 days after launch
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
                Customers trust and stay in your business by how easy and stress free it is to get what they want and the quality of service they receive.
                If the only way to find out what you have is to roam around your area to find your store or start waiting for you to reply them back on social media, they would just leave you behind in this modern
                era and go with whatever they can check out anwyhere they are and at anytime.
              </p>
              <p>
                A website puts you in that comparison, where anyone can search for what you do, view your
                products and services, and reach out to you. This gives them
                a way to buy or make orders they want before they even leave the
                house or wherever they are.
              </p>
             
            </div>
          </Reveal>

          <Reveal delay={0.18}>
            <p className="mt-6 max-w-lg text-balance text-sm leading-relaxed text-ink-fg-subtle">
              Know a business that needs exactly this?{" "}
              <span className="text-ink-fg-muted">
                Refer them and earn a commission when the project closes.
              </span>
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
              <LinkButton href="/contact" withArrow>
                Let&apos;s build yours
              </LinkButton>
              <LinkButton href="/partners" variant="outline" withArrow>
                Refer a business, earn
              </LinkButton>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <DeliveryVisual />
        </Reveal>
      </div>
    </section>
  );
}
