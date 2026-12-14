import { cn } from "@/lib/utils";

export type StackGroup = { label: string; items: readonly string[] };

/** Labelled rows of tool chips, e.g. "Build: TypeScript, NestJS …". */
export function StackGroups({ groups, className }: { groups: readonly StackGroup[]; className?: string }) {
  return (
    <dl className={cn("space-y-2.5", className)}>
      {groups.map((g) => (
        <div key={g.label} className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:gap-3">
          <dt className="w-16 shrink-0 font-mono text-[0.6875rem] text-fg-subtle">{g.label}</dt>
          <dd>
            <ul className="flex flex-wrap gap-1.5" aria-label={`${g.label} tools`}>
              {g.items.map((t) => (
                <li
                  key={t}
                  className="rounded-md border border-line bg-surface/70 px-2 py-0.5 font-mono text-xs text-fg-muted backdrop-blur-sm"
                >
                  {t}
                </li>
              ))}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  );
}
