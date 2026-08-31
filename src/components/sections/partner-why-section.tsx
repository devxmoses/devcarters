import { TrendingUp, RefreshCw, HandCoins, FolderCheck } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { partnerBenefits } from "@/lib/data";

const icons = [TrendingUp, RefreshCw, HandCoins, FolderCheck];

export function PartnerWhySection() {
  return (
    <section className="theme-light border-b border-border bg-ink py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <SectionHeading
            eyebrow="Why partner with us"
            title="Built to be worth your time, not just your name"
            description="A referral program only works if the payout is real and the process doesn't ask more of you than an introduction."
          />

          <RevealGroup className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
            {partnerBenefits.map((item, i) => {
              const Icon = icons[i];
              return (
                <RevealItem key={item.title}>
                  <Icon className="size-5 text-primary-soft" strokeWidth={1.75} />
                  <h3 className="mt-4 font-display text-base font-semibold text-ink-fg">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-fg-muted">
                    {item.description}
                  </p>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
