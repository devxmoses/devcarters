"use client";

import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Sticky header: transparent and seamless at the top, a floating rounded bar once the page scrolls.
 * The outer element keeps a fixed height, so nothing below it moves.
 *
 * The frosted blur lives on a sibling layer, not on an ancestor of the content:
 * `backdrop-filter` on an ancestor would become the containing block for the
 * mobile menu's `position: fixed` panel and clip it.
 */
export function HeaderShell({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header data-scrolled={scrolled} className="group/header no-print sticky top-0 z-50 h-16">
      {/* At the top the header is transparent with no divider, so the hero runs up beneath it. */}
      <div className="relative mx-auto h-full w-full max-w-[76rem] px-2 transition-[padding] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-data-[scrolled=true]/header:px-3 group-data-[scrolled=true]/header:pt-2 md:px-4">
        <div className="relative h-full transition-[height] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-data-[scrolled=true]/header:h-[3.25rem]">
          {/* Floating pill: frosted surface, hairline border, soft shadow */}
          <div
            aria-hidden
            className={cn(
              "absolute inset-0 rounded-2xl border border-transparent opacity-0 transition-[opacity,box-shadow,border-color] duration-500",
              "group-data-[scrolled=true]/header:border-line group-data-[scrolled=true]/header:opacity-100",
              "bg-bg/75 shadow-[0_1px_0_rgb(255_255_255/0.6)_inset,0_10px_30px_-12px_rgb(20_20_19/0.18),0_2px_6px_-2px_rgb(20_20_19/0.06)] backdrop-blur-xl backdrop-saturate-150",
              "dark:shadow-[0_1px_0_rgb(255_255_255/0.04)_inset,0_12px_32px_-12px_rgb(0_0_0/0.7)]",
            )}
          />
          <div className="relative flex h-full items-center justify-between gap-6 px-3 transition-[padding] duration-500 group-data-[scrolled=true]/header:px-4 md:px-4">
            {children}
          </div>
        </div>
      </div>
    </header>
  );
}
