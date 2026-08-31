import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/page-header";
import { PartnerPitchSection } from "@/components/sections/partner-pitch-section";
import { PartnerHowItWorksSection } from "@/components/sections/partner-how-it-works-section";
import { PartnerEarningsSection } from "@/components/sections/partner-earnings-section";
import { PartnerWhoSection } from "@/components/sections/partner-who-section";
import { PartnerWhySection } from "@/components/sections/partner-why-section";
import { PartnerFaqSection } from "@/components/sections/partner-faq-section";
import { PartnerApplySection } from "@/components/sections/partner-apply-section";

export const metadata: Metadata = {
  title: "Partnership Program",
  description:
    "Refer a business to DevCarters and earn a real commission when the project closes, up to 15% per build plus 5% on every retainer afterward.",
};

export default function PartnersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Partnership Program"
        title="Know a business that needs a website? Get paid for the introduction."
        description="Every week, someone tells you their business needs a site, an app, or a store, and you have nowhere to send them. Send them to us instead, and get paid when it closes."
      />

      <PartnerPitchSection />
      <PartnerHowItWorksSection />
      <PartnerEarningsSection />
      <PartnerWhoSection />
      <PartnerWhySection />
      <PartnerFaqSection />
      <PartnerApplySection />
    </>
  );
}
