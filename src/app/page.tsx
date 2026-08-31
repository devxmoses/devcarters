import { Hero } from "@/components/sections/hero";
import { ServicesSection } from "@/components/sections/services-section";
import { StatementSection } from "@/components/sections/statement-section";
import { ProcessSection } from "@/components/sections/process-section";
import { WorkSection } from "@/components/sections/work-section";
import { WhySection } from "@/components/sections/why-section";
import { FaqSection } from "@/components/sections/faq-section";
import { GetStartedSection } from "@/components/sections/get-started-section";
import { CtaSection } from "@/components/sections/cta-section";
import { PartnerTeaserSection } from "@/components/sections/partner-teaser-section";

export default function Home() {
  return (
    <>
      <Hero />
      <StatementSection />
      <ServicesSection />
      <WorkSection />
      <ProcessSection />
      <WhySection />
      <FaqSection />
      <GetStartedSection />
      <CtaSection />
      <PartnerTeaserSection />
    </>
  );
}
