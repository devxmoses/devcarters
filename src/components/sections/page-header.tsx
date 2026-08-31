import { BlobField } from "@/components/ui/blob-field";
import { Reveal } from "@/components/ui/reveal";

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-noise">
      <BlobField className="opacity-70" />
      <div className="relative mx-auto max-w-6xl px-6 pt-20 pb-16 sm:px-8 sm:pt-24 sm:pb-20">
        <Reveal>
          <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-primary-soft">
            <span className="h-px w-6 bg-primary-soft/60" aria-hidden="true" />
            {eyebrow}
          </div>
        </Reveal>
        <Reveal delay={0.06}>
          <h1 className="mt-6 max-w-2xl text-balance font-display text-4xl font-semibold tracking-tight text-ink-fg sm:text-5xl">
            {title}
          </h1>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mt-5 max-w-xl text-balance text-base leading-relaxed text-ink-fg-muted sm:text-lg">
            {description}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
