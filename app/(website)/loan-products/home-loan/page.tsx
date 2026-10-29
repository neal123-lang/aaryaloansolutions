import type { Metadata } from "next";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";
import { ProductPage } from "@/components/home/ProductPage";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Home Loan in India",
  description:
    "Explore home loan options through Aarya Loans for eligible customers. Loan eligibility, amount, interest rates, tenure and other terms are subject to lender assessment and policies.",
  alternates: {
    canonical: "https://www.aaryaloans.com/loan-products/home-loan",
  },
  openGraph: {
    title: "Home Loan in India | Aarya Loans Solution",
    description:
      "Explore home loan options through Aarya Loans, subject to lender eligibility, assessment and applicable terms.",
    url: "https://www.aaryaloans.com/loan-products/home-loan",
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
            name: "Home Loan",
          },
        ]}
      />

      <ProductPage {...products["home-loan"]} />
    </>
  );
}