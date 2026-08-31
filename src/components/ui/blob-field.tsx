import { cn } from "@/lib/utils";

/**
 * Decorative gradient blob field echoing the organic shapes in the
 * DevCarters mark. Purely presentational — kept out of the tab order and
 * off the accessibility tree.
 */
export function BlobField({ className }: { className?: string }) {
  return (
    <div
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      aria-hidden="true"
    >
      <div
        className="absolute -top-40 -left-32 h-[32rem] w-[32rem] animate-blob rounded-[40%_60%_65%_35%/45%_45%_55%_55%] bg-primary/25 blur-[110px]"
        style={{ animationDelay: "-4s" }}
      />
      <div
        className="absolute top-1/3 -right-40 h-[28rem] w-[28rem] animate-blob rounded-[60%_40%_35%_65%/55%_45%_60%_40%] bg-violet/20 blur-[110px]"
        style={{ animationDelay: "-9s" }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,var(--color-ink)_75%)]" />
    </div>
  );
}
