"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { Button, LinkButton } from "@/components/ui/button";
import { navLinks } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled || open
          ? "border-b border-border bg-ink backdrop-blur-lg"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-4 px-4 py-4 sm:px-6 lg:px-8 lg:py-5">
        <Link href="/" className="shrink-0" aria-label="DevCarters home">
          <Logo className="lg:gap-3" wordmarkClassName="lg:text-xl" />
        </Link>

        <div className="hidden justify-center md:flex">
          <nav
            className="flex items-center gap-8 rounded-full border border-white/10 bg-ink/40 px-6 py-2.5 backdrop-blur-xl lg:gap-9 lg:px-7"
            aria-label="Primary"
          >
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "text-sm font-medium text-ink-fg-muted transition-colors hover:text-ink-fg lg:text-base",
                    active && "text-ink-fg"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center justify-end gap-2">
          <LinkButton
            href="/contact"
            withArrow
            className="hidden md:inline-flex lg:px-7 lg:py-3.5 lg:text-base"
          >
            Start a project
          </LinkButton>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex items-center justify-center p-1 text-ink-fg transition-colors hover:text-primary-soft md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="mx-4 overflow-hidden rounded-2xl border border-white/10 bg-ink/95 backdrop-blur-xl sm:mx-6 md:hidden"
          >
            <nav className="flex flex-col gap-1 p-3" aria-label="Mobile">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-3 text-base font-medium text-ink-fg-muted transition-colors hover:bg-surface hover:text-ink-fg"
                >
                  {link.label}
                </Link>
              ))}
              <Button
                as={Link}
                href="/contact"
                onClick={() => setOpen(false)}
                className="mt-2 w-full justify-center"
              >
                Start a project
              </Button>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
