import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-8 w-8", className)}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="60" height="60" rx="16" fill="#3D5AF6" />
      <path
        d="M40.4 24.0 A13 13 0 1 0 23.6 24.0"
        stroke="#F5F6FB"
        strokeWidth="7.5"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="40.5" cy="25.5" r="3.4" fill="#F5F6FB" />
    </svg>
  );
}

export function Logo({
  className,
  wordmarkClassName,
}: {
  className?: string;
  wordmarkClassName?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      <span
        className={cn(
          "font-display text-[1.05rem] font-semibold tracking-tight text-ink-fg",
          wordmarkClassName
        )}
      >
        DevCarters
      </span>
    </span>
  );
}
