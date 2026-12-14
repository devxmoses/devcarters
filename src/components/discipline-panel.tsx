import Link from "next/link";
import type React from "react";
import { ArrowUpRight } from "lucide-react";
import type { tracks } from "@/content/site";
import { cn } from "@/lib/utils";

type Track = (typeof tracks)[number];

/**
 * Hero panel: the five disciplines, each linking to where it's shown in depth.
 * Rows slide in, then a highlight cycles through them while a progress line fills
 * the header. CSS-only (see globals.css, .dp-*); switched off under reduced motion.
 */
export function DisciplinePanel({
  items,
  className,
  caption = "Support, engineering and AI, all starting with understanding the system.",
}: {
  items: readonly Track[];
  className?: string;
  caption?: string;
}) {
  // The highlight loop is 10s long; rows share it evenly whatever their count.
  const slot = 10 / items.length;
  return (
    <figure
      aria-labelledby="disciplines-caption"
      className={cn("overflow-hidden rounded-xl border border-line bg-surface shadow-float", className)}
    >
      <div className="relative flex items-center justify-between gap-3 border-b border-line px-5 py-3">
        <span aria-hidden className="flex gap-1.5">
          <span className="size-2 rounded-full bg-line-strong" />
          <span className="size-2 rounded-full bg-line-strong" />
          <span className="size-2 rounded-full bg-line-strong" />
        </span>
        <span className="flex items-center gap-2 font-mono text-[0.6875rem] text-fg-muted">
          <span aria-hidden className="pulse-dot relative size-1.5 rounded-full bg-ok text-ok" />
          what I do · {items.length} disciplines
        </span>
        <span aria-hidden className="dp-progress absolute bottom-0 left-0 h-px w-0 bg-accent" />
      </div>
      <ol className="divide-y divide-line">
        {items.map((t, i) => (
          <li
            key={t.id}
            className="dp-row relative"
            style={
              {
                "--enter": `${200 + i * 90}ms`,
                "--focus": `${0.8 + i * slot}s`,
              } as React.CSSProperties
            }
          >
            {/* Highlight that passes over each row in turn */}
            <span aria-hidden className="dp-focus pointer-events-none absolute inset-0 bg-accent-soft/50">
              <span className="absolute inset-y-0 left-0 w-0.5 bg-accent" />
            </span>
            <Link
              href={t.href}
              className="group relative grid grid-cols-[2rem_1fr_auto] items-start gap-3 px-5 py-4 transition-colors hover:bg-bg-elevated"
            >
              <span className="pt-0.5 font-mono text-xs text-accent-ink">{t.index}</span>
              <span className="min-w-0">
                <span className="block font-medium">
                  {t.title}
                  <span className="font-normal text-fg-muted"> · {t.discipline}</span>
                </span>
                <span className="mt-1 block truncate font-mono text-[0.6875rem] text-fg-muted">
                  {t.highlights.slice(0, 4).join(" · ")}
                </span>
                <span aria-hidden className="dp-meter mt-2 block h-0.5 rounded-full bg-accent/70" />
              </span>
              <ArrowUpRight
                aria-hidden
                className="mt-1 size-4 text-fg-subtle transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-ink"
              />
            </Link>
          </li>
        ))}
      </ol>
      <figcaption
        id="disciplines-caption"
        className="border-t border-line bg-bg-elevated px-5 py-3 text-xs text-fg-muted"
      >
        {caption}
      </figcaption>
    </figure>
  );
}
