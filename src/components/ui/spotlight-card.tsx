"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SpotlightCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--y", `${e.clientY - rect.top}px`);
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      className={cn(
        "group shadow-card relative overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300",
        "before:pointer-events-none before:absolute before:inset-0 before:opacity-0 before:transition-opacity before:duration-300 before:content-['']",
        "before:[background:radial-gradient(360px_circle_at_var(--x)_var(--y),rgba(81,112,255,0.14),transparent_70%)]",
        "hover:border-border-strong hover:before:opacity-100 hover:shadow-[0_2px_4px_rgba(16,24,40,0.05),0_16px_36px_-14px_rgba(16,24,40,0.2)]",
        className
      )}
    >
      {children}
    </div>
  );
}
