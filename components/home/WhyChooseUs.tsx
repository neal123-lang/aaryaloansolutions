
import {
  CheckCircle2,
  Landmark,
  MapPinned,
  Layers3,
  UsersRound,
  BriefcaseBusiness,
  RefreshCw,
  ClipboardCheck,
  Target,
  ArrowUpRight,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const points = [
  {
    title: "Multiple Banks & NBFCs",
    description:
      "Explore financing options through applicable banking and lending partners.",
    Icon: Landmark,
    number: "01",
  },
  {
    title: "PAN-India Assistance",
    description:
      "Get guidance for your loan enquiry from wherever you are in India.",
    Icon: MapPinned,
    number: "02",
  },
  {
    title: "Multiple Loan Products",
    description:
      "Explore personal, home, business, vehicle and other financial categories.",
    Icon: Layers3,
    number: "03",
  },
  {
    title: "Flexible Customer Profiles",
    description:
      "Assistance for eligible salaried and self-employed applicants.",
    Icon: UsersRound,
    number: "04",
  },
  {
    title: "Business Finance Solutions",
    description:
      "Explore business funding and working capital options for operational needs.",
    Icon: BriefcaseBusiness,
    number: "05",
  },
  {
    title: "Balance Transfer & Top-Up",
    description:
      "Check whether applicable balance transfer or top-up options fit your needs.",
    Icon: RefreshCw,
    number: "06",
  },
  {
    title: "Application Assistance",
    description:
      "Get support understanding documentation and the application process.",
    Icon: ClipboardCheck,
    number: "07",
  },
  {
    title: "Profile-Based Guidance",
    description:
      "Explore relevant lending options based on your requirements and profile.",
    Icon: Target,
    number: "08",
  },
];

export function WhyChooseUs() {
  return (
    <section className="relative isolate overflow-hidden bg-[#081c35] py-20 text-white sm:py-24 lg:py-28">
      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -left-40 top-0 h-[420px] w-[420px] rounded-full bg-[#0b57d0]/20 blur-[120px]" />

        <div className="absolute -right-40 bottom-0 h-[420px] w-[420px] rounded-full bg-[#f1592c]/10 blur-[120px]" />

        <div className="absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:56px_56px]" />
      </div>

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16 xl:gap-20">
          {/* Left editorial panel */}
          <div className="lg:sticky lg:top-24">
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-400/20 bg-orange-400/[0.07] px-4 py-2.5">
              <Sparkles className="h-4 w-4 text-[#ff956e]" />

              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#ffb18f] sm:text-xs">
                The Aarya Difference
              </span>
            </div>

            <h2 className="mt-7 max-w-xl text-3xl font-bold leading-7 tracking-[-0.04em] sm:text-4xl lg:text-[3.25rem]">
              Financing guidance built around{" "}
              <span className="bg-gradient-to-r from-[#ff956e] to-[#f1592c] bg-clip-text text-transparent">
                your requirements.
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-base leading-7 text-slate-300 sm:text-lg sm:leading-7">
              Every financial requirement is different. Aarya Loans helps
              individuals and businesses explore relevant financing
              categories and understand the steps involved in the application
              journey.
            </p>

            {/* Differentiator panel */}
            <div className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.045] p-5 backdrop-blur-sm sm:p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0b57d0]/20 text-blue-300">
                  <ShieldCheck className="h-6 w-6" />
                </div>

                <div>
                  <h3 className="text-base font-bold text-white">
                    Clear guidance at every step
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    Understand available options, documentation requirements
                    and lender-specific terms before deciding how to proceed.
                  </p>
                </div>
              </div>

              <div className="mt-5 border-t border-white/10 pt-4">
                <div className="flex items-center gap-2 text-sm font-medium text-slate-200">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#ff956e]" />
                  Personalised enquiry assistance
                </div>

                <div className="mt-3 flex items-center gap-2 text-sm font-medium text-slate-200">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#ff956e]" />
                  Multiple financial product categories
                </div>
              </div>
            </div>

            {/* CTA */}
            <a
              href="/contact-us"
              className="group mt-7 inline-flex min-h-12 items-center gap-3 rounded-xl bg-[#0b57d0] px-5 py-3.5 text-sm font-bold text-white shadow-[0_8px_25px_rgba(11,87,208,0.2)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1768e8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#081c35]"
            >
              Discuss Your Requirements

              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Right feature cards */}
          <div className="grid gap-4 sm:grid-cols-2">
            {points.map(({ title, description, Icon, number }) => (
              <div
                key={number}
                className="group relative flex min-h-[205px] flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-white/[0.045] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.075] sm:p-6"
              >
                {/* Hover accent */}
                <div className="absolute left-0 top-0 h-[2px] w-0 bg-gradient-to-r from-[#f1592c] to-[#ffb18f] transition-all duration-300 group-hover:w-full" />

                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.055] text-[#ff956e] transition-all duration-300 group-hover:border-[#f1592c]/30 group-hover:bg-[#f1592c] group-hover:text-white">
                    <Icon className="h-5 w-5" strokeWidth={1.8} />
                  </div>

                  <span className="text-xs font-semibold tracking-[0.15em] text-slate-500 transition-colors group-hover:text-slate-300">
                    {number}
                  </span>
                </div>

                <h3 className="mt-6 text-base font-bold leading-snug text-white sm:text-lg">
                  {title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-400 transition-colors group-hover:text-slate-300">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Compliance note */}
        <div className="mt-14 border-t border-white/10 pt-6">
          <p className="mx-auto max-w-4xl text-center text-xs leading-6 text-slate-400">
            Loan availability, eligibility, interest rates, loan amounts,
            approval and other terms are determined by the respective
            lender. Aarya Loans provides loan facilitation and application
            assistance and does not guarantee approval or disbursement.
          </p>
        </div>
      </div>
    </section>
  );
}
