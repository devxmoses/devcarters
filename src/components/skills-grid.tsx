import type { CapabilityGroup } from "@/content/capabilities";

/** Note shown above a SkillsGrid, explaining the dot. */
export function SkillsLegend() {
  return (
    <>
      <span aria-hidden className="mr-1.5 inline-block size-1.5 -translate-y-0.5 rounded-full bg-accent" />
      marks skills shown in a public project on this site.
    </>
  );
}

/** Skill groups as tag cards. Skills still being developed are left out. */
export function SkillsGrid({ groups }: { groups: CapabilityGroup[] }) {
  return (
    <ul
      data-reveal-stagger
      className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2"
    >
      {groups.map((g) => (
        <li key={g.id} className="spotlight bg-surface p-6">
          <h3 className="font-medium">{g.title}</h3>
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {g.items
              .filter((i) => i.level !== "developing")
              .map((i) => (
                <li
                  key={i.name}
                  className="inline-flex items-center gap-1.5 rounded-md border border-line bg-bg px-2 py-1 text-xs"
                >
                  {i.level === "demonstrated" && (
                    <span className="size-1.5 rounded-full bg-accent">
                      <span className="sr-only">Shown in a public project: </span>
                    </span>
                  )}
                  {i.name}
                </li>
              ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}
