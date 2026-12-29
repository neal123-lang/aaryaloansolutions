
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BriefcaseBusiness,
  CarFront,
  ChevronDown,
  CircleHelp,
  FileCheck2,
  House,
  Landmark,
  LockKeyhole,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const pageUrl = "https://www.aaryaloans.com/faq";

export const metadata: Metadata = {
  title: "Loan FAQs – Eligibility, Documents & Interest Rates",
  description:
    "Find answers to frequently asked questions about personal loans, home loans, business loans, car finance, loan eligibility, documentation, EMIs and the application process in India.",
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: "Frequently Asked Questions | Aarya Loans Solution",
    description:
      "Get clear answers about loan products, eligibility, documentation, interest rates, EMIs and the loan enquiry process with Aarya Loans Solution.",
    url: pageUrl,
    siteName: "Aarya Loans Solution",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Loan FAQs | Aarya Loans Solution",
    description:
      "Explore answers to common questions about loans, eligibility, documentation and financing options in India.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const faqGroups = [
  {
    id: "general",
    number: "01",
    title: "General Questions",
    subtitle: "Understanding Aarya Loans and our services",
    icon: CircleHelp,
    faqs: [
      {
        question: "What is Aarya Loans Solution?",
        answer:
          "Aarya Loans Solution Pvt. Ltd. is a loan facilitation and financial services company that helps individuals and businesses explore financing options through relevant lending institutions. We assist with understanding requirements, documentation and the enquiry process. Loan decisions are made independently by the relevant lender.",
      },
      {
        question: "Does Aarya Loans Solution provide loans directly?",
        answer:
          "Aarya Loans Solution facilitates loan enquiries and helps customers explore financing options. We are not the lending institution. Loan sanction, interest rates, repayment terms, charges and disbursement are determined by the bank or financial institution handling the application.",
      },
      {
        question: "Which loan products can I enquire about?",
        answer:
          "Depending on availability and lender policies, customers can enquire about personal loans, home loans, loans against property, business loans, working capital finance, new and used car loans, education loans and credit card products.",
      },
      {
        question: "Does Aarya Loans assist customers across India?",
        answer:
          "Aarya Loans Solution offers loan enquiry assistance across India. The availability of a particular loan product depends on the applicant's location, profile, lender coverage and applicable lending policies.",
      },
      {
        question: "How do I contact Aarya Loans Solution?",
        answer:
          "You can submit an enquiry through our website's contact form or reach our team by phone or email. Visit our Contact Us page for the available contact details.",
      },
    ],
  },
  {
    id: "eligibility",
    number: "02",
    title: "Loan Eligibility",
    subtitle: "Applicant profiles, income and credit history",
    icon: BadgeCheck,
    faqs: [
      {
        question: "What are the basic requirements to apply for a loan?",
        answer:
          "Requirements vary by loan type and lender. Common considerations include the applicant's age, income, employment or business profile, credit history, existing financial commitments, repayment capacity and supporting documents.",
      },
      {
        question: "Can salaried individuals apply for loans?",
        answer:
          "Yes. Salaried individuals may explore suitable loan products depending on their income, employment stability, credit profile, existing obligations and the relevant lender's eligibility criteria.",
      },
      {
        question: "Can self-employed individuals and business owners apply?",
        answer:
          "Yes. Self-employed professionals and business owners may explore financing options. Lenders may assess business vintage, income, financial statements, bank transactions, tax returns and repayment capacity.",
      },
      {
        question: "Can I apply for a loan with a low CIBIL score?",
        answer:
          "A low credit score can affect loan eligibility, pricing and approval. Some lenders may consider additional factors such as income, repayment history, existing obligations and overall financial profile. Approval is never guaranteed.",
      },
      {
        question: "Does having an existing loan affect my eligibility?",
        answer:
          "Existing loans and credit card obligations can influence your repayment capacity. Lenders may evaluate your current EMIs, outstanding balances, income and other financial commitments before making a decision.",
      },
      {
        question: "How can I check my loan eligibility?",
        answer:
          "You can share your basic financing requirements through our enquiry form. Our team can help you understand the information generally considered during a lender's assessment. Any formal eligibility assessment or credit enquiry is subject to the relevant lender's process.",
      },
    ],
  },
  {
    id: "documents",
    number: "03",
    title: "Documents & Application",
    subtitle: "What to prepare before making an enquiry",
    icon: FileCheck2,
    faqs: [
      {
        question: "What documents are generally required for a loan?",
        answer:
          "Common documents may include PAN, identity proof, address proof, bank statements, salary slips, income tax returns and employment or business records. The exact list depends on the loan product and lender.",
      },
      {
        question: "Are the documents different for salaried and self-employed applicants?",
        answer:
          "Yes. Salaried applicants may be asked for salary slips, bank statements and employment details. Self-employed applicants may need income tax returns, business financial statements, GST records where applicable and business bank statements.",
      },
      {
        question: "Can I submit a loan enquiry online?",
        answer:
          "Yes. You can use the enquiry form on the Aarya Loans Solution website or contact our team directly. The next steps and any document submission requirements will depend on the product and lender process.",
      },
      {
        question: "How long does the loan application process take?",
        answer:
          "Processing time varies according to the lender, loan product, completeness of documentation, verification requirements and applicant profile. The relevant lender can provide an estimated timeline for a specific application.",
      },
    ],
  },
  {
    id: "rates",
    number: "04",
    title: "Interest Rates, EMIs & Charges",
    subtitle: "Understanding the cost of borrowing",
    icon: Landmark,
    faqs: [
      {
        question: "How are loan interest rates determined?",
        answer:
          "Interest rates are determined by the lending institution based on factors such as loan type, applicant credit profile, income, repayment capacity, loan amount, tenure and prevailing lender policies.",
      },
      {
        question: "What is an EMI?",
        answer:
          "EMI stands for Equated Monthly Instalment. It is the periodic repayment amount generally comprising principal and interest, payable according to the lender's repayment schedule.",
      },
      {
        question: "Can I calculate my estimated loan EMI?",
        answer:
          "Yes. You can use the Aarya Loans EMI Calculator to estimate monthly repayments based on the loan amount, annual interest rate and repayment tenure. The calculation is indicative and may not include processing fees, insurance or other charges.",
      },
      {
        question: "Are there processing fees or additional loan charges?",
        answer:
          "Depending on the product and lender, charges may include processing fees, documentation charges, applicable taxes, insurance premiums and other costs. Review the lender's official fee schedule and loan documents before accepting an offer.",
      },
      {
        question: "Can I repay a loan before the end of its tenure?",
        answer:
          "Some loan products allow part-prepayment or foreclosure, subject to the lender's terms, applicable charges and regulatory requirements. Check the specific loan agreement before making an early repayment.",
      },
    ],
  },
  {
    id: "products",
    number: "05",
    title: "Loan Products",
    subtitle: "Questions about different financing options",
    icon: BriefcaseBusiness,
    faqs: [
      {
        question: "What is a personal loan?",
        answer:
          "A personal loan is generally an unsecured borrowing facility that eligible individuals can use for permitted personal financial requirements. Approval, interest rate, loan amount and repayment tenure depend on the lender's assessment.",
      },
      {
        question: "What is a home loan?",
        answer:
          "A home loan is financing offered by a lender for eligible property-related purposes, such as purchasing or constructing a residential property. Property valuation, legal verification and borrower eligibility may form part of the lender's assessment.",
      },
      {
        question: "What is a loan against property?",
        answer:
          "A loan against property is a secured loan where eligible property is offered as collateral. The lender assesses the property, ownership documents, valuation, applicant's financial profile and repayment capacity.",
      },
      {
        question: "Can businesses enquire about working capital finance?",
        answer:
          "Eligible businesses may explore working capital facilities to manage operational cash-flow requirements. Availability and terms depend on business financials, banking history, credit profile and lender policies.",
      },
      {
        question: "Can I enquire about new and used car loans?",
        answer:
          "Yes. You can enquire about financing for new or eligible used vehicles. Lenders may consider the vehicle's age, valuation, condition, ownership records and the applicant's financial profile.",
      },
      {
        question: "Can I enquire about education loans?",
        answer:
          "Education loan options may be available for eligible courses and institutions, subject to lender policies. Factors may include the student's academic profile, course, institution, co-applicant details and repayment arrangements.",
      },
    ],
  },
  {
    id: "safety",
    number: "06",
    title: "Approval, Security & Trust",
    subtitle: "Important information before proceeding",
    icon: ShieldCheck,
    faqs: [
      {
        question: "Does submitting an enquiry guarantee loan approval?",
        answer:
          "No. Submitting an enquiry does not guarantee approval, a specific interest rate, loan amount or disbursement. The final decision is made by the relevant lending institution after its assessment and verification process.",
      },
      {
        question: "Will submitting an enquiry automatically affect my credit score?",
        answer:
          "Not necessarily. The impact depends on whether the process involves a formal credit bureau enquiry. Some preliminary checks may differ from formal credit applications. Ask the relevant lender whether a hard enquiry will be made before authorising one.",
      },
      {
        question: "How can I protect my financial information?",
        answer:
          "Share personal and financial documents only through verified and appropriate channels. Never disclose OTPs, UPI PINs, ATM PINs, card PINs or internet banking passwords to anyone. Verify the identity of anyone requesting sensitive information.",
      },
      {
        question: "Whose responsibility is the final loan approval?",
        answer:
          "The bank or financial institution considering the application is responsible for the final credit assessment, sanction, applicable interest rate, loan terms and disbursement decision.",
      },
    ],
  },
];

