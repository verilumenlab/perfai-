import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import { WhyPerfAI } from "@/components/sections/WhyPerfAI";
import { OurTeamSection } from "@/components/sections/OurTeamSection";
import { PartnerBenefitsSection } from "@/components/sections/PartnerBenefitsSection";
import { PartnerTiersSection } from "@/components/sections/PartnerTiersSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { DeckSection } from "@/components/sections/DeckSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "PerfAI | AI-Powered Intelligent Building Management for Campuses",
  description:
    "AI-Powered Intelligent Building Management for Campuses. Smarter Campuses. Intelligent Buildings. Sustainable Future.",
  alternates: { canonical: "https://perfai.in/" },
  openGraph: {
    title: "PerfAI | AI-Powered Intelligent Building Management for Campuses",
    description:
      "AI-Powered Intelligent Building Management for Campuses. Smarter Campuses. Intelligent Buildings. Sustainable Future.",
    url: "https://perfai.in/",
    type: "website",
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <WhyPerfAI />
      <OurTeamSection />
      <PartnerBenefitsSection />
      <PartnerTiersSection />
      <HowItWorksSection />
      <DeckSection />
      <FAQSection />
      <CTASection />
    </>
  );
}
