import type { Metadata } from "next";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";
import { ProductPage } from "@/components/home/ProductPage";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Used Car Loan in India",
  description:
    "Explore used car loan options through Aarya Loans for eligible customers. Loan amount, interest rates, tenure, eligibility and other terms are subject to lender assessment and policies.",
  alternates: {
    canonical: "https://www.aaryaloans.com/loan-products/used-car-loan",
  },
  openGraph: {
    title: "Used Car Loan in India | Aarya Loans Solution",
    description:
      "Explore used car loan options through Aarya Loans, subject to lender eligibility, vehicle assessment and applicable terms.",
    url: "https://www.aaryaloans.com/loan-products/used-car-loan",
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
            name: "Used Car Loan",
          },
        ]}
      />

      <ProductPage {...products["used-car-loan"]} />
    </>
  );
}