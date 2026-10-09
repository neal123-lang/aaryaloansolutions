
import Link from "next/link";
import {
  ClipboardList,
  SearchCheck,
  GitCompareArrows,
  FileCheck2,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Tell Us Your Requirement",
    description:
      "Select the financial product you're interested in and share a few basic details about your requirements.",
    Icon: ClipboardList,
    label: "GET STARTED",
  },
  {
    number: "02",
    title: "Initial Profile Review",
    description:
      "We understand your broad financial needs and review relevant profile information for the next steps.",
    Icon: SearchCheck,
    label: "UNDERSTAND",
  },
  {
    number: "03",
    title: "Explore Available Options",
    description:
      "Discuss potentially relevant financing options based on your profile, product requirements and lending arrangements.",
    Icon: GitCompareArrows,
    label: "EXPLORE",
  },
  {
    number: "04",
    title: "Application Assistance",
    description:
      "Get guidance on documentation and the application process as you proceed with the relevant lending institution.",
    Icon: FileCheck2,
    label: "MOVE FORWARD",
  },
];

export function HowItWorks() {
  return (
    <section className="relative isolate overflow-hidden bg-[#f7f8fb] py-20 sm:py-24 lg:py-28">
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -right-40 -top-32 h-96 w-96 rounded-full bg-blue-100/50 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-orange-100/40 blur-3xl" />

        <div className="absolute inset-0 opacity-[0.025] [background-image:radial-gradient(#0b2342_0.7px,transparent_0.7px)] [background-size:18px_18px]" />
      </div>

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2.5 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#f1592c]" />

            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#0b57d0] sm:text-xs">
              How It Works
            </span>
          </div>

          <h2 className="mt-6 text-3xl font-bold leading-tight tracking-[-0.04em] text-[#081c35] sm:text-4xl lg:text-[3.25rem]">
            Four steps to{" "}
            <span className="text-[#0b57d0]">get started.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            From your first enquiry to application support, understand what
            to expect at every stage of your loan journey with Aarya Loans.
          </p>
        </div>

        {/* Process timeline */}
        <div className="relative mt-14 lg:mt-20">
          {/* Desktop connecting line */}
          <div
            aria-hidden="true"
            className="absolute left-[12.5%] right-[12.5%] top-[34px] hidden h-px bg-gradient-to-r from-[#0b57d0]/20 via-[#0b57d0]/40 to-[#f1592c]/40 lg:block"
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {steps.map(({ number, title, description, Icon, label }, index) => (
              <div
                key={number}
                className="group relative flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_4px_20px_rgba(15,35,65,0.025)] transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-200 hover:shadow-[0_18px_45px_rgba(15,35,65,0.08)] sm:p-7"
              >
                {/* Number and icon */}
                <div className="relative flex items-center justify-between">
                  <div className="relative z-10 flex h-[68px] w-[68px] items-center justify-center rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white text-[#0b57d0] shadow-sm transition-all duration-300 group-hover:border-[#0b57d0]/20 group-hover:bg-[#0b57d0]">
                    <Icon className="h-7 w-7" strokeWidth={1.7} />
                  </div>

                  <span className="text-4xl font-light tracking-tight text-slate-200 transition-colors duration-300 group-hover:text-blue-100">
                    {number}
                  </span>
                </div>

                {/* Step label */}
                <div className="mt-7 flex items-center gap-2">
                  <span className="h-px w-5 bg-[#f1592c]" />

                  <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-slate-400 sm:text-[10px]">
                    {label}
                  </span>
                </div>

                {/* Content */}
                <h3 className="mt-3 text-lg font-bold leading-snug tracking-tight text-[#081c35] transition-colors group-hover:text-[#0b57d0] sm:text-xl">
                  {title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-7 text-slate-500">
                  {description}
                </p>

                {/* Progress footer */}
                <div className="mt-7 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="text-xs font-semibold text-slate-400">
                    Step {index + 1} of 4
                  </span>

                  {index < steps.length - 1 ? (
                    <ChevronRight className="h-4 w-4 text-slate-300 transition-all group-hover:translate-x-1 group-hover:text-[#0b57d0]" />
                  ) : (
                    <CheckCircle2 className="h-4 w-4 text-[#f1592c]" />
                  )}
                </div>

                {/* Bottom hover accent */}
                <div className="absolute bottom-0 left-6 right-6 h-[2px] scale-x-0 rounded-full bg-gradient-to-r from-[#0b57d0] to-[#f1592c] transition-transform duration-300 group-hover:scale-x-100 sm:left-7 sm:right-7" />
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 flex flex-col items-center justify-between gap-5 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:flex-row sm:px-8 sm:py-7 lg:mt-12">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-[#f1592c]">
              <CheckCircle2 className="h-5 w-5" />
            </div>

            <div>
              <h3 className="text-base font-bold text-[#081c35] sm:text-lg">
                Ready to take the first step?
              </h3>

              <p className="mt-1 text-sm leading-6 text-slate-500">
                Share your requirements and explore your available options.
              </p>
            </div>
          </div>

          <Link
            href="/contact-us"
            className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#0b57d0] px-6 py-3.5 text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1768e8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:ring-offset-2 sm:w-auto"
          >
            Start Your Enquiry
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Compliance note */}
        <p className="mx-auto mt-6 max-w-4xl text-center text-xs leading-6 text-slate-500">
          Each application is subject to the relevant lender's eligibility
          criteria, documentation, verification and final approval.
          Submitting an enquiry does not guarantee loan approval or
          disbursement.
        </p>
      </div>
    </section>
  );
}
