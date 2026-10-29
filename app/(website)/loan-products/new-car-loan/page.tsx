import type { Metadata } from "next";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";
import { ProductPage } from "@/components/home/ProductPage";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "New Car Loan in India",
  description:
    "Explore new car loan options through Aarya Loans for eligible customers. Loan amount, interest rates, tenure, eligibility and other terms are subject to lender assessment and policies.",
  alternates: {
    canonical: "https://www.aaryaloans.com/loan-products/new-car-loan",
  },
  openGraph: {
    title: "New Car Loan in India | Aarya Loans Solution",
    description:
      "Explore new car loan options through Aarya Loans, subject to lender eligibility, vehicle requirements and applicable terms.",
    url: "https://www.aaryaloans.com/loan-products/new-car-loan",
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
            name: "New Car Loan",
          },
        ]}
      />

      <ProductPage {...products["new-car-loan"]} />
    </>
  );
}