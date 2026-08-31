import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { WorkCard } from "@/components/ui/work-card";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { workItems } from "@/lib/data";

export function WorkSection() {
  return (
    <section className="theme-light border-b border-border bg-ink py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Selected work"
            title="Concepts that show how we think"
            description="A set of illustrative builds we designed to demonstrate range across products, not a client list — every new engagement gets this same level of care."
          />
          <Link
            href="/work"
            className="group hidden shrink-0 items-center gap-1.5 text-sm font-medium text-ink-fg-muted transition-colors hover:text-ink-fg sm:inline-flex"
          >
            View all work
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-2">
          {workItems.slice(0, 4).map((item) => (
            <RevealItem key={item.id}>
              <WorkCard item={item} />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
