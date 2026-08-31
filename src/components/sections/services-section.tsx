import Link from "next/link";
import {
  Code2,
  Globe,
  ShoppingBag,
  PenTool,
  Wrench,
  Compass,
  ArrowUpRight,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { services } from "@/lib/data";

const icons: Record<string, typeof Code2> = {
  "web-apps": Code2,
  "marketing-sites": Globe,
  ecommerce: ShoppingBag,
  "product-design": PenTool,
  maintenance: Wrench,
  consulting: Compass,
};

export function ServicesSection() {
  return (
    <section id="services" className="border-b border-border py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="What we do"
            title="Six services, one accountable team"
            description="Every engagement is scoped, designed, and built by people who write the code — not routed through layers of account management."
          />
          <Link
            href="/services"
            className="group hidden shrink-0 items-center gap-1.5 text-sm font-medium text-ink-fg-muted transition-colors hover:text-ink-fg sm:inline-flex"
          >
            View all services
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <RevealGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = icons[service.id];
            return (
              <RevealItem key={service.id}>
                <SpotlightCard className="h-full p-7">
                  <div className="flex items-start justify-between">
                    <div className="flex size-11 items-center justify-center rounded-xl border border-border bg-surface-2">
                      <Icon className="size-5 text-primary-soft" strokeWidth={1.75} />
                    </div>
                    <span className="font-mono text-xs text-ink-fg-subtle">
                      {service.index}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-lg font-semibold text-ink-fg">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-fg-muted">
                    {service.summary}
                  </p>
                </SpotlightCard>
              </RevealItem>
            );
          })}
        </RevealGroup>

        <Link
          href="/services"
          className="group mt-10 inline-flex items-center gap-1.5 text-sm font-medium text-ink-fg-muted transition-colors hover:text-ink-fg sm:hidden"
        >
          View all services
          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </section>
  );
}
