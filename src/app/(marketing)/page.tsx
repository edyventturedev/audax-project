import { Hero } from "@/components/landing/Hero";
import { BusinessHighlights } from "@/components/landing/BusinessHighlights";
import { PosShowcase } from "@/components/landing/PosShowcase";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { WhyAudax } from "@/components/landing/WhyAudax";
import { FinalCTA } from "@/components/landing/FinalCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <BusinessHighlights />
      <PosShowcase />
      <HowItWorks />
      <WhyAudax />
      <FinalCTA />
    </>
  );
}
