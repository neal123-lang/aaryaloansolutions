import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "EMI Calculator – Calculate Loan EMI Online | Aarya Loans",
  description:
    "Calculate your loan EMI online with Aarya Loans Solution's free EMI calculator. Estimate monthly repayments, total interest and total loan cost for different loan amounts, interest rates and tenures.",
  alternates: {
    canonical: "https://aaryaloans.com/emi-calculator",
  },
  openGraph: {
    title: "Free Loan EMI Calculator | Aarya Loans Solution",
    description:
      "Calculate estimated monthly loan repayments, total interest and repayment amounts using our free online EMI calculator.",
    url: "https://aaryaloans.com/emi-calculator",
    siteName: "Aarya Loans Solution",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Loan EMI Calculator | Aarya Loans",
    description:
      "Estimate your loan EMI, interest payable and total repayment with our free online calculator.",
  },
  robots: { index: true, follow: true },
};

export default function EmiCalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
