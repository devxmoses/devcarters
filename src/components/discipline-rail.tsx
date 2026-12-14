"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowLeft, ArrowRight, CodeXml, Database, Headset, ScanSearch, Sparkles } from "lucide-react";
import type { tracks } from "@/content/site";
import { cn } from "@/lib/utils";

type Track = (typeof tracks)[number];

const icons = {
  build: CodeXml,
  architect: Database,
  integrate: Sparkles,
  troubleshoot: ScanSearch,
  guide: Headset,
} as const;

/** Width of the edge each card keeps visible once it is stacked (matches the card's left band). */
const SPINE = 52;

/**
 * Horizontal stacking rail. Cards sit side by side and scroll left to right;
 * cards you have passed stick to the left edge and pile up, each keeping its
 * icon band visible, while the cards ahead stay fully readable.
 *
 * Motion (all disabled under prefers-reduced-motion). The animation only ever
 * opens cards; stacking them is left entirely to the visitor's own scrolling.
 * - deal-out entrance: cards start gathered in the stack and spread into the row
 * - slow drift: the open row glides left to reveal the off-screen cards and back.
 *   It moves the row with a transform, not the scroll position, so nothing stacks.
 *   Hover pauses it; any manual scroll, swipe, key or button press ends it.
 * - idle life: a gentle vertical bob per card and a signal travelling down each edge line
 * - a nudging "Scroll" hint
 */
