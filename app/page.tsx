import { HeroSection } from "@/components/home/HeroSection";
import { LoanProducts } from "@/components/home/LoanProducts";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { HowItWorks } from "@/components/home/HowItWorks";
import { NetworkSection } from "@/components/home/NetworkSection";
import { EligibilitySection } from "@/components/home/EligibilitySection";
import { DisclaimerBar } from "@/components/home/DisclaimerBar";
import { FAQ } from "@/components/home/FAQ";
import { CTASection } from "@/components/home/CTASection";
export default function Home() {
  return (
    <>
      <HeroSection />
      <DisclaimerBar />
      <LoanProducts />
      <WhyChooseUs />
      <HowItWorks />
      <NetworkSection />
      <EligibilitySection />
      <FAQ />
      <CTASection />
    </>
  );
}
