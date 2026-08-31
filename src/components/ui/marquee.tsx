import { cn } from "@/lib/utils";

export function Marquee({
  items,
  className,
}: {
  items: string[];
  className?: string;
}) {
  const track = [...items, ...items];
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]",
        className
      )}
    >
      <div className="flex w-max animate-marquee gap-16 py-2">
        {track.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="font-display shrink-0 text-2xl font-medium tracking-tight text-ink-fg-subtle"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
