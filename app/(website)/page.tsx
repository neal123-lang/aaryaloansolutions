import { HeroSection } from "@/components/home/HeroSection";
import { LoanProducts } from "@/components/home/LoanProducts";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { HowItWorks } from "@/components/home/HowItWorks";
import { NetworkSection } from "@/components/home/NetworkSection";
import { EligibilitySection } from "@/components/home/EligibilitySection";
import { DisclaimerBar } from "@/components/home/DisclaimerBar";
import { FAQ } from "@/components/home/FAQ";
import { CTASection } from "@/components/home/CTASection";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Aarya Loans Solution | PAN-India Loan & Financial Solutions",
  description:
    "Explore personal loans, home loans, business loans, loan against property, car loans, education loans and other financial solutions through Aarya Loans Solution.",
  alternates: {
    canonical: "https://www.aaryaloans.com/",
  },
  openGraph: {
    title: "Aarya Loans Solution | PAN-India Loan & Financial Solutions",
    description:
      "Explore loan and financial product options through Aarya Loans Solution. Eligibility, approval, rates and terms are subject to the respective lender's policies.",
    url: "https://www.aaryaloans.com/",
    siteName: "Aarya Loans Solution",
    type: "website",
  },
};

export default function Home() {
  return (
    <>
      <HeroSection />
      {/* <DisclaimerBar /> */}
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
