import type { Metadata } from "next";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";
import { ProductPage } from "@/components/home/ProductPage";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Working Capital Finance in India",
  description:
    "Explore working capital finance options through Aarya Loans for eligible businesses. Financing, eligibility, interest rates, tenure and terms are subject to lender assessment and policies.",
  alternates: {
    canonical:
      "https://www.aaryaloans.com/loan-products/working-capital-finance",
  },
  openGraph: {
    title: "Working Capital Finance in India | Aarya Loans Solution",
    description:
      "Explore working capital finance options through Aarya Loans, subject to lender eligibility, business assessment and applicable terms.",
    url: "https://www.aaryaloans.com/loan-products/working-capital-finance",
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
            name: "Working Capital Finance",
          },
        ]}
      />

      <ProductPage {...products["working-capital-finance"]} />
    </>
  );
}