import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ExperienceEntry } from "@/content/experience";
import { Tag } from "./ui";

export function Timeline({ entries }: { entries: ExperienceEntry[] }) {
  return (
    <ol data-reveal-stagger className="relative">
      {entries.map((e, i) => (
        <li key={`${e.title}-${i}`} className="relative grid gap-3 pb-12 last:pb-0 md:grid-cols-[11rem_1fr] md:gap-10">
          {/* Rail */}
          {i < entries.length - 1 && (
            <span
              aria-hidden
              className="absolute top-3 -bottom-1 left-[3px] w-px bg-line md:left-[calc(11rem+2.5rem/2)]"
            />
          )}
          <span
            aria-hidden
            className="absolute top-[7px] left-0 size-[7px] rounded-full bg-accent ring-4 ring-bg md:left-[calc(11rem+2.5rem/2-3px)]"
          />
          <div className="pl-6 md:pl-0">
            <p className="font-mono text-xs text-fg-muted">{e.period}</p>
            <p className="label mt-1.5">{e.kind}</p>
          </div>
          <div className="pl-6 md:pl-6">
            <h3 className="text-lg font-medium tracking-[-0.01em]">{e.title}</h3>
            <p className="mt-0.5 text-sm text-fg-muted">
              {e.organisation}
              {e.location ? ` · ${e.location}` : ""}
            </p>
            <p className="mt-3 leading-relaxed text-fg-muted">{e.summary}</p>
            <ul className="mt-4 space-y-2">
              {e.highlights.map((h) => (
                <li key={h} className="grid grid-cols-[1rem_1fr] gap-2 text-sm leading-relaxed">
                  <span aria-hidden className="mt-[0.65em] h-px w-2.5 bg-fg-subtle" />
                  {h}
                </li>
              ))}
            </ul>
            {e.stack && (
              <div className="mt-4 flex flex-wrap gap-1.5">
                {e.stack.map((s) => (
                  <Tag key={s}>{s}</Tag>
                ))}
              </div>
            )}
            {e.href && (
              <Link href={e.href} className="group mt-4 inline-flex items-center gap-1.5 text-sm font-medium">
                Case study{" "}
                <ArrowRight aria-hidden className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
