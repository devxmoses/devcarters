import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageHeader } from "@/components/sections/page-header";
import { CtaSection } from "@/components/sections/cta-section";
import { Reveal } from "@/components/ui/reveal";
import { services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Web applications, marketing sites, e-commerce, product design, ongoing support, and technical consulting — built by DevCarters.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Five ways to work with us"
        description="Each service can stand alone or combine into a full build — from first wireframe to a product your team maintains for years."
      />

      <section className="theme-light bg-ink py-4 sm:py-8">
        <div className="mx-auto max-w-6xl divide-y divide-border px-6 sm:px-8">
          {services.map((service) => (
            <div
              key={service.id}
              id={service.id}
              className="scroll-mt-24 grid gap-8 py-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16"
            >
              <Reveal>
                <span className="font-mono text-sm text-ink-fg-subtle">
                  {service.index}
                </span>
                <h2 className="mt-4 font-display text-2xl font-semibold tracking-tight text-ink-fg sm:text-3xl">
                  {service.title}
                </h2>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-fg-muted sm:text-base">
                  {service.summary}
                </p>
              </Reveal>

              <Reveal delay={0.08}>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {service.points.map((point) => (
                    <li
                      key={point}
                      className="shadow-card flex items-start gap-3 rounded-xl bg-surface px-4 py-3.5 text-sm text-ink-fg-muted"
                    >
                      <Check
                        className="mt-0.5 size-4 shrink-0 text-primary-soft"
                        strokeWidth={2}
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      <CtaSection />
    </>
  );
}
