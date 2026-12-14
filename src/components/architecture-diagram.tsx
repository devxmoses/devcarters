import type { Project } from "@/content/projects";
import { cn } from "@/lib/utils";

/** Layered architecture diagram rendered as semantic HTML (readable by screen readers). */
export function ArchitectureDiagram({
  architecture,
  compact = false,
}: {
  architecture: Project["architecture"];
  compact?: boolean;
}) {
  const hasPlanned = architecture.layers.some((l) => l.nodes.some((n) => n.planned));
  return (
    <figure className="rounded-lg border border-line bg-surface">
      <ol className={cn("relative", compact ? "p-4" : "p-4 md:p-6")}>
        {architecture.layers.map((layer, i) => (
          <li key={layer.name} className="relative">
            {i > 0 && (
              <div aria-hidden className="flex justify-center py-1.5 md:pl-28">
                <svg width="10" height="18" viewBox="0 0 10 18" className="text-line-strong">
                  <path d="M5 0v15M1.5 11.5 5 15.5l3.5-4" fill="none" stroke="currentColor" strokeWidth="1.25" />
                </svg>
              </div>
            )}
            <div className="grid gap-2 md:grid-cols-[7rem_1fr] md:items-center md:gap-0">
              <h4 className="label">{layer.name}</h4>
              <ul
                className={cn(
                  "grid gap-2",
                  layer.nodes.length === 1 && "grid-cols-1",
                  layer.nodes.length === 2 && "grid-cols-2",
                  layer.nodes.length === 3 && "grid-cols-2 sm:grid-cols-3",
                  layer.nodes.length >= 4 && "grid-cols-2 sm:grid-cols-4",
                )}
              >
                {layer.nodes.map((node) => (
                  <li
                    key={node.label}
                    className={cn(
                      "rounded-md border px-3 py-2.5",
                      node.planned ? "border-dashed border-line-strong bg-transparent" : "border-line bg-bg-elevated",
                    )}
                  >
                    <p
                      className={cn(
                        "text-[0.8125rem] leading-tight font-medium",
                        node.planned ? "text-fg-muted" : "text-fg",
                      )}
                    >
                      {node.label}
                      {node.planned && <span className="sr-only"> (planned)</span>}
                    </p>
                    {node.detail && !compact && (
                      <p className="mt-1 font-mono text-[0.625rem] leading-snug text-fg-muted">{node.detail}</p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
      <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-line px-4 py-3 text-xs text-fg-muted md:px-6">
        <span>{architecture.caption}</span>
        {hasPlanned && (
          <span className="inline-flex items-center gap-1.5 font-mono text-[0.625rem] uppercase" aria-hidden>
            <span className="h-2.5 w-4 rounded-[2px] border border-dashed border-line-strong" /> planned
          </span>
        )}
      </figcaption>
    </figure>
  );
}
