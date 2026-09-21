import type { Metadata } from "next";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";
import { ProductPage } from "@/components/home/ProductPage";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Education Loan in India",
  description:
    "Explore education loan options through Aarya Loans for eligible students and applicants. Eligibility, loan amount, interest rates, documentation and terms are subject to lender policies.",
  alternates: {
    canonical: "https://www.aaryaloans.com/loan-products/education-loan",
  },
  openGraph: {
    title: "Education Loan in India | Aarya Loans Solution",
    description:
      "Explore education loan options through Aarya Loans, subject to lender eligibility, assessment and applicable terms.",
    url: "https://www.aaryaloans.com/loan-products/education-loan",
    siteName: "Aarya Loans Solution",
    type: "website",
  },
};

export default function Page() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          {
            name: "Home",
            url: "https://www.aaryaloans.com/",
          },
          {
            name: "Education Loan",
          },
        ]}
      />

      <ProductPage {...products["education-loan"]} />
    </>
  );
}