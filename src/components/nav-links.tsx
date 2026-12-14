"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "@/content/site";
import { cn } from "@/lib/utils";

export function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function NavLinks() {
  const pathname = usePathname();
  return (
    <ul className="flex items-center gap-1">
      {navigation.map((item) => {
        const active = isActivePath(pathname, item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "relative rounded-md px-3 py-2 text-sm whitespace-nowrap transition-colors",
                active ? "text-fg" : "text-fg-muted hover:text-fg",
              )}
            >
              {item.label}
              {active && <span aria-hidden className="absolute inset-x-3 -bottom-px h-px bg-accent" />}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
