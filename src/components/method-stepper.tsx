"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { MethodStep } from "@/content/support";
import { cn } from "@/lib/utils";

/** WAI-ARIA tabs pattern: arrow keys move between steps, Home/End jump. */
export function MethodStepper({ steps }: { steps: MethodStep[] }) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const baseId = useId();
  const step = steps[active];

  function focusTab(i: number) {
    const next = (i + steps.length) % steps.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>) {
    const keys: Record<string, () => void> = {
      ArrowRight: () => focusTab(active + 1),
      ArrowDown: () => focusTab(active + 1),
      ArrowLeft: () => focusTab(active - 1),
      ArrowUp: () => focusTab(active - 1),
      Home: () => focusTab(0),
      End: () => focusTab(steps.length - 1),
    };
    const fn = keys[e.key];
    if (fn) {
      e.preventDefault();
      fn();
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[17rem_1fr] lg:gap-0">
      <div
        role="tablist"
        aria-label="Troubleshooting method steps"
        aria-orientation="vertical"
        className="-mx-5 flex gap-1 overflow-x-auto px-5 pb-1 lg:mx-0 lg:flex-col lg:overflow-visible lg:border-r lg:border-line lg:px-0 lg:pr-6 lg:pb-0"
      >
        {steps.map((s, i) => {
          const selected = i === active;
          return (
            <button
              key={s.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              role="tab"
              type="button"
              id={`${baseId}-tab-${s.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={onKeyDown}
              className={cn(
                "group flex shrink-0 items-center gap-3 rounded-md px-3 py-2.5 text-left text-sm transition-colors",
                selected ? "bg-fg text-bg" : "text-fg-muted hover:bg-fg/5 hover:text-fg",
              )}
            >
              <span className={cn("font-mono text-[0.6875rem]", selected ? "text-bg/60" : "text-fg-subtle")}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-medium">{s.verb}</span>
              {/* Progress tick: steps already passed */}
              <span
                aria-hidden
                className={cn(
                  "ml-auto hidden size-1.5 rounded-full lg:block",
                  i < active ? "bg-accent" : selected ? "bg-bg/60" : "bg-line-strong",
                )}
              />
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-tab-${step.id}`}
        tabIndex={0}
        className="rounded-lg border border-line bg-surface p-6 md:p-8 lg:ml-8"
      >
        <div key={step.id} className="page-enter">
          <div className="flex items-center justify-between gap-4">
            <p className="label">
              Step {active + 1} of {steps.length} · <span className="text-accent-ink">{step.verb}</span>
            </p>
            {/* Progress bar */}
            <div aria-hidden className="hidden h-1 w-32 overflow-hidden rounded-full bg-line sm:block">
              <div
                className="h-full rounded-full bg-accent transition-[width] duration-500 ease-out"
                style={{ width: `${((active + 1) / steps.length) * 100}%` }}
              />
            </div>
          </div>
          <h3 className="display mt-5 text-3xl md:text-4xl">{step.title}</h3>
          <p className="mt-3 text-fg-muted">{step.goal}</p>

          <ul className="mt-7 space-y-3">
            {step.actions.map((a) => (
              <li key={a} className="grid grid-cols-[1.25rem_1fr] gap-3 leading-relaxed">
                <span aria-hidden className="mt-[0.7em] h-px w-3 bg-accent" />
                <span>{a}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm">
              <span className="label mr-2">Output</span>
              <span className="text-fg-muted">{step.output}</span>
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setActive((a) => Math.max(0, a - 1))}
                disabled={active === 0}
                className="inline-flex size-9 items-center justify-center rounded-md border border-line-strong transition-colors hover:border-fg/40 disabled:opacity-40"
                aria-label="Previous step"
              >
                <ArrowLeft aria-hidden className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => setActive((a) => Math.min(steps.length - 1, a + 1))}
                disabled={active === steps.length - 1}
                className="inline-flex size-9 items-center justify-center rounded-md border border-line-strong transition-colors hover:border-fg/40 disabled:opacity-40"
                aria-label="Next step"
              >
                <ArrowRight aria-hidden className="size-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
