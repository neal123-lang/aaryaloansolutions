
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  FileCheck2,
  IndianRupee,
  ShieldCheck,
  UserCheck,
  ClipboardCheck,
} from "lucide-react";

const documents = [
  {
    title: "PAN Card / Identity Proof",
    description: "Identity verification documents",
  },
  {
    title: "Address Proof",
    description: "Current residential address details",
  },
  {
    title: "Income Proof",
    description: "Evidence of income, where applicable",
  },
  {
    title: "Latest Bank Statements",
    description: "Statements for the period requested by the lender",
  },
  {
    title: "Salary Slips / Form 16 / ITR",
    description: "Based on employment and applicant profile",
  },
  {
    title: "Additional Documents",
    description: "Any further documents required by the lender",
  },
];

export function EligibilitySection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#f7f8fb] py-20 sm:py-24 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -right-32 top-0 h-80 w-80 rounded-full bg-blue-100/50 blur-3xl" />
        <div className="absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-orange-100/40 blur-3xl" />
      </div>

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_20px_70px_rgba(15,35,65,0.07)] lg:grid-cols-[1.02fr_0.98fr]">
          {/* Left: Eligibility overview */}
          <div className="relative isolate overflow-hidden bg-[#081c35] px-6 py-9 text-white sm:px-9 sm:py-11 lg:px-11 lg:py-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10"
            >
              <div className="absolute -right-24 -top-20 h-72 w-72 rounded-full bg-[#0b57d0]/25 blur-3xl" />
              <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[#f1592c]/10 blur-3xl" />
              <div className="absolute inset-0 opacity-[0.04] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:40px_40px]" />
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2.5">
              <UserCheck className="h-4 w-4 text-[#ff956e]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-200 sm:text-xs">
                Basic Eligibility
              </span>
            </div>

            <h2 className="mt-7 max-w-xl text-3xl font-bold leading-[1.16] tracking-[-0.04em] sm:text-4xl lg:text-[2.8rem]">
              Start with the basics.
              <span className="mt-1 block bg-gradient-to-r from-[#ff956e] to-[#f1592c] bg-clip-text text-transparent">
                Understand your options.
              </span>
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">
              Your eligibility depends on several factors, including income,
              employment profile, credit history and the requirements of the
              selected lending institution.
            </p>

            {/* Indicative salary panel */}
            <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.055] p-5 backdrop-blur-sm sm:p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#f1592c]/15 text-[#ff956e]">
                  <IndianRupee className="h-6 w-6" />
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.13em] text-slate-400">
                    Indicative salary reference
                  </p>

                  <p className="mt-1.5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                    ₹15,000
                    <span className="ml-2 text-sm font-medium tracking-normal text-slate-300">
                      / month
                    </span>
                  </p>

                  <p className="mt-2 text-xs leading-5 text-slate-400 sm:text-sm">
                    May be considered for certain products for salaried
                    applicants. This is not a universal lender requirement
                    or a guarantee of eligibility.
                  </p>
                </div>
              </div>
            </div>

            {/* Eligibility factors */}
            <div className="mt-7">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-slate-400">
                What may influence eligibility?
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {[
                  "Income",
                  "Employment",
                  "Credit History",
                  "Location",
                  "Loan Product",
                ].map((factor) => (
                  <span
                    key={factor}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-slate-200"
                  >
                    {factor}
                  </span>
                ))}
              </div>
            </div>

            <Link
              href="/eligibility"
              className="group mt-8 inline-flex min-h-13 w-full items-center justify-center gap-3 rounded-xl bg-[#0b57d0] px-6 py-4 text-sm font-bold text-white shadow-[0_8px_25px_rgba(11,87,208,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1768e8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#081c35] sm:w-auto"
            >
              View Eligibility Details
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Right: Document checklist */}
          <div className="px-6 py-9 sm:px-9 sm:py-11 lg:px-10 lg:py-14">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#0b57d0]">
                  <ClipboardCheck className="h-4 w-4" />
                  Before You Apply
                </div>

                <h3 className="mt-3 text-2xl font-bold tracking-tight text-[#081c35] sm:text-3xl">
                  Documents to prepare
                </h3>

                <p className="mt-3 max-w-md text-sm leading-6 text-slate-500">
                  Keep these commonly requested documents handy. The exact
                  list varies by lender and financial product.
                </p>
              </div>

              <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-[#0b57d0] sm:flex">
                <FileCheck2 className="h-6 w-6" />
              </div>
            </div>

            <div className="mt-7 divide-y divide-slate-100">
              {documents.map((document, index) => (
                <div
                  key={document.title}
                  className="group flex items-start gap-4 py-4 first:pt-0 last:pb-0"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-sm font-bold text-slate-500 transition-colors group-hover:border-blue-100 group-hover:bg-blue-50 group-hover:text-[#0b57d0]">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <div className="min-w-0 flex-1 pt-0.5">
                    <h4 className="text-sm font-bold leading-6 text-[#081c35]">
                      {document.title}
                    </h4>

                    <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-sm">
                      {document.description}
                    </p>
                  </div>

                  <CheckCircle2 className="mt-1 h-[18px] w-[18px] shrink-0 text-[#0b57d0]/60 transition-colors group-hover:text-[#0b57d0]" />
                </div>
              ))}
            </div>

            {/* Reassurance panel */}
            <div className="mt-7 flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50/70 p-4">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#0b57d0]" />

              <p className="text-xs leading-6 text-slate-600 sm:text-sm">
                <span className="font-bold text-[#081c35]">
                  Important:
                </span>{" "}
                Submitting documents or an enquiry does not guarantee
                approval. The lender determines eligibility and final terms
                after its assessment and verification.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
