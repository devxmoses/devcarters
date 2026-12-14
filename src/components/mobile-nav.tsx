"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, FileText, Menu, X } from "lucide-react";
import { navigation, site } from "@/content/site";
import { cn } from "@/lib/utils";
import { isActivePath } from "./nav-links";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Close whenever the route changes. Track the last pathname in state so the
  // reset happens during render, not in an effect.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const focusables = panel?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
    focusables?.[0]?.focus();

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
        return;
      }
      // Keep keyboard focus inside the open menu.
      if (e.key === "Tab" && focusables && focusables.length > 0) {
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  return (
    <div className="xl:hidden">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className="inline-flex size-9 items-center justify-center rounded-md text-fg transition-colors hover:bg-fg/5"
      >
        {open ? (
          <X aria-hidden className="size-5" strokeWidth={1.75} />
        ) : (
          <Menu aria-hidden className="size-5" strokeWidth={1.75} />
        )}
      </button>

      <div id="mobile-menu" ref={panelRef} hidden={!open} className="fixed inset-0 -z-10 overflow-y-auto bg-bg pt-16">
        <nav aria-label="Mobile" className="container-page flex min-h-full flex-col py-6">
          <ul className="divide-y divide-line border-y border-line">
            {navigation.map((item, i) => {
              const active = isActivePath(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 py-4"
                  >
                    <span className="label w-6">{String(i + 1).padStart(2, "0")}</span>
                    <span className={cn("display text-4xl", active ? "text-accent-ink" : "text-fg")}>{item.label}</span>
                  </Link>
                </li>
              );
            })}
            <li>
              <Link href="/contact" onClick={() => setOpen(false)} className="flex items-baseline gap-4 py-4">
                <span className="label w-6">{String(navigation.length + 1).padStart(2, "0")}</span>
                <span className="display text-4xl text-fg">Contact</span>
              </Link>
            </li>
          </ul>
          <div className="mt-8 grid gap-3">
            <Link
              href={site.resume.page}
              onClick={() => setOpen(false)}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-fg text-sm font-medium text-bg"
            >
              <FileText aria-hidden className="size-4" /> Resume
            </Link>
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-line-strong text-sm font-medium"
            >
              GitHub <ArrowUpRight aria-hidden className="size-4" />
            </a>
          </div>
        </nav>
      </div>
    </div>
  );
}
