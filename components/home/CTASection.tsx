
import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export function CTASection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#f7f8fb] py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative isolate overflow-hidden rounded-3xl bg-[#081c35] shadow-[0_25px_80px_rgba(8,28,53,0.16)]">
          {/* Background effects */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
          >
            <div className="absolute -right-24 -top-40 h-[420px] w-[420px] rounded-full bg-[#0b57d0]/30 blur-[100px]" />

            <div className="absolute -bottom-48 left-[25%] h-[380px] w-[380px] rounded-full bg-[#f1592c]/15 blur-[100px]" />

            <div className="absolute inset-0 opacity-[0.045] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:48px_48px]" />

            <div className="absolute -right-10 top-1/2 hidden h-[380px] w-[380px] -translate-y-1/2 rounded-full border border-white/[0.07] lg:block" />

            <div className="absolute -right-1 top-1/2 hidden h-[290px] w-[290px] -translate-y-1/2 rounded-full border border-white/[0.07] lg:block" />
          </div>

          <div className="relative grid gap-10 px-6 py-10 sm:px-10 sm:py-12 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-12 lg:px-14 lg:py-16">
            {/* CTA content */}
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-300/20 bg-orange-400/[0.08] px-4 py-2.5">
                <Sparkles className="h-4 w-4 text-[#ff956e]" />

                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-100 sm:text-xs">
                  Your Next Step Starts Here
                </span>
              </div>

              <h2 className="mt-6 text-3xl font-bold leading-[1.15] tracking-[-0.04em] text-white sm:text-4xl lg:text-[3.25rem]">
                Every financial goal
                <span className="block bg-gradient-to-r from-[#ff956e] to-[#f1592c] bg-clip-text text-transparent">
                  starts with a conversation.
                </span>
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">
                Share your requirements with Aarya Loans and explore relevant
                financing options with guidance throughout your enquiry and
                application journey.
              </p>

              {/* Reassurance points */}
              <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
                <div className="flex items-center gap-2 text-sm text-slate-200">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#ff956e]" />
                  Personalised assistance
                </div>

                <div className="flex items-center gap-2 text-sm text-slate-200">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#ff956e]" />
                  Multiple product categories
                </div>
              </div>
            </div>

            {/* CTA actions */}
            <div className="relative flex w-full flex-col gap-3 sm:flex-row lg:w-auto lg:min-w-[220px] lg:flex-col">
              <Link
                href="/eligibility"
                className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-xl bg-[#0b57d0] px-6 py-4 text-sm font-bold text-white shadow-[0_10px_30px_rgba(11,87,208,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1768e8] hover:shadow-[0_14px_35px_rgba(11,87,208,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#081c35]"
              >
                Explore Eligibility
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="/emi-calculator"
                className="inline-flex min-h-14 items-center justify-center gap-3 rounded-xl border border-white/15 bg-white/[0.05] px-6 py-4 text-sm font-semibold text-white transition-colors hover:border-white/25 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                <Calculator className="h-[18px] w-[18px] text-[#ff956e]" />
                Calculate Your EMI
              </Link>
            </div>
          </div>

          {/* Bottom disclaimer */}
          <div className="border-t border-white/10 bg-black/[0.08] px-6 py-4 sm:px-10 lg:px-14">
            <p className="text-xs leading-6 text-slate-400">
              Loan approval, eligibility, interest rates, amounts and final
              terms are determined by the respective lender. An enquiry does
              not guarantee approval or disbursement.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
