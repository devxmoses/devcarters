import { PartnerForm } from "@/components/forms/partner-form";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

export function PartnerApplySection() {
  return (
    <section id="apply" className="theme-light scroll-mt-24 bg-ink py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <SectionHeading
          eyebrow="Get started"
          title="Ready to start earning from who you know?"
          description="Tell us a bit about yourself and how you plan to refer people, then send it straight to us. We reply within one business day."
          align="center"
          className="mx-auto"
        />
        <Reveal delay={0.1} className="mx-auto mt-12 max-w-2xl">
          <PartnerForm />
        </Reveal>
      </div>
    </section>
  );
}
