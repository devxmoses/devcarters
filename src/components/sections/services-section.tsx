import Link from "next/link";
import {
  Globe,
  ShoppingBag,
  Layers,
  PenTool,
  TrendingUp,
  Wrench,
  Check,
  ArrowUpRight,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { services } from "@/lib/data";

const icons: Record<string, typeof Globe> = {
  "web-development": Globe,
  ecommerce: ShoppingBag,
  saas: Layers,
  "product-design": PenTool,
  "seo-growth": TrendingUp,
  maintenance: Wrench,
};

export function ServicesSection() {
  return (
    <section id="services" className="border-b border-border bg-ink py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="What we do"
            title="Six services, one accountable team"
            description="Every engagement is scoped, designed, and built by people who write the code, not routed through layers of account management."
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
                <SpotlightCard className="flex h-full flex-col p-7 transition-transform duration-300 hover:-translate-y-1">
                  <div className="flex items-start justify-between">
                    <Icon className="size-6 text-primary-soft" strokeWidth={1.75} />
                    <span className="bg-gradient-to-br from-primary-soft to-violet bg-clip-text font-display text-2xl font-semibold text-transparent">
                      {service.index}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-lg font-semibold text-ink-fg">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-fg-muted">
                    {service.summary}
                  </p>
                  <ul className="mt-5 flex flex-col gap-2 border-t border-border pt-5">
                    {service.points.slice(0, 2).map((point) => (
                      <li
                        key={point}
                        className="flex items-center gap-2 text-xs text-ink-fg-subtle"
                      >
                        <Check className="size-3.5 shrink-0 text-primary-soft" strokeWidth={2} />
                        {point}
                      </li>
                    ))}
                  </ul>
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
