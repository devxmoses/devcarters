import Link from "next/link";
import { Users, Building2, Handshake, Megaphone, BedDouble, Share2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealGroup, RevealItem, Reveal } from "@/components/ui/reveal";
import { partnerAudiences } from "@/lib/data";

const icons = [Users, Building2, Handshake, Megaphone, BedDouble, Share2];

export function PartnerWhoSection() {
  return (
    <section className="border-b border-border bg-ink-2 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <SectionHeading
          eyebrow="Who this is for"
          title="You don't need to be a developer to earn from this"
          description="If you talk to business owners in any capacity, you've probably already had the conversation this program is built around."
        />

        <RevealGroup className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {partnerAudiences.map((audience, i) => {
            const Icon = icons[i];
            return (
              <RevealItem key={audience.label}>
                <Icon className="size-5 text-primary-soft" strokeWidth={1.75} />
                <h3 className="mt-4 font-display text-base font-semibold text-ink-fg">
                  {audience.label}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-fg-muted">
                  {audience.description}
                </p>
              </RevealItem>
            );
          })}
        </RevealGroup>

        <Reveal delay={0.1}>
          <Link
            href="/work"
            className="mt-10 inline-block text-sm font-medium text-primary-soft transition-colors hover:text-primary-2"
          >
            See the work behind what you&apos;d be recommending →
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
