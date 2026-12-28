
import type { Metadata } from "next";
import PersonalLoanMumbai from "@/components/landing/PersonalLoanMumbai";

const pageUrl =
  "https://www.aaryaloans.com/personal-loan-in-mumbai";

export const metadata: Metadata = {
  title: "Personal Loan in Mumbai – Eligibility & Loan Options | Aarya Loans Solution",
  description:
    "Looking for a personal loan in Mumbai? Explore available loan options with Aarya Loans Solution. Get assistance with eligibility, documentation and lender requirements.",
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: "Personal Loan in Mumbai | Aarya Loans Solution",
    description:
      "Explore personal loan options in Mumbai and get assistance understanding eligibility, documentation and lender requirements.",
    url: pageUrl,
    siteName: "Aarya Loans Solution",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Personal Loan in Mumbai | Aarya Loans Solution",
    description:
      "Explore personal loan options in Mumbai with assistance from Aarya Loans Solution.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function PersonalLoanMumbaiPage() {
  return <PersonalLoanMumbai />;
}
