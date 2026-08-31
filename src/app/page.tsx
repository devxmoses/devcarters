import { Hero } from "@/components/sections/hero";
import { ServicesSection } from "@/components/sections/services-section";
import { ProcessSection } from "@/components/sections/process-section";
import { WorkSection } from "@/components/sections/work-section";
import { WhySection } from "@/components/sections/why-section";
import { FaqSection } from "@/components/sections/faq-section";
import { CtaSection } from "@/components/sections/cta-section";

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesSection />
      <WorkSection />
      <WhySection />
      <ProcessSection />
      <FaqSection />
      <CtaSection />
    </>
  );
}