export function DisciplineRail({ items }: { items: readonly Track[] }) {
  const railRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [entered, setEntered] = useState(false);
  const [drifting, setDrifting] = useState(true);
  const listRef = useRef<HTMLOListElement>(null);

  // Enable entrance styles only once JavaScript runs, so no-JS visitors still see every card.
  useEffect(() => {
    wrapRef.current?.setAttribute("data-rail-ready", "");
    const rail = railRef.current;
    if (!rail) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setEntered(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(rail);
    return () => io.disconnect();
  }, []);

  // Drift distance: how far the row must glide for the last card to come fully into view.
  useEffect(() => {
    const rail = railRef.current;
    const list = listRef.current;
    if (!rail || !list) return;
    const measure = () => {
      const cards = list.querySelectorAll<HTMLElement>("[data-rail-card]");
      const last = cards[cards.length - 1];
      if (!last) return;
      // Measure against the rail itself (offsetLeft is relative to an outer ancestor).
      const lastRight = last.getBoundingClientRect().right - rail.getBoundingClientRect().left + rail.scrollLeft;
      const distance = Math.max(0, lastRight - rail.clientWidth);
      // Run-out after the last card, so manual scrolling can carry it all the way onto the stack.
      const runout = Math.max(0, rail.clientWidth - last.offsetWidth - (cards.length - 1) * SPINE - 12);
      list.style.setProperty("--runout", `${runout}px`);
      list.style.setProperty("--drift", `${-distance}px`);
      // About 60px per second while moving; each glide takes 38% of the cycle (see @keyframes rail-drift).
      list.style.setProperty("--drift-duration", `${Math.max(10, distance / 60 / 0.38).toFixed(1)}s`);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // The visitor takes over: ease the row back into place, then stop drifting for good.
  useEffect(() => {
    const rail = railRef.current;
    const list = listRef.current;
    if (!rail || !list || !drifting) return;
    const takeOver = () => {
      const current = getComputedStyle(list).transform;
      list.style.transform = current === "none" ? "" : current;
      setDrifting(false);
      requestAnimationFrame(() => {
        list.style.transition = "transform 450ms cubic-bezier(0.2, 0.8, 0.2, 1)";
        list.style.transform = "translateX(0)";
      });
    };
    // The drift never changes scrollLeft, so any rail scroll is the visitor's own.
    rail.addEventListener("scroll", takeOver, { passive: true, once: true });
    rail.addEventListener("keydown", takeOver, { once: true });
    return () => {
      rail.removeEventListener("scroll", takeOver);
      rail.removeEventListener("keydown", takeOver);
    };
  }, [drifting]);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const cards = Array.from(rail.querySelectorAll<HTMLElement>("[data-rail-card]"));
    let frame = 0;

    function update() {
      frame = 0;
      const max = rail!.scrollWidth - rail!.clientWidth;
      const x = rail!.scrollLeft;
      setProgress(max > 0 ? x / max : 0);
      setAtStart(x <= 2);
      setAtEnd(x >= max - 2);
      // How much of each card is covered by the next one (0 → open, 1 → fully stacked).
      for (let i = 0; i < cards.length - 1; i++) {
        const a = cards[i].getBoundingClientRect();
        const b = cards[i + 1].getBoundingClientRect();
        const covered = Math.min(1, Math.max(0, (a.right - b.left) / (a.width - SPINE)));
        cards[i].style.setProperty("--covered", covered.toFixed(3));
      }
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    rail.addEventListener("scroll", onScroll, { passive: true });
    // Re-measure once the deal-out finishes, in case the visitor scrolled mid-animation.
    rail.addEventListener("animationend", onScroll);
    window.addEventListener("resize", onScroll);
    return () => {
      rail.removeEventListener("scroll", onScroll);
      rail.removeEventListener("animationend", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  function step(dir: 1 | -1) {
    const rail = railRef.current;
    if (!rail) return;
    if (drifting) {
      const list = listRef.current;
      if (list) {
        list.style.transition = "transform 450ms cubic-bezier(0.2, 0.8, 0.2, 1)";
        list.style.transform = "translateX(0)";
      }
      setDrifting(false);
    }
    const card = rail.querySelector<HTMLElement>("[data-rail-card]");
    const distance = card ? card.offsetWidth - SPINE + 12 : rail.clientWidth * 0.6;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    rail.scrollBy({ left: dir * distance, behavior: reduce ? "auto" : "smooth" });
  }

  return (
    <div ref={wrapRef} data-rail-entered={entered || undefined}>
      <div
        ref={railRef}
        role="region"
        aria-label="What I do: scroll horizontally to see each discipline"
        tabIndex={0}
        className="[scrollbar-width:none] overflow-x-auto pt-2 pb-8 outline-none focus-visible:ring-2 focus-visible:ring-accent/40 [&::-webkit-scrollbar]:hidden"
        // Contained in the content column. While the row drifts, both edges fade softly;
        // at rest only the right edge fades, so the stack on the left stays crisp.
        style={{
          maskImage: `linear-gradient(to right, ${entered && drifting ? "transparent, #000 2rem" : "#000, #000"}, #000 calc(100% - 2rem), transparent)`,
          WebkitMaskImage: `linear-gradient(to right, ${entered && drifting ? "transparent, #000 2rem" : "#000, #000"}, #000 calc(100% - 2rem), transparent)`,
        }}
      >
        <ol
          ref={listRef}
          className={cn(
            "flex w-max gap-3 [--cw:min(78vw,19.5rem)] lg:[--cw:20.5rem]",
            entered && drifting && "rail-drift",
          )}
        >
          {items.map((t, i) => {
            const Icon = icons[t.id];
            return (
              <li
                key={t.id}
                data-rail-card
                className="sticky shrink-0 [--covered:0]"
                style={{ left: `${i * SPINE}px`, zIndex: i + 1 }}
              >
                <div className="rail-enter" style={{ "--i": i, "--d": `${150 + i * 90}ms` } as CSSProperties}>
                  <article
                    className="rail-bob spotlight relative flex h-[17.5rem] w-(--cw) overflow-hidden rounded-2xl border border-line bg-surface shadow-[-14px_0_32px_-22px_rgb(20_20_19/0.45),0_20px_50px_-30px_rgb(20_20_19/0.25)]"
                    style={
                      {
                        filter: "brightness(calc(1 - var(--covered) * 0.035))",
                        "--bob": `${-i * 1.3}s`,
                      } as CSSProperties
                    }
                  >
                    {/* Edge band: stays visible when the card is stacked */}
                    <div
                      className="relative flex shrink-0 flex-col items-center gap-2.5 border-r border-line bg-bg-elevated py-5"
                      style={{ width: SPINE }}
                    >
                      <span className="flex size-8 items-center justify-center rounded-lg border border-accent/25 bg-accent-soft text-accent-ink">
                        <Icon aria-hidden className="size-4" strokeWidth={1.8} />
                      </span>
                      <span className="font-mono text-[0.6875rem] text-fg-muted">{t.index}</span>
                      <span
                        aria-hidden
                        className="relative mt-1 w-px flex-1 bg-linear-to-b from-accent/50 to-transparent"
                      >
                        <span
                          className="rail-signal absolute -left-px h-7 w-[3px] rounded-full bg-linear-to-b from-transparent via-accent to-transparent opacity-0"
                          style={{ "--sig": `${i * 0.7}s` } as CSSProperties}
                        />
                      </span>
                    </div>

                    {/* Body: fades as the card is covered by the next */}
                    <div
                      className="relative flex min-w-0 flex-1 flex-col p-5"
                      style={{ opacity: "clamp(0, calc((1 - var(--covered)) * 2.2), 1)" }}
                    >
                      <p className="label">{t.discipline}</p>
                      <h3 className="display mt-2 text-[1.7rem]">{t.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-fg-muted">{t.summary}</p>
                      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Key skills">
                        {t.highlights.slice(0, 3).map((h) => (
                          <li
                            key={h}
                            className="rounded-md border border-line bg-bg-elevated px-2 py-0.5 font-mono text-[0.6875rem] text-fg-muted"
                          >
                            {h}
                          </li>
                        ))}
                      </ul>
                      <Link
                        href={t.href}
                        className="group relative mt-auto inline-flex w-fit items-center gap-1.5 pt-3 text-[0.8125rem] font-medium"
                      >
                        {t.cta}
                        <ArrowRight
                          aria-hidden
                          className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                        />
                      </Link>
                    </div>
                  </article>
                </div>
              </li>
            );
          })}
          {/* Run-out so the last card can travel left and complete the stack */}
          <li aria-hidden className="w-(--runout,0px) shrink-0" />
        </ol>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-5">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => step(-1)}
            disabled={atStart}
            aria-label="Scroll back"
            className="inline-flex size-11 items-center justify-center rounded-full border border-line-strong bg-surface transition-colors hover:border-fg/40 disabled:opacity-35"
          >
            <ArrowLeft aria-hidden className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            disabled={atEnd}
            aria-label="Scroll forward"
            className="inline-flex size-11 items-center justify-center rounded-full bg-fg text-bg transition-colors hover:bg-fg/85 disabled:opacity-35"
          >
            <ArrowRight aria-hidden className="size-4" />
          </button>
        </div>
        <div aria-hidden className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-line">
          <div
            className={cn("absolute inset-y-0 left-0 rounded-full bg-accent transition-[width] duration-150")}
            style={{ width: `${Math.max(8, progress * 100)}%` }}
          />
        </div>
        <span className="hidden font-mono text-xs text-fg-muted sm:block">
          Scroll <span className="rail-nudge inline-block">→</span>
        </span>
      </div>
    </div>
  );
}
