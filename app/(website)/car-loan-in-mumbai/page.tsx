
import type { Metadata } from "next";
import CarLoanMumbai from "@/components/landing/CarLoanMumbai";

const pageUrl =
  "https://www.aaryaloans.com/car-loan-in-mumbai";

export const metadata: Metadata = {
  title: "Car Loan in Mumbai – New & Used Car Finance | Aarya Loans",
  description:
    "Explore new and used car loan options in Mumbai with Aarya Loans Solution. Understand eligibility, documents, down payment and EMI requirements before enquiring.",
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: "Car Loan in Mumbai – New & Used Car Finance | Aarya Loans",
    description:
      "Explore new and used car finance options in Mumbai. Learn about eligibility, documentation, down payment and repayment requirements.",
    url: pageUrl,
    siteName: "Aarya Loans Solution",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Car Loan in Mumbai | Aarya Loans Solution",
    description:
      "Explore new and used car finance options in Mumbai with Aarya Loans Solution.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const faqs = [
  {
    question: "How can I enquire about a car loan in Mumbai?",
    answer:
      "You can submit the enquiry form on this page or contact Aarya Loans Solution through WhatsApp. Share your vehicle and financing requirements to begin the enquiry process.",
  },
  {
    question: "Can I explore finance for a new car in Mumbai?",
    answer:
      "New car finance options may be available through participating lenders, subject to vehicle eligibility, applicant profile and lender assessment.",
  },
  {
    question: "Can I get a loan for a used car in Mumbai?",
    answer:
      "Used car financing may be available for eligible applicants and vehicles. Lenders may consider the vehicle's age, valuation, condition, ownership documents and applicant's financial profile.",
  },
  {
    question: "What documents are required for a car loan?",
    answer:
      "Commonly requested documents may include PAN, identity proof, address proof, income documents and bank statements. Vehicle-related documents may also be required, particularly for used car finance.",
  },
  {
    question: "What factors affect car loan eligibility?",
    answer:
      "Lenders may consider age, income, employment or business profile, credit history, existing financial obligations, vehicle details and repayment capacity.",
  },
  {
    question: "Can a self-employed person apply for a car loan?",
    answer:
      "Self-employed applicants may be eligible for car finance, depending on the lender's requirements. Income tax returns, bank statements and business or professional records may be requested.",
  },
  {
    question: "Is a down payment required for a car loan?",
    answer:
      "The down payment depends on the lender's financing policy, vehicle price, applicant profile and loan structure. The applicant may need to contribute a portion of the vehicle's cost.",
  },
  {
    question: "How is the car loan EMI calculated?",
    answer:
      "EMI generally depends on the loan principal, applicable interest rate and repayment tenure. Additional charges may apply. Review the lender's repayment schedule before accepting an offer.",
  },
  {
    question: "Does submitting a car loan enquiry guarantee approval?",
    answer:
      "No. An enquiry does not guarantee loan approval, a particular interest rate or disbursal. The final decision is made by the lender after eligibility checks and verification.",
  },
];

export default function CarLoanMumbaiPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: "Car Loan in Mumbai | Aarya Loans Solution",
        description:
          "Explore new and used car finance options in Mumbai, including eligibility, documentation and application guidance.",
        isPartOf: {
          "@type": "WebSite",
          name: "Aarya Loans Solution",
          url: "https://www.aaryaloans.com/",
        },
        about: {
          "@type": "Thing",
          name: "Car loan and vehicle financing",
        },
        inLanguage: "en-IN",
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <CarLoanMumbai />
    </>
  );
}
