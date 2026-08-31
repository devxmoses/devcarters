import Link from "next/link";
import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const base =
  "group relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-soft focus-visible:ring-offset-2 focus-visible:ring-offset-ink disabled:pointer-events-none disabled:opacity-50";

const variants = {
  primary:
    "overflow-hidden bg-gradient-to-r from-primary-2 via-primary to-primary-2 text-white shadow-[0_1px_0_rgba(255,255,255,0.25)_inset,0_8px_20px_-8px_rgba(61,84,224,0.65)] hover:from-primary-2 hover:via-primary-soft hover:to-primary-2 px-6 py-3",
  secondary:
    "bg-ink-fg text-ink hover:bg-white px-6 py-3",
  outline:
    "border border-border-strong text-ink-fg hover:border-primary-soft hover:text-primary-soft px-6 py-3",
  ghost: "text-ink-fg-muted hover:text-ink-fg px-2 py-1",
};

type ButtonProps<T extends ElementType> = {
  as?: T;
  variant?: keyof typeof variants;
  withArrow?: boolean;
  children: ReactNode;
  className?: string;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "className" | "children">;

export function Button<T extends ElementType = "button">({
  as,
  variant = "primary",
  withArrow = false,
  children,
  className,
  ...props
}: ButtonProps<T>) {
  const Tag = as ?? "button";
  return (
    <Tag className={cn(base, variants[variant], className)} {...props}>
      {variant === "primary" ? (
        <span
          className="animate-shine pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-transparent via-white/35 to-transparent"
          aria-hidden="true"
        />
      ) : null}
      <span className="relative">{children}</span>
      {withArrow ? (
        <ArrowUpRight
          className="relative size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          strokeWidth={2}
        />
      ) : null}
    </Tag>
  );
}

export function LinkButton({
  href,
  variant = "primary",
  withArrow = true,
  children,
  className,
}: {
  href: string;
  variant?: keyof typeof variants;
  withArrow?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Button as={Link} href={href} variant={variant} withArrow={withArrow} className={className}>
      {children}
    </Button>
  );
}
