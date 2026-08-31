import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { partnerTiers } from "@/lib/data";

export function PartnerEarningsSection() {
  return (
    <section className="theme-light border-b border-border bg-ink py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <SectionHeading
          eyebrow="Earning structure"
          title="Commission scales with the project, not a flat fee"
          description="The bigger the build, the bigger the cut. Every tier is paid once the client's first payment lands, on top of a standing 5% on anything they pay us afterward."
        />

        <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-3">
          {partnerTiers.map((tier) => (
            <RevealItem
              key={tier.range}
              className="shadow-card flex flex-col gap-4 rounded-2xl bg-surface p-7"
            >
              <div className="bg-gradient-to-br from-primary-soft to-violet bg-clip-text font-display text-4xl font-semibold text-transparent">
                {tier.commission}
              </div>
              <div>
                <div className="font-display text-base font-semibold text-ink-fg">
                  {tier.range}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink-fg-muted">
                  {tier.note}
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal delay={0.15}>
          <div className="shadow-card mt-6 flex flex-col gap-2 rounded-2xl bg-surface-2/60 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="font-display text-base font-semibold text-ink-fg">
                Plus 5% for as long as the client stays
              </div>
              <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-ink-fg-muted">
                Clients who move onto an ongoing support arrangement keep
                paying us, and we keep paying you, on every retainer payment
                they make afterward.
              </p>
            </div>
            <div className="whitespace-nowrap text-sm font-medium text-ink-fg-subtle">
              No cap. No expiry.
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
