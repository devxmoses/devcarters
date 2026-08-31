import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { navLinks, services, siteConfig } from "@/lib/data";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-ink-2">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-fg-muted">
              {siteConfig.tagline}.
            </p>
            <Link
              href={`mailto:${siteConfig.email}`}
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-ink-fg transition-colors hover:text-primary-soft"
            >
              <Mail className="size-4" strokeWidth={2} />
              {siteConfig.email}
            </Link>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-ink-fg-subtle">
              Navigate
            </h3>
            <ul className="mt-5 flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ink-fg-muted transition-colors hover:text-ink-fg"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-ink-fg-subtle">
              Services
            </h3>
            <ul className="mt-5 flex flex-col gap-3">
              {services.slice(0, 4).map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.id}`}
                    className="text-sm text-ink-fg-muted transition-colors hover:text-ink-fg"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-ink-fg-subtle">
            © {year} DevCarters. All rights reserved.
          </p>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-1.5 text-xs font-medium text-ink-fg-muted transition-colors hover:text-ink-fg"
          >
            Have a project in mind? Let&apos;s talk
            <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
