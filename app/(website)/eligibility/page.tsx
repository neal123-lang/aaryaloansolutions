
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  FileText,
  Landmark,
  MapPin,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react";

import { LoanEnquiryForm } from "@/components/forms/LoanEnquiryForm";


export const metadata: Metadata = {
  title: "Loan Eligibility in India – Check Requirements & Documents",

  description:
    "Understand loan eligibility criteria in India. Explore how income, employment, credit history, repayment capacity and documentation may affect personal, home and business loan applications.",

  alternates: {
    canonical: "https://www.aaryaloans.com/eligibility",
  },

  openGraph: {
    title: "Loan Eligibility in India | Aarya Loans Solution",
    description:
      "Understand the factors lenders may consider when assessing loan applications, including income, credit history, employment and documentation.",
    url: "https://www.aaryaloans.com/eligibility",
    siteName: "Aarya Loans Solution",
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Loan Eligibility in India | Aarya Loans",
    description:
      "Explore loan eligibility factors, income requirements and documents that lenders may consider.",
  },

  robots: {
    index: true,
    follow: true,
  },
};


const eligibilityFactors = [
  {
    icon: Wallet,
    title: "Income & repayment capacity",
    description:
      "Your income, regular expenses and existing EMIs may influence the amount and terms a lender considers.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Employment or business profile",
    description:
      "Employment stability, employer profile, business vintage and income records may be reviewed, depending on the product.",
  },
  {
    icon: ShieldCheck,
    title: "Credit history",
    description:
      "Your credit history, repayment behaviour and outstanding obligations may form part of the lender's assessment.",
  },
  {
    icon: MapPin,
    title: "Location & documentation",
    description:
      "Serviceable locations, identity documents and product-specific requirements can differ between lenders.",
  },
];

const documents = [
  {
    icon: FileCheck2,
    title: "Identity proof",
    description: "PAN card and other identity documents, as applicable.",
  },
  {
    icon: MapPin,
    title: "Address proof",
    description: "Valid residential or business address documentation.",
  },
  {
    icon: Wallet,
    title: "Income documents",
    description:
      "Salary slips, bank statements, ITR or other relevant income records.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Employment or business proof",
    description:
      "Employment details or business documents, depending on the loan type.",
  },
  {
    icon: FileText,
    title: "Financial statements",
    description:
      "Recent bank statements and any additional records requested by the lender.",
  },
  {
    icon: ClipboardCheck,
    title: "Additional documents",
    description:
      "Property, vehicle, education or other product-specific documents, where applicable.",
  },
];

