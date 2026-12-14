import Link from "next/link";
import { cn } from "@/lib/utils";

type Lane = "support" | "build" | "verify";

const spans: { name: string; note: string; lane: Lane; start: number; end: number; ms: string }[] = [
  { name: "ticket.triage", note: "Duplicate cart lines reported", lane: "support", start: 0, end: 9, ms: "scope" },
  { name: "reproduce", note: "Same product added twice → two rows", lane: "support", start: 7, end: 20, ms: "repro" },
  { name: "isolate.layer", note: "Only rows where variantId IS NULL", lane: "support", start: 18, end: 33, ms: "data" },
  { name: "root_cause", note: "NULL ≠ NULL under a unique index", lane: "build", start: 31, end: 45, ms: "cause" },
  { name: "migration.fix", note: "COALESCE expression index + 409 path", lane: "build", start: 43, end: 66, ms: "fix" },
  {
    name: "test.e2e",
    note: "Tests run `migrate deploy`, as prod does",
    lane: "verify",
    start: 62,
    end: 86,
    ms: "708 ✓",
  },
  { name: "document", note: "Incident write-up for the next reader", lane: "support", start: 84, end: 100, ms: "kb" },
];

/** Replay loop timing, shared by the playhead and the span highlights (see globals.css). */
const REPLAY_SECONDS = 7;
const REPLAY_DELAY = 1.6;

const laneGlow: Record<Lane, string> = {
  support: "var(--accent)",
  build: "var(--fg)",
  verify: "var(--ok)",
};

const laneStyles: Record<Lane, { bar: string; dot: string; label: string }> = {
  support: { bar: "bg-accent", dot: "bg-accent", label: "Support" },
  build: { bar: "bg-fg", dot: "bg-fg", label: "Build" },
  verify: { bar: "bg-ok", dot: "bg-ok", label: "Verify" },
};

/**
 * A real root-cause analysis from the Nuvita codebase, drawn as an
 * observability trace. Pure server-rendered markup; bars animate with CSS only.
 */
export function TraceHero({ className }: { className?: string }) {
  return (
    <figure
      className={cn("relative overflow-hidden rounded-xl border border-line bg-surface shadow-float", className)}
      aria-labelledby="trace-caption"
    >
      <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span aria-hidden className="flex gap-1">
            <span className="size-2 rounded-full bg-line-strong" />
            <span className="size-2 rounded-full bg-line-strong" />
            <span className="size-2 rounded-full bg-line-strong" />
          </span>
          <span className="font-mono text-[0.6875rem] text-fg-muted">trace · NUV-INC-01</span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-sm bg-ok-soft px-1.5 py-0.5 font-mono text-[0.625rem] tracking-wide text-ok uppercase">
          <span aria-hidden className="size-1.5 rounded-full bg-ok" /> resolved
        </span>
      </div>

      {/* Time axis */}
      <div aria-hidden className="relative hidden grid-cols-[7.5rem_1fr] border-b border-line px-4 py-2 sm:grid">
        <span className="font-mono text-[0.625rem] text-fg-subtle">span</span>
        <div className="relative flex justify-between font-mono text-[0.625rem] text-fg-subtle">
          {/* Replay progress: runs along the axis, never over the rows */}
          <span className="trace-progress absolute -bottom-2 left-0 h-[2px] w-0 rounded-full bg-accent">
            <span className="absolute top-1/2 -right-1 size-2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_8px_1px_var(--accent)]" />
          </span>
          <span>report</span>
          <span>diagnose</span>
          <span>fix</span>
          <span>closed</span>
        </div>
      </div>

      <ol className="relative px-4 py-3">
        {/* Grid lines */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-4 left-4 hidden sm:left-[calc(7.5rem+1rem)] sm:block"
        >
          {[0, 25, 50, 75, 100].map((x) => (
            <span key={x} className="absolute inset-y-0 w-px bg-line/70" style={{ left: `${x}%` }} />
          ))}
        </div>
        {spans.map((s, i) => {
          const lane = laneStyles[s.lane];
          return (
            <li
              key={s.name}
              className="group relative grid grid-cols-1 gap-1 py-[7px] sm:grid-cols-[7.5rem_1fr] sm:items-center sm:gap-0"
            >
              <span className="flex items-center gap-2 font-mono text-[0.6875rem] text-fg">
                <span aria-hidden className={cn("size-1.5 shrink-0 rounded-full", lane.dot)} />
                {s.name}
                <span className="sr-only">({lane.label}):</span>
              </span>
              <div className="relative h-5">
                <div
                  aria-hidden
                  className={cn("trace-bar absolute top-1/2 h-[7px] -translate-y-1/2 rounded-[2px]", lane.bar)}
                  style={{
                    left: `${s.start}%`,
                    width: `${s.end - s.start}%`,
                    // Grow in once, then glow each time the replay playhead reaches this span.
                    ["--grow-delay" as string]: `${180 + i * 110}ms`,
                    ["--hit-delay" as string]: `${REPLAY_DELAY + (s.start / 100) * REPLAY_SECONDS}s`,
                    ["--hit" as string]: laneGlow[s.lane],
                  }}
                />
                <span
                  className="absolute top-1/2 -translate-y-1/2 font-mono text-[0.625rem] whitespace-nowrap text-fg-muted"
                  style={s.end > 70 ? { right: `${100 - s.start + 2}%` } : { left: `calc(${s.end}% + 6px)` }}
                >
                  {s.ms}
                </span>
              </div>
              <span className="text-xs leading-snug text-fg-muted sm:col-start-2 sm:-mt-0.5 sm:mb-1">{s.note}</span>
            </li>
          );
        })}
      </ol>

      <figcaption
        id="trace-caption"
        className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-line px-4 py-3 text-xs text-fg-muted"
      >
        <span>
          A real bug from{" "}
          <Link href="/works/nuvita" className="link-underline text-fg">
            Nuvita
          </Link>
          , traced from report to prevention.
        </span>
        <span aria-hidden className="flex items-center gap-3 font-mono text-[0.625rem] uppercase">
          {(Object.keys(laneStyles) as Lane[]).map((l) => (
            <span key={l} className="inline-flex items-center gap-1.5">
              <span className={cn("h-[5px] w-3 rounded-[1px]", laneStyles[l].bar)} />
              {laneStyles[l].label}
            </span>
          ))}
        </span>
      </figcaption>
    </figure>
  );
}
