
import type { Metadata } from "next";
import BusinessLoanMumbai from "@/components/landing/BusinessLoanMumbai";

export const metadata: Metadata = {
  title: "Business Loan in Mumbai – Business Finance & Funding Options | Aarya Loans Solution",

  description:
    "Explore business loans in Mumbai with Aarya Loans Solution. Understand business funding, working capital, MSME finance and expansion loan options. Enquire about available lender options.",

  alternates: {
    canonical: "https://www.aaryaloans.com/business-loan-in-mumbai",
  },

  openGraph: {
    title: "Business Loan in Mumbai | Aarya Loans Solution",
    description:
      "Looking for business finance in Mumbai? Explore business loans, working capital and business expansion funding options through Aarya Loans Solution.",
    url: "https://www.aaryaloans.com/business-loan-in-mumbai",
    siteName: "Aarya Loans Solution",
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Business Loan in Mumbai | Aarya Loans",
    description:
      "Explore business loan, working capital and business expansion finance options in Mumbai.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function BusinessLoanMumbaiPage() {
  return <BusinessLoanMumbai />;
}
