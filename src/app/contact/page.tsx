import type { Metadata } from "next";
import { Clock, Mail, MessageCircle } from "lucide-react";
import { PageHeader } from "@/components/sections/page-header";
import { ContactForm } from "@/components/forms/contact-form";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell DevCarters about your project — web application, e-commerce, or marketing site — and get a response within one business day.",
};

const infoItems = [
  {
    icon: Clock,
    title: "Response time",
    description: "Every inquiry gets a reply within one business day.",
  },
  {
    icon: MessageCircle,
    title: "First call",
    description:
      "A short call to understand scope, then a written proposal with a fixed price and timeline.",
  },
  {
    icon: Mail,
    title: "Prefer email",
    description: siteConfig.email,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Tell us what you're building"
        description="Share a few details about the project and we'll come back with real questions — not a form-letter reply."
      />

      <section className="theme-light bg-ink py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-16 px-6 sm:px-8 lg:grid-cols-[1fr_1.3fr] lg:gap-12">
          <div className="space-y-10">
            {infoItems.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.06}>
                <div className="flex gap-4">
                  <item.icon
                    className="mt-0.5 size-5 shrink-0 text-primary-soft"
                    strokeWidth={1.75}
                  />
                  <div>
                    <h3 className="font-display text-base font-semibold text-ink-fg">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-fg-muted">
                      {item.title === "Prefer email" ? (
                        <a
                          href={`mailto:${siteConfig.email}`}
                          className="text-primary-soft transition-colors hover:text-primary-2"
                        >
                          {item.description}
                        </a>
                      ) : (
                        item.description
                      )}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
