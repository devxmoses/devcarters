import Link from "next/link";
import { site } from "@/content/site";
import { HeaderShell } from "./header-shell";
import { MobileNav } from "./mobile-nav";
import { NavLinks } from "./nav-links";
import { ThemeToggle } from "./theme-toggle";
import { Monogram } from "./ui";

export function SiteHeader() {
  return (
    <HeaderShell>
      <Link href="/" className="group flex items-center gap-3" aria-label={`${site.name}, home`}>
        <Monogram className="size-7 text-fg transition-transform duration-300 group-hover:-rotate-6" />
        <span className="hidden text-[0.9375rem] font-medium tracking-[-0.01em] sm:inline">{site.name}</span>
      </Link>

      <nav aria-label="Primary" className="hidden lg:block">
        <NavLinks />
      </nav>

      <div className="flex items-center gap-1.5">
        <Link
          href={site.resume.page}
          className="hidden h-9 items-center rounded-md px-3 text-sm text-fg-muted transition-colors hover:text-fg sm:inline-flex"
        >
          Resume
        </Link>
        <ThemeToggle />
        <Link
          href="/contact"
          className="ml-1 hidden h-9 items-center rounded-lg bg-fg px-4 text-sm font-medium text-bg transition-colors hover:bg-fg/85 sm:inline-flex"
        >
          Get in touch
        </Link>
        <MobileNav />
      </div>
    </HeaderShell>
  );
}
