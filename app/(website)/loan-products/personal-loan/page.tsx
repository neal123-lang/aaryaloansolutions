import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";
import { ProductPage } from "@/components/home/ProductPage";
import { products } from "@/lib/products";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Personal Loan in India",
  description:
    "Explore personal loan options for eligible salaried and self-employed customers through Aarya Loans. Eligibility, approval, interest rates and terms are subject to lender policies.",
  alternates: {
    canonical: "https://www.aaryaloans.com/loan-products/personal-loan",
  },
  openGraph: {
    title: "Personal Loan in India | Aarya Loans Solution",
    description:
      "Explore personal loan options for eligible salaried and self-employed customers through Aarya Loans.",
    url: "https://www.aaryaloans.com/loan-products/personal-loan",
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
            name: "Personal Loan",
          },
        ]}
      />

      <ProductPage {...products["personal-loan"]} />
    </>
  );
}