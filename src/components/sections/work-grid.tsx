"use client";

import { useMemo, useState } from "react";
import { WorkCard } from "@/components/ui/work-card";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";
import { workItems } from "@/lib/data";

export function WorkGrid() {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(workItems.map((w) => w.category)))],
    []
  );
  const [active, setActive] = useState("All");

  const filtered =
    active === "All"
      ? workItems
      : workItems.filter((item) => item.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActive(category)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              active === category
                ? "border-primary bg-primary text-white"
                : "border-border text-ink-fg-muted hover:border-border-strong hover:text-ink-fg"
            )}
          >
            {category}
          </button>
        ))}
      </div>

      <RevealGroup className="mt-10 grid gap-6 sm:grid-cols-2" key={active}>
        {filtered.map((item) => (
          <RevealItem key={item.id}>
            <WorkCard item={item} />
          </RevealItem>
        ))}
      </RevealGroup>
    </div>
  );
}
