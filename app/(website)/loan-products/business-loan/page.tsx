import type { Metadata } from "next";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";
import { ProductPage } from "@/components/home/ProductPage";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Business Loan in India",
  description:
    "Explore business loan options for eligible businesses and business owners through Aarya Loans. Eligibility, loan amount, interest rates and terms are subject to lender assessment and policies.",
  alternates: {
    canonical: "https://www.aaryaloans.com/loan-products/business-loan",
  },
  openGraph: {
    title: "Business Loan in India | Aarya Loans Solution",
    description:
      "Explore business loan options for eligible businesses and business owners through Aarya Loans.",
    url: "https://www.aaryaloans.com/loan-products/business-loan",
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
            name: "Business Loan",
          },
        ]}
      />

      <ProductPage {...products["business-loan"]} />
    </>
  );
}