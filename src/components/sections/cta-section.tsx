import { LinkButton } from "@/components/ui/button";
import { BlobField } from "@/components/ui/blob-field";
import { Reveal } from "@/components/ui/reveal";

export function CtaSection() {
  return (
    <section className="relative overflow-hidden bg-noise py-24 sm:py-32">
      <BlobField />
      <div className="relative mx-auto max-w-3xl px-6 text-center sm:px-8">
        <Reveal>
          <h2 className="text-balance font-display text-3xl font-semibold tracking-tight text-ink-fg sm:text-4xl lg:text-5xl">
            Let&apos;s make your business impossible to overlook.
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="mx-auto mt-5 max-w-lg text-balance text-base leading-relaxed text-ink-fg-muted">
            Tell us what you&apos;re building. We&apos;ll reply with real
            questions and a straight answer on whether we&apos;re the right
            fit.
          </p>
        </Reveal>
        <Reveal delay={0.16}>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <LinkButton href="/contact" withArrow>
              Start a project
            </LinkButton>
            <LinkButton href="/partners" variant="outline" withArrow>
              Explore the partner program
            </LinkButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
