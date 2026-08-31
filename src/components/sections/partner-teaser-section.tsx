import { Handshake } from "lucide-react";
import { LinkButton } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

export function PartnerTeaserSection() {
  return (
    <section className="theme-light bg-ink py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal>
          <div className="shadow-card flex flex-col items-start gap-6 rounded-2xl bg-surface p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div className="flex gap-4">
              <Handshake
                className="mt-0.5 size-6 shrink-0 text-primary-soft"
                strokeWidth={1.75}
              />
              <div>
                <h3 className="font-display text-lg font-semibold text-ink-fg sm:text-xl">
                  Know a business that needs a website?
                </h3>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-ink-fg-muted">
                  Refer them to DevCarters and earn a real commission when
                  the project closes, plus a cut of every retainer payment
                  after that. No cap on how many businesses you refer.
                </p>
              </div>
            </div>
            <LinkButton href="/partners" withArrow className="w-full shrink-0 justify-center sm:w-auto">
              Explore the partner program
            </LinkButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
