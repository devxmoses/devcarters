import { ContactForm } from "@/components/forms/contact-form";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

export function GetStartedSection() {
  return (
    <section className="theme-light border-b border-border bg-ink py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <SectionHeading
          eyebrow="Get started"
          title="Tell us about your project"
          description="A few details now saves back-and-forth later. We reply within one business day with real questions, not a form letter."
          align="center"
          className="mx-auto"
        />
        <Reveal delay={0.1} className="mx-auto mt-12 max-w-2xl">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
