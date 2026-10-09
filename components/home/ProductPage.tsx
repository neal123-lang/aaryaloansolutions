
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  FileCheck2,
  Landmark,
  Wallet,
  ClipboardCheck,
  Handshake,
  CircleHelp,
  Sparkles,
  Clock3,
  BadgeIndianRupee,
} from "lucide-react";

import { LoanEnquiryForm } from "@/components/forms/LoanEnquiryForm";

type Props = {
  title: string;
  description: string;
  points: readonly string[];
  funding: string;
  seoIntro: string;
};

const steps = [
  {
    number: "01",
    title: "Share your requirement",
    description:
      "Tell us about your financing objective and the product you are exploring.",
    icon: ClipboardCheck,
  },
  {
    number: "02",
    title: "Understand your options",
    description:
      "Review relevant eligibility factors and potential financing categories.",
    icon: CircleHelp,
  },
  {
    number: "03",
    title: "Prepare documentation",
    description:
      "Understand the documents that may be required for your application.",
    icon: FileCheck2,
  },
  {
    number: "04",
    title: "Proceed with the lender",
    description:
      "Applications move forward according to the applicable lender's process.",
    icon: Handshake,
  },
];

export function ProductPage({
  title,
  description,
  points,
  funding,
  seoIntro,
}: Props) {
  return (
    <main className="overflow-hidden bg-white text-[#081c35]">
      {/* Premium product hero */}
      <section className="relative isolate overflow-hidden bg-[#071526] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_8%_12%,rgba(11,87,208,0.27),transparent_42%),radial-gradient(ellipse_at_92%_88%,rgba(241,89,44,0.13),transparent_36%)]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.045] [background-image:linear-gradient(rgba(255,255,255,0.4)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.4)_1px,transparent_1px)] [background-size:64px_64px]"
        />

        <div className="container mx-auto px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
            {/* Left content */}
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-200 sm:text-xs">
                <span className="h-2 w-2 rounded-full bg-[#ff956e]" />
                Aarya Loan Products
              </div>

              <h1 className="mt-7 text-4xl font-extrabold leading-[1.12] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
                {title}
                <span className="mt-2 block text-2xl font-semibold leading-snug tracking-tight text-slate-300 sm:text-3xl lg:text-4xl">
                  Financing options, explained clearly.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
                {description}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  href="/eligibility"
                  className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-xl bg-[#0b57d0] px-6 py-4 text-sm font-bold text-white shadow-[0_12px_30px_rgba(11,87,208,0.25)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#1768e8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
                >
                  Explore Eligibility
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/emi-calculator"
                  className="inline-flex min-h-14 items-center justify-center gap-2.5 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-4 text-sm font-semibold text-white transition hover:border-white/25 hover:bg-white/[0.09]"
                >
                  <BadgeIndianRupee className="h-5 w-5 text-[#ff956e]" />
                  Calculate Your EMI
                </Link>
              </div>

              <div className="mt-9 grid gap-4 border-t border-white/10 pt-7 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-400/10 text-blue-300">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">
                      Informed decisions
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-400">
                      Understand requirements and next steps.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-400/10 text-[#ff956e]">
                    <Landmark className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">
                      Lender-led decisions
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-400">
                      Terms depend on lender assessment.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Funding overview */}
            <div className="relative mx-auto w-full max-w-lg lg:ml-auto">
              <div className="absolute inset-8 rounded-full bg-blue-600/20 blur-[80px]" />

              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/[0.11] to-white/[0.035] p-6 shadow-[0_30px_90px_rgba(0,0,0,0.25)] backdrop-blur-xl sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
                      Financing overview
                    </p>
                    <h2 className="mt-3 text-2xl font-extrabold leading-tight sm:text-3xl">
                      Explore your possibilities.
                    </h2>
                  </div>

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-orange-300/15 bg-orange-400/10 text-[#ff956e]">
                    <Wallet className="h-6 w-6" />
                  </div>
                </div>

                <div className="mt-8 rounded-2xl border border-white/10 bg-[#071526]/65 p-5 sm:p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
                    Indicative funding information
                  </p>

                  <p className="mt-4 break-words text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                    {funding}
                  </p>

                  <div className="mt-5 flex items-start gap-3 border-t border-white/10 pt-5">
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" />
                    <p className="text-xs leading-6 text-slate-300">
                      This information is indicative only. Available
                      amounts and final terms depend on the product,
                      applicant profile and lender assessment.
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#ff956e]" />
                    <p className="text-sm text-slate-200">
                      Understand product-specific requirements
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#ff956e]" />
                    <p className="text-sm text-slate-200">
                      Explore relevant financing options
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#ff956e]" />
                    <p className="text-sm text-slate-200">
                      Understand the application journey
                    </p>
                  </div>
                </div>

                <Link
                  href="/contact-us"
                  className="group mt-8 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-5 py-3 text-sm font-bold text-white transition hover:bg-white/[0.1]"
                >
                  Discuss Your Requirement
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      </section>

      {/* Product overview and benefits */}
      <section className="relative bg-white py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0b57d0]">
                Product overview
              </p>

              <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-[-0.035em] text-[#081c35] sm:text-4xl">
                Understand the product before you apply.
              </h2>

              <p className="mt-5 text-sm leading-8 text-slate-600 sm:text-base">
                {seoIntro}
              </p>

              <div className="mt-8 flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50/70 p-5">
                <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[#0b57d0]" />
                <div>
                  <h3 className="text-sm font-extrabold text-[#081c35]">
                    Start with the right information
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Review the relevant criteria, documentation and
                    repayment responsibilities before deciding how to proceed.
                  </p>
                </div>
              </div>
            </div>

            {/* Benefit cards */}
            <div>
              <div className="mb-5">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
                  Key considerations
                </p>
                <h3 className="mt-2 text-xl font-extrabold text-[#081c35]">
                  What to understand
                </h3>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {points.map((point, index) => (
                  <article
                    key={point}
                    className="group rounded-2xl border border-slate-200 bg-white p-5 transition duration-300 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-[0_14px_35px_rgba(8,28,53,0.06)]"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#0b57d0] transition group-hover:bg-[#0b57d0] group-hover:text-white">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>

                    <p className="mt-4 text-sm font-bold leading-6 text-slate-700">
                      {point}
                    </p>

                    <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.15em] text-slate-400">
                      Consideration {String(index + 1).padStart(2, "0")}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Application journey */}
      <section className="relative overflow-hidden bg-[#f5f7fb] py-16 sm:py-20 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-blue-100/60 blur-[100px]"
        />

        <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0b57d0]">
              The process
            </p>

            <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.035em] text-[#081c35] sm:text-4xl">
              A clearer path from enquiry to application.
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base">
              The precise process, documents and timelines vary by product
              and financial institution.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <article
                  key={step.number}
                  className="rounded-3xl border border-slate-200/80 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#071526] text-white">
                      <Icon className="h-5 w-5" />
                    </div>

                    <span className="text-sm font-extrabold text-slate-300">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-6 text-lg font-extrabold text-[#081c35]">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {step.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Enquiry section */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div className="lg:sticky lg:top-28">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0b57d0]">
                Take the next step
              </p>

              <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-[-0.035em] text-[#081c35] sm:text-4xl">
                Let&apos;s discuss your financing requirements.
              </h2>

              <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base">
                Share your details and the type of financing you are
                exploring. Our team can review your enquiry and guide you
                on the next steps.
              </p>

              <div className="mt-8 space-y-5">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#0b57d0]">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-[#081c35]">
                      Clear expectations
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-slate-500">
                      Final eligibility and terms depend on the lender.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-[#f1592c]">
                    <Clock3 className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-[#081c35]">
                      A guided process
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-slate-500">
                      Understand the information and documents that may be needed.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] border border-slate-200 bg-[#f8fafc] p-3 shadow-[0_18px_55px_rgba(8,28,53,0.07)] sm:p-5 lg:p-7">
              <LoanEnquiryForm compact />
            </div>
          </div>
        </div>
      </section>

      {/* Compliance notice */}
      <section className="border-y border-amber-200 bg-amber-50">
        <div className="container mx-auto flex items-start gap-3 px-4 py-6 sm:px-6 lg:px-8">
          <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-amber-800" />

          <p className="text-xs leading-6 text-amber-950 sm:text-sm">
            <strong>Important information:</strong> Funding figures are
            indicative only and do not constitute an offer or guarantee.
            Loan approval, eligibility, amount, interest rate, tenure,
            charges and disbursement are subject to the respective lender&apos;s
            policies, credit assessment, verification, documentation and
            final sanction.
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative isolate overflow-hidden bg-[#071526] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_50%,rgba(11,87,208,0.24),transparent_40%)]"
        />

        <div className="container mx-auto px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="flex flex-col justify-between gap-7 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#ff956e]">
                Aarya Loans Solution
              </p>

              <h2 className="mt-3 text-2xl font-extrabold leading-tight sm:text-3xl">
                Ready to explore your options?
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-300">
                Start a conversation about your financial requirements
                and understand the possible next steps.
              </p>
            </div>

            <Link
              href="/contact-us"
              className="group inline-flex min-h-14 shrink-0 items-center justify-center gap-3 rounded-xl bg-[#0b57d0] px-6 py-4 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#1768e8]"
            >
              Contact Our Team
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
