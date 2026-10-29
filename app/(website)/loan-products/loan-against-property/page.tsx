import type { Metadata } from "next";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";
import { ProductPage } from "@/components/home/ProductPage";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Loan Against Property in India",
  description:
    "Explore Loan Against Property options through Aarya Loans for eligible property owners. Loan amount, interest rates, tenure, eligibility and terms are subject to lender assessment and policies.",
  alternates: {
    canonical:
      "https://www.aaryaloans.com/loan-products/loan-against-property",
  },
  openGraph: {
    title: "Loan Against Property in India | Aarya Loans Solution",
    description:
      "Explore Loan Against Property options through Aarya Loans, subject to lender eligibility, property assessment and applicable terms.",
    url: "https://www.aaryaloans.com/loan-products/loan-against-property",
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
            name: "Loan Against Property",
          },
        ]}
      />

      <ProductPage {...products["loan-against-property"]} />
    </>
  );
}