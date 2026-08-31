import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { workItems } from "@/lib/data";

type WorkItem = (typeof workItems)[number];

export function WorkCard({ item }: { item: WorkItem }) {
  return (
    <Link
      href={`/work/${item.id}`}
      className="shadow-card group block overflow-hidden rounded-2xl bg-surface transition-shadow hover:shadow-[0_2px_4px_rgba(16,24,40,0.05),0_16px_36px_-14px_rgba(16,24,40,0.2)]"
    >
      <div
        className={cn(
          "relative flex aspect-[16/10] flex-col justify-between overflow-hidden bg-gradient-to-br p-5",
          item.accent
        )}
      >
        <div className="absolute inset-0 opacity-[0.15] [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:24px_24px]" />

        <div className="relative flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-white/40" />
          <span className="size-2.5 rounded-full bg-white/40" />
          <span className="size-2.5 rounded-full bg-white/40" />
        </div>

        <div className="relative flex flex-col gap-2">
          <div className="h-2.5 w-3/5 rounded-full bg-white/30" />
          <div className="h-2.5 w-2/5 rounded-full bg-white/20" />
        </div>

        <span className="absolute right-4 top-4 rounded-full bg-black/25 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
          Concept
        </span>
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-xs uppercase tracking-[0.15em] text-primary-soft">
            {item.category}
          </span>
        </div>
        <h3 className="mt-3 font-display text-xl font-semibold text-ink-fg">
          {item.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-fg-muted">
          {item.description}
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {item.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-border px-2.5 py-1 text-xs text-ink-fg-subtle"
              >
                {tech}
              </span>
            ))}
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-ink-fg-muted transition-colors group-hover:text-primary-soft">
            View case study
            <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
