
import Link from "next/link";
import {
  UserRound,
  House,
  Building2,
  BriefcaseBusiness,
  WalletCards,
  CarFront,
  GraduationCap,
  CreditCard,
  ArrowUpRight,
  ArrowRight,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const items = [
  {
    title: "Personal Loan",
    slug: "personal-loan",
    desc: "Explore financing options for personal expenses, planned purchases and other eligible needs.",
    Icon: UserRound,
    number: "01",
    category: "PERSONAL FINANCE",
  },
  {
    title: "Home Loan",
    slug: "home-loan",
    desc: "Explore financing for home purchases, construction, renovation and eligible balance transfers.",
    Icon: House,
    number: "02",
    category: "HOME FINANCE",
  },
  {
    title: "Loan Against Property",
    slug: "loan-against-property",
    desc: "Explore property-backed financing options for eligible residential and commercial assets.",
    Icon: Building2,
    number: "03",
    category: "PROPERTY FINANCE",
  },
  {
    title: "Business Loan",
    slug: "business-loan",
    desc: "Financing options for business expansion, equipment, growth plans and operational needs.",
    Icon: BriefcaseBusiness,
    number: "04",
    category: "BUSINESS FINANCE",
  },
  {
    title: "Working Capital Finance",
    slug: "working-capital-finance",
    desc: "Explore funding options for inventory, supplier payments and day-to-day business cash flow.",
    Icon: WalletCards,
    number: "05",
    category: "CASH FLOW SUPPORT",
  },
  {
    title: "New Car Loan",
    slug: "new-car-loan",
    desc: "Explore financing options when planning to purchase a new car, subject to lender criteria.",
    Icon: CarFront,
    number: "06",
    category: "VEHICLE FINANCE",
  },
  {
    title: "Used Car Loan",
    slug: "used-car-loan",
    desc: "Discover financing options for eligible pre-owned vehicle purchases and applicable transfers.",
    Icon: CarFront,
    number: "07",
    category: "VEHICLE FINANCE",
  },
  {
    title: "Education Loan",
    slug: "education-loan",
    desc: "Explore education financing options for eligible domestic and international studies.",
    Icon: GraduationCap,
    number: "08",
    category: "EDUCATION FINANCE",
  },
  {
    title: "Credit Cards",
    slug: "credit-cards",
    desc: "Compare available card options based on issuer requirements and your financial profile.",
    Icon: CreditCard,
    number: "09",
    category: "CARD SOLUTIONS",
  },
];

export function LoanProducts() {
  return (
    <section className="relative isolate overflow-hidden bg-[#f7f8fb] py-20 sm:py-24 lg:py-28">
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -right-40 -top-40 h-[420px] w-[420px] rounded-full bg-blue-100/50 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-orange-100/40 blur-3xl" />

        <div className="absolute inset-0 opacity-[0.025] [background-image:radial-gradient(#0b2342_0.7px,transparent_0.7px)] [background-size:18px_18px]" />
      </div>

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 shadow-sm">
            <Sparkles className="h-4 w-4 text-[#f1592c]" />

            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#0b57d0] sm:text-xs">
              Our Financial Solutions
            </span>
          </div>

          <h2 className="mt-6 text-3xl font-bold leading tracking-[-0.04em] text-[#081c35] sm:text-4xl lg:text-[3.25rem]">
            Financing options for{" "}
            <span className="text-[#0b57d0]">
              every next step.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-7">
            From personal milestones to business ambitions, explore loan and
            financial product categories with guidance from Aarya Loans
            throughout your application journey.
          </p>
        </div>

        

        {/* Product cards */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
          {items.map(({ title, slug, desc, Icon, number, category }) => (
            <Link
              key={slug}
              href={`/loan-products/${slug}`}
              className="group relative flex min-h-[285px] flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_3px_16px_rgba(15,35,65,0.025)] transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-200 hover:shadow-[0_18px_45px_rgba(15,35,65,0.09)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b57d0] focus-visible:ring-offset-2 sm:p-7"
            >
              {/* Top row */}
              <div className="flex items-start justify-between gap-4">
                <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-orange-100 bg-gradient-to-br from-orange-50 to-[#fff7f1] text-[#f1592c] transition-all duration-300 group-hover:border-[#f1592c]/20 ">
                  <Icon className="h-6 w-6" strokeWidth={1.8} />
                </div>

                <span className="text-3xl font-light tracking-tight text-slate-200 transition-colors duration-300 group-hover:text-blue-100">
                  {number}
                </span>
              </div>

              {/* Category */}
              <p className="mt-6 text-[9px] font-bold uppercase tracking-[0.19em] text-[#0b57d0]/80 sm:text-[10px]">
                {category}
              </p>

              {/* Title */}
              <h3 className="mt-2 text-xl font-bold leading-snug tracking-tight text-[#081c35] transition-colors duration-200 group-hover:text-[#0b57d0]">
                {title}
              </h3>

              {/* Description */}
              <p className="mt-3 flex-1 text-sm leading-6 text-slate-500">
                {desc}
              </p>

              {/* Link indicator */}
              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="text-sm font-bold text-[#0b57d0]">
                  Explore options
                </span>

                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-all duration-300 group-hover:border-[#0b57d0] group-hover:bg-[#0b57d0] group-hover:text-white">
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom CTA panel */}
        <div className="relative mt-10 overflow-hidden rounded-2xl bg-[#081c35] px-6 py-8 sm:px-8 lg:mt-12 lg:px-10 lg:py-9">
          <div
            aria-hidden="true"
            className="absolute -right-12 -top-28 h-64 w-64 rounded-full border border-white/[0.07]"
          />

          <div
            aria-hidden="true"
            className="absolute -right-1 -top-16 h-44 w-44 rounded-full border border-white/[0.07]"
          />

          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-300 sm:text-xs">
                Not sure where to start?
              </p>

              <h3 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Let's explore your financing options.
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-300 sm:text-base">
                Share your requirements and let our team help you understand
                relevant options and next steps.
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <Link
                href="/contact-us"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#0b57d0] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#1768e8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#081c35]"
              >
                Talk to Our Team
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/emi-calculator"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                <CreditCard className="h-4 w-4 text-orange-300" />
                Calculate EMI
              </Link>
            </div>
          </div>
        </div>

        {/* Compliance note */}
        <p className="mx-auto mt-7 max-w-4xl text-center text-xs leading-6 text-slate-500">
          Product availability, eligibility, interest rates, fees, loan
          amounts and other terms are determined by the relevant lender.
          Enquiry submission does not guarantee approval or disbursement.
        </p>
      </div>
    </section>
  );
}
