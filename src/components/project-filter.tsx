"use client";

import { useEffect, useState } from "react";
import type { Project, ProjectCategory } from "@/content/projects";
import { cn } from "@/lib/utils";
import { ProjectRow } from "./project-card";

type Filter = "All" | ProjectCategory;

function slugify(f: string) {
  return f
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/**
 * Filterable project index. The active filter is mirrored to the URL hash
 * (e.g. /work#ai-ml) so it can be shared without making the page dynamic.
 */
export function ProjectFilter({ projects, categories }: { projects: Project[]; categories: ProjectCategory[] }) {
  const filters: Filter[] = ["All", ...categories];
  const [active, setActive] = useState<Filter>("All");

  useEffect(() => {
    function fromHash() {
      const hash = window.location.hash.replace("#", "");
      const match = filters.find((f) => slugify(f) === hash);
      setActive(match ?? "All");
    }
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function select(f: Filter) {
    setActive(f);
    const url = f === "All" ? window.location.pathname : `${window.location.pathname}#${slugify(f)}`;
    window.history.replaceState(window.history.state, "", url);
  }

  const visible = active === "All" ? projects : projects.filter((p) => p.categories.includes(active));
  const counts = Object.fromEntries(
    filters.map((f) => [f, f === "All" ? projects.length : projects.filter((p) => p.categories.includes(f)).length]),
  );

  return (
    <div>
      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={active === f}
            onClick={() => select(f)}
            className={cn(
              "inline-flex h-9 items-center gap-2 rounded-md border px-3.5 text-sm transition-colors",
              active === f
                ? "border-fg bg-fg text-bg"
                : "border-line-strong text-fg-muted hover:border-fg/40 hover:text-fg",
            )}
          >
            {f}
            <span className={cn("font-mono text-[0.6875rem]", active === f ? "text-bg/70" : "text-fg-subtle")}>
              {counts[f]}
            </span>
          </button>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "project" : "projects"}
        {active !== "All" ? ` in ${active}` : ""}.
      </p>

      <div className="mt-8 border-b border-line">
        {visible.map((p) => (
          <ProjectRow key={p.slug} project={p} />
        ))}
      </div>
    </div>
  );
}
