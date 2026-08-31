import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow ? (
        <Reveal>
          <div className="mb-4 flex items-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-primary-soft">
            <span className="h-px w-6 bg-primary-soft/60" aria-hidden="true" />
            {eyebrow}
          </div>
        </Reveal>
      ) : null}
      <Reveal delay={0.05}>
        <h2 className="font-display text-balance text-3xl font-semibold tracking-tight text-ink-fg sm:text-4xl">
          {title}
        </h2>
      </Reveal>
      {description ? (
        <Reveal delay={0.1}>
          <p className="mt-4 text-balance text-base leading-relaxed text-ink-fg-muted">
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
