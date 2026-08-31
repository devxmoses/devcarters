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
      className={cn("h-11 w-auto sm:h-12 lg:h-14", className)}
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
          "font-display text-xl font-semibold tracking-tight text-ink-fg sm:text-2xl lg:text-[1.7rem]",
          wordmarkClassName
        )}
      >
        DevCarters
      </span>
    </span>
  );
}
