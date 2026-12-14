"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const SELECTOR = "[data-reveal], [data-reveal-stagger] > *";

/**
 * Fallback for browsers without CSS scroll-driven animations: marks reveal
 * targets with `data-revealed` as they enter the viewport. Browsers that support
 * `animation-timeline: view()` do everything in CSS, so this does nothing there.
 */
export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof CSS !== "undefined" && CSS.supports("animation-timeline: view()")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    document.documentElement.setAttribute("data-reveal-ready", "");
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-revealed", "");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    document.querySelectorAll(SELECTOR).forEach((el) => {
      if (!el.hasAttribute("data-revealed")) io.observe(el);
    });
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
