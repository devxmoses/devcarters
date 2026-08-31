import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { workItems } from "@/lib/data";

type WorkItem = (typeof workItems)[number];

export function WorkCard({ item }: { item: WorkItem }) {
  return (
    <Link
      href={`/work/${item.id}`}
      className="shadow-card group block overflow-hidden rounded-2xl bg-surface transition-shadow hover:shadow-[0_2px_4px_rgba(16,24,40,0.05),0_16px_36px_-14px_rgba(16,24,40,0.2)]"
    >
      <div className="relative aspect-[2/1] overflow-hidden bg-surface-2">
        <Image
          src={item.image}
          alt={`${item.title} preview`}
          fill
          sizes="(min-width: 1024px) 560px, 90vw"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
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
