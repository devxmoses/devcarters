import Image from "next/image";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { levelMeta, type Level } from "@/content/capabilities";
import { cn } from "@/lib/utils";
import { SignalLanes } from "./signal-lanes";

type Variant = "primary" | "secondary" | "ghost";

const variants: Record<Variant, string> = {
  primary: "bg-fg text-bg hover:bg-fg/85",
  secondary: "border border-line-strong bg-surface/60 text-fg hover:border-fg/40 hover:bg-surface",
  ghost: "text-fg hover:bg-fg/5",
};

const base =
  "group inline-flex h-11 items-center justify-center gap-2 rounded-md px-5 text-sm font-medium tracking-[-0.005em] transition-[background-color,border-color,color,transform] duration-150 active:translate-y-px";

export function ButtonLink({
  href,
  variant = "primary",
  className,
  children,
  icon = "arrow",
}: {
  href: string;
  variant?: Variant;
  className?: string;
  children: ReactNode;
  icon?: "arrow" | "none";
}) {
  return (
    <Link href={href} className={cn(base, variants[variant], className)}>
      {children}
      {icon === "arrow" && (
        <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
      )}
    </Link>
  );
}

export function ExternalLink({ href, className, children, ...rest }: ComponentProps<"a"> & { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={cn("group inline-flex items-center gap-1", className)}
      {...rest}
    >
      {children}
      <ArrowUpRight
        aria-hidden
        className="size-3.5 transition-transform duration-200 group-hover:translate-x-px group-hover:-translate-y-px"
      />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

export type ResumeId = (typeof site.resume.versions)[number]["id"];

/**
 * Resume button. With `version`, downloads that CV directly (for pages about one kind of role);
 * without it, opens the page where visitors choose a CV.
 */
export function ResumeLink({
  variant = "secondary",
  className,
  version,
  label = "Resume",
}: {
  variant?: Variant;
  className?: string;
  version?: ResumeId;
  /** Button text when `version` is set, e.g. when a page offers more than one CV. */
  label?: string;
}) {
  const cv = version && site.resume.versions.find((v) => v.id === version);
  if (cv)
    return (
      <a href={cv.pdf} download className={cn(base, variants[variant], className)}>
        {label}
        <span className="sr-only"> ({cv.label}, PDF)</span>
      </a>
    );
  return (
    <Link href={site.resume.page} className={cn(base, variants[variant], className)}>
      Resume
    </Link>
  );
}

export function Availability({ className }: { className?: string }) {
  if (!site.availability.open) return null;
  return (
    <p className={cn("inline-flex shrink-0 items-center gap-2.5 text-sm whitespace-nowrap text-fg-muted", className)}>
      <span className="pulse-dot relative inline-block size-2 rounded-full bg-ok text-ok" aria-hidden />
      <span>
        <span className="text-fg">{site.availability.label}</span>
      </span>
    </p>
  );
}

/** "Open to new roles" pill with avatar and name, shown above every hero heading. */
export function AvailabilityPill({ className }: { className?: string }) {
  if (!site.availability.open) return null;
  return (
    <Link
      href="/contact"
      className={cn(
        "group inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/80 py-1 pr-3.5 pl-1 text-sm shadow-[0_1px_2px_rgb(20_20_19/0.05)] backdrop-blur-sm transition-colors hover:border-line-strong",
        className,
      )}
    >
      <span className="inline-flex items-center gap-1.5 rounded-full bg-ok-soft px-2.5 py-0.5 text-xs font-medium text-ok">
        <span aria-hidden className="pulse-dot relative inline-block size-1.5 rounded-full bg-ok text-ok" />
        {site.availability.label}
      </span>
      <span className="flex items-center gap-2 text-fg-muted">
        <Image
          src="/images/moses-oparah-avatar.jpg"
          alt=""
          width={48}
          height={48}
          className="size-6 rounded-full border border-line object-cover"
        />
        {site.name}
      </span>
      <ArrowRight aria-hidden className="size-3.5 text-fg-muted transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}

/** Signal lanes + ambient light behind hero areas. Decorative only; desktop only, mobile gets a clean flat background. */
export function Backdrop({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 -z-10 hidden md:block", className)}>
      <SignalLanes origin="top-right" />
      <div className="glow -top-40 right-[-10%] h-[34rem] w-[34rem] md:right-[5%]" />
      <div className="glow glow-cool top-10 -left-40 h-[28rem] w-[28rem]" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-b from-transparent to-bg" />
    </div>
  );
}

/** Pill-shaped eyebrow label with an index. */
export function Eyebrow({ index, children, className }: { index?: string; children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "label inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/80 py-1 pr-3.5 pl-1.5 shadow-[0_1px_2px_rgb(20_20_19/0.04)] backdrop-blur-sm",
        className,
      )}
    >
      {index && (
        <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[0.625rem] text-accent-ink">{index}</span>
      )}
      <span className="text-fg">{children}</span>
    </p>
  );
}

/** Editorial page header used by every inner page. */
export function PageHeader({
  index,
  eyebrow,
  title,
  lede,
  children,
}: {
  index: string;
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="relative isolate -mt-16 overflow-hidden pt-16">
      <Backdrop />
      <header className="container-page page-enter relative pt-14 pb-12 md:pt-24 md:pb-16">
        <Eyebrow index={index}>{eyebrow}</Eyebrow>
        <h1 className="display mt-7 max-w-4xl text-[2.75rem] sm:text-6xl md:text-7xl">{title}</h1>
        {lede && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-fg-muted md:text-xl">{lede}</p>}
        {children && <div className="mt-8">{children}</div>}
      </header>
    </div>
  );
}

/** A section with a narrow label column and a wide content column. */
export function Section({
  id,
  label,
  title,
  intro,
  children,
  className,
  bordered = true,
}: {
  id?: string;
  label: string;
  title?: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
  bordered?: boolean;
}) {
  const headingId = id ? `${id}-heading` : undefined;
  return (
    <section id={id} aria-labelledby={title ? headingId : undefined} className={cn("container-page", className)}>
      <div className={cn("grid gap-8 py-14 md:grid-cols-12 md:gap-10 md:py-20", bordered && "border-t border-line")}>
        <div className="md:col-span-3">
          <p className="label md:sticky md:top-24">{label}</p>
        </div>
        <div className="min-w-0 md:col-span-9">
          {title && (
            <h2 id={headingId} data-reveal className="display max-w-3xl text-4xl md:text-5xl">
              {title}
            </h2>
          )}
          {intro && (
            <div data-reveal className="mt-5 max-w-2xl text-base leading-relaxed text-fg-muted md:text-lg">
              {intro}
            </div>
          )}
          <div data-reveal className={cn(title || intro ? "mt-10 md:mt-12" : undefined)}>
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

// Demonstrated and hands-on are the same ability; colour marks public evidence.
const levelDots: Record<Level, number> = { demonstrated: 3, working: 3, developing: 1 };

/** Categorical level indicator. Three states, always labelled in text. */
export function LevelBadge({ level, className }: { level: Level; className?: string }) {
  const filled = levelDots[level];
  return (
    <span className={cn("inline-flex items-center gap-2 whitespace-nowrap", className)}>
      <span aria-hidden className="flex gap-[3px]">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className={cn(
              "size-[7px] rounded-[2px]",
              i < filled ? (level === "demonstrated" ? "bg-accent" : "bg-fg/70") : "border border-line-strong",
            )}
          />
        ))}
      </span>
      <span className="font-mono text-[0.6875rem] tracking-wide text-fg-muted uppercase">{levelMeta[level].label}</span>
    </span>
  );
}

export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm border border-line bg-surface/50 px-2 py-0.5 font-mono text-[0.6875rem] text-fg-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Monogram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={className}>
      <rect x="0.5" y="0.5" width="31" height="31" rx="6" fill="currentColor" />
      <path
        d="M7.5 22V10.5l4.75 7 4.75-7V22"
        fill="none"
        stroke="var(--bg)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="22.5" cy="18" r="3.75" fill="none" stroke="var(--bg)" strokeWidth="2" />
      <circle cx="26" cy="10" r="1.6" fill="var(--accent)" />
    </svg>
  );
}
