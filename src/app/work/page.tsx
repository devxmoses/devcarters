import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/page-header";
import { WorkGrid } from "@/components/sections/work-grid";
import { CtaSection } from "@/components/sections/cta-section";

export const metadata: Metadata = {
  title: "Work",
  description:
    "A set of illustrative concept builds from DevCarters, spanning web applications, e-commerce, product design, and marketing sites.",
};

export default function WorkPage() {
  return (
    <>
      <PageHeader
        eyebrow="Work"
        title="A look at how we build"
        description="These are concept projects, built to show range and process rather than a client roster. Every new engagement gets built with this same care, so start yours and it could be featured here next."
      />

      <section className="theme-light bg-ink py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <WorkGrid />
        </div>
      </section>

      <CtaSection />
    </>
  );
}
