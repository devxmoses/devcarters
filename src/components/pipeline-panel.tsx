import type React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

/** System design as a request path: each layer has one job. The stack as a concept, not one project. */
const stages = [
  { name: "Edge", detail: "CDN · caching · rate limits" },
  { name: "Interface", detail: "Next.js · React · accessible UI" },
  { name: "API", detail: "REST · auth · validation" },
  { name: "Services", detail: "business rules · events · typed errors" },
  { name: "Data", detail: "PostgreSQL · transactions · indexes" },
  { name: "Async", detail: "queues · retries · idempotency" },
  { name: "AI", detail: "LLM · schema-checked output · citations" },
];

/**
 * Hero panel for the Software Engineering page: a request travelling through each layer
 * of the stack, every layer checked before the next. CSS-only (globals.css, .dp-*);
 * static under reduced motion.
 */
export function PipelinePanel({ className }: { className?: string }) {
  const slot = 10 / stages.length;
  return (
    <figure
      aria-labelledby="pipeline-caption"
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
          system design · request path
        </span>
        <span aria-hidden className="dp-progress absolute bottom-0 left-0 h-px w-0 bg-accent" />
      </div>

      <ol className="divide-y divide-line text-sm">
        {stages.map((s, i) => (
          <li
            key={s.name}
            className="dp-row relative"
            style={{ "--enter": `${200 + i * 80}ms`, "--focus": `${0.8 + i * slot}s` } as React.CSSProperties}
          >
            <span aria-hidden className="dp-focus pointer-events-none absolute inset-0 bg-accent-soft/50">
              <span className="absolute inset-y-0 left-0 w-0.5 bg-accent" />
            </span>
            <div className="relative grid grid-cols-[2rem_1fr_auto] items-center gap-3 px-5 py-3">
              <span className="font-mono text-xs text-accent-ink">{String(i + 1).padStart(2, "0")}</span>
              <span className="min-w-0">
                <span className="block font-medium text-fg">{s.name}</span>
                <span className="block truncate font-mono text-[0.6875rem] text-fg-muted">{s.detail}</span>
                <span aria-hidden className="dp-meter mt-1.5 block h-0.5 rounded-full bg-accent/70" />
              </span>
              <span className="flex size-5 items-center justify-center rounded-full bg-ok-soft text-ok">
                <Check aria-hidden className="size-3" />
                <span className="sr-only">checked</span>
              </span>
            </div>
          </li>
        ))}
      </ol>

      <figcaption
        id="pipeline-caption"
        className="flex items-center justify-between gap-3 border-t border-line bg-bg-elevated px-5 py-3 text-xs text-fg-muted"
      >
        <span>Each layer has one job and checks its input before passing it on.</span>
        <span className="shrink-0 font-mono text-ok">200 OK</span>
      </figcaption>
    </figure>
  );
}
