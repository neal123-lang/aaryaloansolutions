
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  CircleHelp,
  ShieldCheck,
  MessageCircle,
} from "lucide-react";

const faqs = [
  {
    question: "Does Aarya Loans Solution guarantee loan approval?",
    answer:
      "No. Loan approval, sanctioned amount, interest rate, tenure and applicable charges are determined by the respective lender after reviewing your profile, documentation and eligibility.",
    number: "01",
  },
  {
    question: "Can salaried and self-employed customers enquire?",
    answer:
      "Yes. Both salaried and self-employed individuals can enquire about applicable financial products. Available options and eligibility criteria vary by product, customer profile and lender policy.",
    number: "02",
  },
  {
    question: "Can I explore more than one financial product?",
    answer:
      "Yes. You can discuss your requirements across relevant financial product categories. The options that may be available depend on your profile, requirements and applicable lending arrangements.",
    number: "03",
  },
  {
    question: "Are higher-ticket loan amounts guaranteed?",
    answer:
      "No. Any indicative maximum funding amount is subject to income assessment, credit profile, property valuation where applicable, documentation and the lender's final sanction.",
    number: "04",
  },
];

export function FAQ() {
  return (
    <section className="relative isolate overflow-hidden bg-[#f7f8fb] py-20 sm:py-24 lg:py-28">
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-blue-100/50 blur-3xl" />
        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-orange-100/35 blur-3xl" />
      </div>

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
          {/* Left: Heading and support panel */}
          <div className="lg:sticky lg:top-24">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2.5 shadow-sm">
              <CircleHelp className="h-4 w-4 text-[#f1592c]" />

              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#0b57d0] sm:text-xs">
                Frequently Asked Questions
              </span>
            </div>

            <h2 className="mt-6 text-3xl font-bold leading-[1.16] tracking-[-0.04em] text-[#081c35] sm:text-4xl lg:text-[3.2rem]">
              Clear answers.
              <span className="mt-1 block text-[#0b57d0]">
                Confident decisions.
              </span>
            </h2>

            <p className="mt-5 max-w-lg text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              Understand how the loan enquiry process works, what may affect
              eligibility and what to know before exploring financing options
              with Aarya Loans.
            </p>

            {/* Trust panel */}
            <div className="mt-8 overflow-hidden rounded-2xl bg-[#081c35] p-6 text-white shadow-[0_16px_45px_rgba(8,28,53,0.12)] sm:p-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.07]">
                <ShieldCheck className="h-6 w-6 text-[#ff956e]" />
              </div>

              <h3 className="mt-5 text-lg font-bold">
                Transparency comes first.
              </h3>

              <p className="mt-2 text-sm leading-7 text-slate-300">
                We help you explore relevant financial options while keeping
                lender-specific eligibility, approval and terms clear.
              </p>

              <div className="mt-5 border-t border-white/10 pt-4">
                <p className="text-xs leading-6 text-slate-400">
                  An enquiry is a starting point, not a guarantee of loan
                  approval or disbursement.
                </p>
              </div>
            </div>

            {/* Contact CTA */}
            <div className="mt-6">
              <p className="text-sm text-slate-500">
                Have another question?
              </p>

              <Link
                href="/contact-us"
                className="group mt-3 inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#0b57d0] px-5 py-3.5 text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1768e8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:ring-offset-2"
              >
                Contact Our Team
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Right: FAQ accordion */}
          <div className="space-y-4">
            {faqs.map(({ question, answer, number }, index) => (
              <details
                key={question}
                open={index === 0}
                className="faq-item group overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_3px_16px_rgba(15,35,65,0.025)] transition-all duration-300 open:border-blue-200 open:shadow-[0_12px_35px_rgba(15,35,65,0.055)]"
              >
                <summary className="flex cursor-pointer list-none items-center gap-4 p-5 marker:hidden sm:p-6 [&::-webkit-details-marker]:hidden">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-xs font-bold text-slate-400 transition-colors group-open:bg-blue-50 group-open:text-[#0b57d0]">
                    {number}
                  </span>

                  <span className="flex-1 pr-1 text-sm font-bold leading-6 text-[#081c35] sm:text-base">
                    {question}
                  </span>

                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-all duration-300 group-open:rotate-180 group-open:border-[#0b57d0]/20 group-open:bg-[#0b57d0] group-open:text-white">
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </summary>

                <div className="px-5 pb-6 sm:px-6 sm:pb-7">
                  <div className="ml-14 border-l-2 border-blue-100 pl-4 sm:pl-5">
                    <p className="text-sm leading-7 text-slate-600">
                      {answer}
                    </p>
                  </div>
                </div>
              </details>
            ))}

            {/* Additional assistance card */}
            <div className="flex items-start gap-4 rounded-2xl border border-dashed border-slate-300 bg-white/70 p-5 sm:p-6">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-[#f1592c]">
                <MessageCircle className="h-5 w-5" />
              </div>

              <div className="flex-1">
                <h3 className="text-sm font-bold text-[#081c35] sm:text-base">
                  Need help understanding your options?
                </h3>

                <p className="mt-1 text-sm leading-6 text-slate-500">
                  Tell us what you are looking for, and our team can guide you
                  through the enquiry process.
                </p>

                <Link
                  href="/contact-us"
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-[#0b57d0] hover:text-[#f1592c]"
                >
                  Get in touch
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom disclaimer */}
        <p className="mx-auto mt-12 max-w-4xl text-center text-xs leading-6 text-slate-500">
          Information is provided for general guidance. Product availability,
          eligibility and final terms depend on the relevant financial
          institution and its assessment.
        </p>
      </div>
    </section>
  );
}