export default function Page() {
  return (
    <main className="overflow-hidden bg-white">
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-[#071526] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
        >
          <div className="absolute -right-28 -top-32 h-[430px] w-[430px] rounded-full bg-blue-500/15 blur-[110px]" />
          <div className="absolute -bottom-40 left-[12%] h-[350px] w-[350px] rounded-full bg-orange-500/10 blur-[100px]" />
          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)",
              backgroundSize: "52px 52px",
            }}
          />
        </div>

        <div className="container relative mx-auto px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-sm font-semibold text-blue-100">
                <span className="h-2 w-2 rounded-full bg-[#f1592c]" />
                Loan Eligibility
              </div>

              <h1 className="mt-7 max-w-3xl text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
                A clearer starting point for your{" "}
                <span className="text-[#ff9a68]">financial plans.</span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                Understand the factors lenders may consider before you apply.
                Share your requirements with our team to discuss the relevant
                information, documentation and potential next steps.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="#eligibility-enquiry"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#f1592c] px-6 py-3 font-semibold text-white shadow-lg shadow-orange-950/20 transition hover:-translate-y-0.5 hover:bg-[#dc4820]"
                >
                  Discuss your eligibility
                  <ArrowRight size={18} />
                </a>

                <a
                  href="#documents"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/[0.04] px-6 py-3 font-semibold text-white transition hover:bg-white/10"
                >
                  View document checklist
                  <FileText size={17} />
                </a>
              </div>

              <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-sm text-slate-300">
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-[#ff9a68]" />
                  Understand lender criteria
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-[#ff9a68]" />
                  Prepare relevant documents
                </span>
              </div>
            </div>

            {/* Hero information card */}
            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              <div className="absolute -inset-4 rounded-[2rem] bg-blue-400/10 blur-2xl" />

              <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-white/[0.06] p-6 shadow-2xl backdrop-blur-md sm:p-8">
                <div className="flex items-center justify-between border-b border-white/10 pb-5">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-200">
                      Eligibility overview
                    </p>
                    <h2 className="mt-2 text-2xl font-bold">
                      What may be assessed?
                    </h2>
                  </div>

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#f1592c]/15 text-[#ff9a68]">
                    <Landmark size={24} />
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  {[
                    {
                      icon: Wallet,
                      title: "Income & obligations",
                      text: "Income records and repayment capacity",
                    },
                    {
                      icon: Building2,
                      title: "Applicant profile",
                      text: "Employment, business or other relevant details",
                    },
                    {
                      icon: ShieldCheck,
                      title: "Credit & lender criteria",
                      text: "Credit history and product-specific policies",
                    },
                    {
                      icon: FileCheck2,
                      title: "Supporting documents",
                      text: "Documents needed for the selected product",
                    },
                  ].map((item) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.title}
                        className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#102640] p-4"
                      >
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/[0.07] text-blue-200">
                          <Icon size={21} />
                        </div>

                        <div>
                          <p className="font-semibold text-white">
                            {item.title}
                          </p>
                          <p className="mt-1 text-xs leading-5 text-slate-400">
                            {item.text}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-5 flex items-start gap-3 rounded-xl border border-orange-300/15 bg-orange-300/[0.06] p-4">
                  <Sparkles
                    size={18}
                    className="mt-0.5 shrink-0 text-[#ff9a68]"
                  />
                  <p className="text-xs leading-6 text-slate-300">
                    Eligibility requirements vary by lender and product.
                    Meeting an indicative criterion does not guarantee
                    approval.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="absolute bottom-0 right-0 h-1 w-1/3 bg-gradient-to-l from-[#f1592c] via-blue-500 to-transparent"
        />
      </section>

      {/* Eligibility factors */}
      <section className="bg-[#f7f9fc] py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#e6532a]">
              Know the factors
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#081c35] sm:text-4xl">
              What can affect loan eligibility?
            </h2>

            <p className="mt-4 text-base leading-7 text-slate-600">
              Lenders assess applications using their own policies. These are
              some common factors that may be considered.
            </p>
          </div>

          <div className="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {eligibilityFactors.map((item, index) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-950/[0.05]"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-[#1555b8] transition group-hover:bg-[#1555b8] group-hover:text-white">
                      <Icon size={23} />
                    </div>

                    <span className="text-sm font-bold text-slate-300">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 text-lg font-bold leading-snug text-[#081c35]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Indicative salary and document checklist */}
      <section id="documents" className="scroll-mt-24 bg-white py-16 sm:py-20">
        <div className="container mx-auto px-5 sm:px-8">
          <div className="grid items-start gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-10">
            {/* Salary information */}
            <div>
              <div className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] text-[#e6532a]">
                <Wallet size={17} />
                Salaried applicants
              </div>

              <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#081c35] sm:text-4xl">
                Start with the basics.
              </h2>

              <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                If you are salaried, income is one of several factors that may
                be reviewed. The applicable criteria depend on the lender,
                location, employer profile and selected product.
              </p>

              <div className="relative mt-7 overflow-hidden rounded-3xl bg-[#081c35] p-7 text-white shadow-xl shadow-blue-950/10 sm:p-8">
                <div
                  aria-hidden="true"
                  className="absolute -right-10 -top-12 h-44 w-44 rounded-full border-[25px] border-white/[0.05]"
                />

                <div className="relative">
                  <div className="inline-flex items-center gap-2 rounded-full border border-orange-300/20 bg-orange-300/10 px-3 py-1.5 text-xs font-semibold text-orange-200">
                    <Sparkles size={14} />
                    Indicative reference only
                  </div>

                  <p className="mt-6 text-sm font-semibold leading-6 text-slate-300">
                    Indicative minimum monthly salary
                  </p>

                  <p className="mt-2 text-5xl font-bold tracking-tight text-white sm:text-6xl">
                    ₹15,000
                    <span className="text-2xl text-[#ff9a68]">*</span>
                  </p>

                  <div className="my-6 h-px bg-white/10" />

                  <p className="text-sm leading-7 text-slate-300">
                    This is a general reference for some loan products, not a
                    universal lender requirement. Actual criteria may be
                    different, and income alone does not determine eligibility.
                  </p>

                  <Link
                    href="/contact-us"
                    className="mt-6 inline-flex items-center gap-2 font-semibold text-[#ff9a68] transition hover:gap-3"
                  >
                    Discuss your circumstances
                    <ArrowRight size={17} />
                  </Link>
                </div>
              </div>

              <div className="mt-5 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4">
                <ShieldCheck
                  size={20}
                  className="mt-0.5 shrink-0 text-amber-700"
                />
                <p className="text-xs leading-6 text-amber-900">
                  *The ₹15,000 figure is indicative only. Verify current
                  requirements with the relevant lender before applying.
                </p>
              </div>
            </div>

            {/* Documents */}
            <div className="rounded-3xl border border-slate-200 bg-[#f9fbff] p-6 sm:p-8 lg:p-9">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#eaf1ff] text-[#1555b8]">
                  <ClipboardCheck size={24} />
                </div>

                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#1555b8]">
                    Preparation checklist
                  </p>
                  <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#081c35] sm:text-3xl">
                    Documents you may need
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    The exact list depends on the loan type and lender. You
                    may be asked for some or all of the following.
                  </p>
                </div>
              </div>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {documents.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-blue-200"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#1555b8]">
                        <Icon size={18} />
                      </div>

                      <div>
                        <h3 className="text-sm font-bold text-[#081c35]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs leading-5 text-slate-500">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 rounded-2xl bg-blue-50 p-4">
                <p className="text-xs leading-6 text-slate-600">
                  Keep your documents secure. Submit sensitive financial or
                  identity documents only through a verified, appropriate
                  channel when requested.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enquiry section */}
      <section
        id="eligibility-enquiry"
        className="scroll-mt-24 bg-[#f3f6fb] py-16 sm:py-20 lg:py-24"
      >
        <div className="container mx-auto px-5 sm:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
            <div className="lg:sticky lg:top-28">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-semibold text-[#1555b8]">
                <Sparkles size={16} />
                Take the next step
              </div>

              <h2 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-[#081c35] sm:text-4xl">
                Let&apos;s understand your requirements.
              </h2>

              <p className="mt-5 text-base leading-8 text-slate-600">
                Share your basic details and the type of financing you are
                exploring. Our team can review your enquiry and discuss the
                relevant next steps with you.
              </p>

              <div className="mt-7 space-y-4">
                {[
                  "Tell us about your requirements",
                  "Discuss relevant information and documentation",
                  "Understand the lender-led assessment process",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      size={19}
                      className="mt-0.5 shrink-0 text-[#1555b8]"
                    />
                    <p className="text-sm leading-6 text-slate-700">{item}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-2xl border border-blue-100 bg-white p-5">
                <div className="flex items-start gap-3">
                  <ShieldCheck
                    size={21}
                    className="mt-0.5 shrink-0 text-[#1555b8]"
                  />
                  <div>
                    <p className="font-bold text-[#081c35]">
                      No guaranteed outcomes
                    </p>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      Submitting an enquiry does not guarantee eligibility,
                      loan approval, a specific amount or a particular rate.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-900/[0.06]">
              <div className="relative overflow-hidden bg-gradient-to-r from-[#081c35] to-[#123b70] px-6 py-7 text-white sm:px-9 sm:py-8">
                <div
                  aria-hidden="true"
                  className="absolute -right-8 -top-16 h-48 w-48 rounded-full border-[24px] border-white/[0.05]"
                />

                <div className="relative flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#ff9a68]">
                    <FileCheck2 size={23} />
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-200">
                      Eligibility enquiry
                    </p>
                    <h3 className="mt-2 text-2xl font-bold sm:text-3xl">
                      Share your details
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-300">
                      Complete the form to tell us what type of financing you
                      are looking for.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-5 sm:p-8 lg:p-9">
                <LoanEnquiryForm />
              </div>
            </div>
          </div>

          <p className="mx-auto mt-8 max-w-4xl text-center text-xs leading-6 text-slate-500">
            Aarya Loans Solution facilitates enquiries and discussions
            regarding financing options. The relevant lender determines
            eligibility, documentation requirements, interest rates, loan
            terms and final approval.
          </p>
        </div>
      </section>
    </main>
  );
}