const allFaqs = faqGroups.flatMap((group) => group.faqs);

function FaqAccordion({
  question,
  answer,
  index,
}: {
  question: string;
  answer: string;
  index: number;
}) {
  return (
    <details className="group border-b border-[#e8e2d8] last:border-0">
      <summary className="flex cursor-pointer list-none items-center gap-5 py-6 marker:hidden [&::-webkit-details-marker]:hidden">
        <span className="hidden w-8 shrink-0  text-sm text-[#0b57d0] sm:block">
          {String(index + 1).padStart(2, "0")}
        </span>

        <span className="flex-1 text-[15px] font-semibold leading-7 text-[#172943] transition group-hover:text-[#0b57d0] sm:text-base">
          {question}
        </span>

        <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-[#e8e2d8] text-[#f1592c] transition duration-300 group-open:rotate-180 group-open:border-[#0b57d0] group-open:bg-[#0b57d0] group-open:text-white">
          <ChevronDown size={17} />
        </span>
      </summary>

      <div className="pb-7 pl-0 sm:pl-[52px]">
        <p className="max-w-3xl text-sm leading-8 text-[#667085] sm:text-[15px]">
          {answer}
        </p>
      </div>
    </details>
  );
}

export default function FAQPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: "Frequently Asked Questions | Aarya Loans Solution",
        description:
          "Answers to common questions about loans, eligibility, documentation, EMIs and financing options in India.",
        inLanguage: "en-IN",
        isPartOf: {
          "@type": "WebSite",
          name: "Aarya Loans Solution",
          url: "https://www.aaryaloans.com/",
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: allFaqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://www.aaryaloans.com/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "FAQs",
            item: pageUrl,
          },
        ],
      },
    ],
  };

  return (
    <main className="overflow-hidden bg-[#fbfaf7] text-[#172943]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#08182d] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
        >
          <div className="absolute -right-32 -top-40 size-[520px] rounded-full border border-[#c59b68]/15" />
          <div className="absolute -right-16 -top-24 size-[390px] rounded-full border border-[#c59b68]/10" />
          <div className="absolute -bottom-56 -left-32 size-[520px] rounded-full bg-[#0b57d0]/10 blur-[100px]" />
          <div className="absolute right-[15%] top-[20%] size-64 rounded-full bg-blue-500/10 blur-[100px]" />
          <div className="absolute inset-0 opacity-[0.045] [background-image:linear-gradient(rgba(255,255,255,.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.5)_1px,transparent_1px)] [background-size:64px_64px]" />
        </div>

        <div className="container relative mx-auto px-5 pb-24 pt-20 sm:px-8 sm:pb-28 sm:pt-24 lg:pb-32 lg:pt-28">
          <div className="mx-auto max-w-4xl text-center">
            <div className="inline-flex items-center gap-3 rounded-full border border-[#c59b68]/30 bg-white/[0.04] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.23em] text-[#fdba74]">
              <Sparkles size={14} />
              Aarya Loans Solution
            </div>

            <p className="mt-9  text-lg italic tracking-wide text-[#fdba74] sm:text-xl">
              Clarity begins with the right questions
            </p>

            <h1 className="mt-4  text-5xl font-medium leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Frequently Asked
              <span className="mt-2 block text-[#fdba74]">
                Questions.
              </span>
            </h1>

            <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-slate-300 sm:text-base sm:leading-9">
              Explore clear answers to your questions about personal loans,
              home finance, business funding, car loans, eligibility,
              documentation and the loan enquiry process.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Link
                href="#faq-content"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#0b57d0] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#a97542]"
              >
                Explore FAQs
                <ArrowRight size={17} />
              </Link>

              <Link
                href="/contact-us"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/20 px-7 py-3 text-sm font-semibold text-white transition hover:border-[#fdba74] hover:bg-white/[0.06]"
              >
                Contact our team
                <ArrowUpRight size={17} />
              </Link>
            </div>

            <div className="mx-auto mt-16 grid max-w-2xl grid-cols-3 border-t border-white/10 pt-8">
              <div className="px-2">
                <p className=" text-3xl text-[#fdba74]">01</p>
                <p className="mt-2 text-[10px] uppercase tracking-[0.16em] text-slate-400 sm:text-xs">
                  Understand
                </p>
              </div>
              <div className="border-x border-white/10 px-2">
                <p className=" text-3xl text-[#fdba74]">02</p>
                <p className="mt-2 text-[10px] uppercase tracking-[0.16em] text-slate-400 sm:text-xs">
                  Explore
                </p>
              </div>
              <div className="px-2">
                <p className=" text-3xl text-[#fdba74]">03</p>
                <p className="mt-2 text-[10px] uppercase tracking-[0.16em] text-slate-400 sm:text-xs">
                  Enquire
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#0b57d0]/70 to-transparent" />
      </section>

      {/* INTRODUCTION */}
      <section className="border-b border-[#eae5dc] bg-white py-14 sm:py-16">
        <div className="container mx-auto grid gap-8 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#0b57d0]">
              Your questions, answered
            </p>
            <h2 className="mt-4  text-3xl leading-tight text-[#172943] sm:text-4xl">
              Making financial information easier to understand.
            </h2>
          </div>

          <p className="text-sm leading-8 text-[#667085] sm:text-base">
            Choosing a financing option involves understanding more than
            just the loan amount. From eligibility and documentation to
            repayment terms and lender requirements, our FAQ guide brings
            together useful information to help you take a more informed
            next step.
          </p>
        </div>
      </section>

      {/* FAQ CONTENT */}
      <section
        id="faq-content"
        className="scroll-mt-20 py-16 sm:py-24"
      >
        <div className="container mx-auto px-5 sm:px-8">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#0b57d0]">
              The knowledge library
            </p>
            <h2 className="mt-4  text-4xl text-[#172943] sm:text-5xl">
              Find the answers you need.
            </h2>
            <p className="mt-5 text-sm leading-7 text-[#667085] sm:text-base">
              Browse our frequently asked questions, organised by topic
              to help you find relevant information quickly.
            </p>
          </div>

          <div className="mx-auto max-w-5xl space-y-7">
            {faqGroups.map((group) => {
              const Icon = group.icon;

              return (
                <section
                  key={group.id}
                  id={group.id}
                  className="overflow-hidden rounded-[24px] border border-[#e9e2d7] bg-white shadow-[0_12px_45px_-35px_rgba(23,41,67,0.3)]"
                >
                  <div className="flex flex-col gap-4 border-b border-[#eee8df] bg-[#fffefa] px-6 py-7 sm:flex-row sm:items-center sm:px-9">
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[#f4eee5] text-[#f1592c]">
                      <Icon size={23} strokeWidth={1.6} />
                    </div>

                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="text-[10px] font-bold tracking-[0.2em] text-[#0b57d0]">
                          SECTION {group.number}
                        </span>
                        <span className="h-px w-8 bg-[#d9c4a8]" />
                      </div>

                      <h3 className="mt-2  text-2xl text-[#172943] sm:text-3xl">
                        {group.title}
                      </h3>

                      <p className="mt-1 text-xs leading-6 text-[#8a909a] sm:text-sm">
                        {group.subtitle}
                      </p>
                    </div>

                    <span className="w-fit rounded-full border border-[#e9e2d7] px-3 py-1.5 text-xs font-medium text-[#8a909a]">
                      {group.faqs.length} questions
                    </span>
                  </div>

                  <div className="px-6 sm:px-9">
                    {group.faqs.map((faq, index) => (
                      <FaqAccordion
                        key={faq.question}
                        question={faq.question}
                        answer={faq.answer}
                        index={index}
                      />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </section>

      {/* PRODUCT SHORTCUTS */}
      <section className="border-y border-[#eae5dc] bg-white py-16 sm:py-20">
        <div className="container mx-auto px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#0b57d0]">
              Explore financing
            </p>
            <h2 className="mt-4  text-3xl text-[#172943] sm:text-4xl">
              Explore our loan solutions.
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#667085]">
              Discover the different financing categories and understand
              which requirements may apply to your enquiry.
            </p>
          </div>

          <div className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Personal Loan",
                description: "Financing options for eligible individuals.",
                href: "/loan-products/personal-loan",
                icon: Landmark,
              },
              {
                title: "Home Loan",
                description: "Explore residential property financing.",
                href: "/loan-products/home-loan",
                icon: House,
              },
              {
                title: "Business Loan",
                description: "Business finance and working capital options.",
                href: "/loan-products/business-loan",
                icon: BriefcaseBusiness,
              },
              {
                title: "Car Loan",
                description: "Explore new and used vehicle financing.",
                href: "/loan-products/car-loan",
                icon: CarFront,
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group rounded-2xl border border-[#e9e2d7] bg-[#fffefa] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#0b57d0]/60 hover:shadow-xl hover:shadow-[#172943]/[0.05]"
                >
                  <div className="flex size-11 items-center justify-center rounded-xl bg-[#f4eee5] text-[#f1592c] transition group-hover:bg-[#172943] group-hover:text-white">
                    <Icon size={21} strokeWidth={1.7} />
                  </div>

                  <h3 className="mt-5  text-xl text-[#172943]">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[#77808d]">
                    {item.description}
                  </p>

                  <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0b57d0]">
                    Explore
                    <ArrowUpRight size={15} />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* TRUST & SECURITY */}
      <section className="bg-[#f3f0e9] py-16 sm:py-20">
        <div className="container mx-auto px-5 sm:px-8">
          <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#0b57d0]">
                Your financial safety matters
              </p>

              <h2 className="mt-4  text-3xl leading-tight text-[#172943] sm:text-4xl">
                Stay informed. Share information responsibly.
              </h2>

              <p className="mt-5 text-sm leading-8 text-[#667085]">
                Protecting your financial information is important.
                Always verify the identity of anyone requesting your
                documents and use appropriate communication channels.
              </p>
            </div>

            <div className="rounded-3xl border border-[#e4dacb] bg-white p-7 sm:p-9">
              <div className="flex items-center gap-3">
                <div className="flex size-11 items-center justify-center rounded-xl bg-[#f4eee5] text-[#f1592c]">
                  <LockKeyhole size={21} />
                </div>
                <h3 className=" text-2xl text-[#172943]">
                  Important safety reminders
                </h3>
              </div>

              <ul className="mt-7 space-y-4 text-sm leading-7 text-[#667085]">
                {[
                  "Never share OTPs or UPI PINs.",
                  "Never disclose ATM or card PINs.",
                  "Never share internet banking passwords.",
                  "Verify the identity of anyone requesting financial documents.",
                  "Review official lender terms before accepting an offer.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <ShieldCheck
                      size={18}
                      className="mt-1 shrink-0 text-[#f1592c]"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#08182d] px-5 py-20 text-white sm:px-8 sm:py-24">
        <div className="relative mx-auto max-w-4xl overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.04] px-7 py-12 text-center sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-28 size-72 rounded-full border border-[#0b57d0]/20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -left-24 size-72 rounded-full bg-[#0b57d0]/10 blur-[80px]"
          />

          <div className="relative">
            <div className="mx-auto flex size-14 items-center justify-center rounded-2xl border border-[#0b57d0]/30 bg-[#0b57d0]/10 text-[#fdba74]">
              <MessageCircle size={25} />
            </div>

            <p className="mt-7 text-xs font-bold uppercase tracking-[0.22em] text-[#fdba74]">
              Need further assistance?
            </p>

            <h2 className="mt-4  text-3xl leading-tight sm:text-5xl">
              Every financial journey
              <span className="block text-[#fdba74]">
                begins with a conversation.
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-slate-300 sm:text-base">
              Have a question that isn't covered here? Connect with
              Aarya Loans Solution to discuss your financing requirements
              and understand the next steps.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Link
                href="/contact-us"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#0b57d0] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#a97542]"
              >
                Speak with our team
                <ArrowRight size={17} />
              </Link>

              <Link
                href="/eligibility"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/20 px-7 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Explore eligibility
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </div>

        <p className="mx-auto mt-9 max-w-4xl text-center text-xs leading-7 text-slate-400">
          Aarya Loans Solution Pvt. Ltd. facilitates loan enquiries and
          assists customers in exploring available financing options.
          It is not the lending institution. All loan approvals, interest
          rates, charges, terms and disbursements are subject to the
          relevant lender's independent assessment and policies.
        </p>
      </section>
    </main>
  );
}
