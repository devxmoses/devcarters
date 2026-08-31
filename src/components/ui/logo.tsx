import Image from "next/image";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <Image
      src="/logo-mark.png"
      alt=""
      width={64}
      height={61}
      priority
      className={cn("h-9 w-auto lg:h-10", className)}
    />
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
