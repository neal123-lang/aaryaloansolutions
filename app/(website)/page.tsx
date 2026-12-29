import type { Metadata } from "next";

import { HeroSection } from "@/components/home/HeroSection";
import { LoanProducts } from "@/components/home/LoanProducts";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { HowItWorks } from "@/components/home/HowItWorks";
import { NetworkSection } from "@/components/home/NetworkSection";
import { EligibilitySection } from "@/components/home/EligibilitySection";
import { FAQ } from "@/components/home/FAQ";
import { CTASection } from "@/components/home/CTASection";

export const metadata: Metadata = {
  title: "Personal, Home, Business & Car Loans in India",

  description:
    "Explore personal loans, home loans, business loans, loan against property, car loans and education loans across India with Aarya Loans Solution. Check eligibility and explore lender options.",

  alternates: {
    canonical: "https://aaryaloans.com/",
  },

  openGraph: {
    title: "Aarya Loans Solution | PAN-India Loan & Financial Solutions",
    description:
      "Explore personal, home, business, car and education loan options across India through Aarya Loans Solution. Loan approval, interest rates and terms are subject to lender policies.",
    url: "https://aaryaloans.com/",
    siteName: "Aarya Loans Solution",
    locale: "en_IN",
    type: "website",
    // Add once your homepage OG image is ready:
    // images: [
    //   {
    //     url: "/images/aarya-loans-og.jpg",
    //     width: 1200,
    //     height: 630,
    //     alt: "Aarya Loans Solution - PAN-India Loan Solutions",
    //   },
    // ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Aarya Loans Solution | Loan Solutions Across India",
    description:
      "Explore personal, home, business, car and education loan options with Aarya Loans Solution.",
    // images: ["/images/aarya-loans-og.jpg"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function Home() {
  return (
    <main>
      <HeroSection />

      <LoanProducts />

      <WhyChooseUs />

      <HowItWorks />

      <NetworkSection />

      <EligibilitySection />

      <FAQ />

      <CTASection />
    </main>
  );
}