"use client";

import { Moon, Sun } from "lucide-react";

const STORAGE_KEY = "theme";

function currentTheme(): "light" | "dark" {
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

/**
 * Toggles between light and dark. The initial theme is applied before paint by
 * the inline script in the root layout, so this component renders identically
 * on server and client (both icons, swapped with CSS) to avoid a mismatch.
 */
export function ThemeToggle() {
  function toggle() {
    const next = currentTheme() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage unavailable (private mode). The theme still applies for this page.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="group relative inline-flex size-9 items-center justify-center rounded-md text-fg-muted transition-colors hover:bg-fg/5 hover:text-fg"
      aria-label="Toggle colour theme"
      title="Toggle colour theme"
    >
      <Sun aria-hidden className="size-[1.05rem] dark:hidden" strokeWidth={1.75} />
      <Moon aria-hidden className="hidden size-[1.05rem] dark:block" strokeWidth={1.75} />
    </button>
  );
}

/** Inline script run in <head> before first paint. */
export const themeScript = `(function(){try{var t=localStorage.getItem("${STORAGE_KEY}");if(t==="dark"){document.documentElement.setAttribute("data-theme","dark")}}catch(e){}})()`;
