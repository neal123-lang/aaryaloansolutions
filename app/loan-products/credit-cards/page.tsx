import type { Metadata } from "next";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";
import { ProductPage } from "@/components/home/ProductPage";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Credit Cards in India",
  description:
    "Explore credit card options through Aarya Loans. Find suitable credit card options based on eligibility, documentation and the respective issuer's assessment and policies.",
  alternates: {
    canonical: "https://www.aaryaloans.com/loan-products/credit-cards",
  },
  openGraph: {
    title: "Credit Cards in India | Aarya Loans Solution",
    description:
      "Explore credit card options through Aarya Loans, subject to issuer eligibility, assessment and applicable terms.",
    url: "https://www.aaryaloans.com/loan-products/credit-cards",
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
            name: "Credit Cards",
          },
        ]}
      />

      <ProductPage {...products["credit-cards"]} />
    </>
  );
}