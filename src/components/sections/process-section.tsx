import { SectionHeading } from "@/components/ui/section-heading";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { process } from "@/lib/data";

export function ProcessSection() {
  return (
    <section className="border-b border-border bg-ink-2 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <SectionHeading
          eyebrow="How we work"
          title="A process built around visibility"
          description="No black box between kickoff and delivery. You see design and progress at every stage, not just the finished build."
        />

        <RevealGroup className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((step, i) => (
            <RevealItem key={step.index} className="relative">
              <div className="flex items-center gap-4">
                <span className="bg-gradient-to-br from-primary-soft to-violet bg-clip-text font-display text-3xl font-semibold text-transparent">
                  {step.index}
                </span>
                <span
                  className="h-px flex-1 animate-shimmer bg-[length:200%_100%]"
                  aria-hidden="true"
                  style={{
                    display: i === process.length - 1 ? "none" : undefined,
                    backgroundImage:
                      "linear-gradient(90deg, var(--color-border) 0%, var(--color-border) 35%, var(--color-primary-soft) 50%, var(--color-violet) 58%, var(--color-border) 65%, var(--color-border) 100%)",
                  }}
                />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-ink-fg">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-fg-muted">
                {step.description}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
