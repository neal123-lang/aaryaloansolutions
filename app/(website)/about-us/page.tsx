
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  Target,
  Users,
  BriefcaseBusiness,
  House,
  CarFront,
  GraduationCap,
  WalletCards,
  Handshake,
  FileCheck2,
  Compass,
  Building2,
  CheckCircle2,
  HeartHandshake,
  Landmark,
  MapPin,
} from "lucide-react";


export const metadata: Metadata = {
  title: "About Aarya Loans Solution | Loan Assistance Across India",

  description:
    "Learn about Aarya Loans Solution Pvt. Ltd., a PAN-India loan facilitation company helping individuals, professionals and businesses explore personal, home, business and other financing options.",

  alternates: {
    canonical: "https://www.aaryaloans.com/about-us",
  },

  openGraph: {
    title: "About Aarya Loans Solution | Our Company & Services",
    description:
      "Discover Aarya Loans Solution's approach to helping individuals and businesses explore financing options through relevant lending partners across India.",
    url: "https://www.aaryaloans.com/about-us",
    siteName: "Aarya Loans Solution",
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "About Aarya Loans Solution",
    description:
      "Learn about our company, loan facilitation services and approach to helping customers explore financing options across India.",
  },

  robots: {
    index: true,
    follow: true,
  },
};


const customerGroups = [
  {
    number: "01",
    title: "Individuals & Families",
    description:
      "Explore financing options for personal needs, a home purchase, a vehicle or education, with guidance suited to your requirements.",
    icon: Users,
    services: ["Personal loans", "Home loans", "Car loans"],
  },
  {
    number: "02",
    title: "Working Professionals",
    description:
      "Understand financing categories that may be relevant to your employment profile, income details and financial objectives.",
    icon: BriefcaseBusiness,
    services: ["Profile-based guidance", "Eligibility information"],
  },
  {
    number: "03",
    title: "Businesses & Entrepreneurs",
    description:
      "Explore business financing, working capital and property-backed finance categories for business-related requirements.",
    icon: Building2,
    services: ["Business finance", "Working capital", "Property finance"],
  },
];

const principles = [
  {
    icon: Target,
    title: "Understand the requirement",
    description:
      "We begin by understanding your financing objective and the broad requirements associated with it.",
  },
  {
    icon: Compass,
    title: "Explore relevant options",
    description:
      "We help you explore potentially relevant product categories and understand the next steps involved.",
  },
  {
    icon: FileCheck2,
    title: "Navigate the process",
    description:
      "We help you understand documentation requirements and navigate the application process.",
  },
  {
    icon: Handshake,
    title: "Lender-led decisions",
    description:
      "Eligibility, applicable rates, fees, terms and final sanction remain the responsibility of the respective lender.",
  },
];

const services = [
  {
    icon: WalletCards,
    title: "Personal Finance",
    description: "Financing options for personal requirements.",
  },
  {
    icon: House,
    title: "Home Finance",
    description: "Explore options related to home financing.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Business Finance",
    description: "Financing categories for business requirements.",
  },
  {
    icon: CarFront,
    title: "Vehicle Finance",
    description: "Options for new and used car financing.",
  },
  {
    icon: GraduationCap,
    title: "Education Finance",
    description: "Explore financing for education-related needs.",
  },
  {
    icon: Building2,
    title: "Property Finance",
    description: "Explore loan-against-property options.",
  },
];

export default function Page() {
  return (
    <main className="overflow-hidden bg-white text-[#081c35]">
      {/* Premium hero */}
      <section className="relative isolate overflow-hidden bg-[#071526] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_5%_15%,rgba(11,87,208,0.28),transparent_42%),radial-gradient(ellipse_at_95%_85%,rgba(241,89,44,0.12),transparent_35%)]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.045] [background-image:linear-gradient(rgba(255,255,255,0.45)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.45)_1px,transparent_1px)] [background-size:64px_64px]"
        />

        <div className="container mx-auto px-4 pb-16 pt-14 sm:px-6 sm:pb-20 sm:pt-20 lg:px-8 lg:pb-24 lg:pt-24">
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-200 sm:text-xs">
                <span className="h-2 w-2 rounded-full bg-[#ff875f]" />
                Get to know Aarya Loans
              </div>

              <h1 className="mt-7 text-4xl font-extrabold leading-[1.12] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
                Financial guidance
                <span className="block bg-gradient-to-r from-[#ff956e] via-[#f1592c] to-[#ffc08d] bg-clip-text pb-1 text-transparent">
                  built around you.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
                Every financial requirement is different. Aarya Loans
                Solution Pvt. Ltd. helps individuals, professionals and
                businesses explore relevant loan and financing options
                and understand the steps involved in the application process.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  href="/contact-us"
                  className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-xl bg-[#0b57d0] px-6 py-4 text-sm font-bold text-white shadow-[0_12px_30px_rgba(11,87,208,0.25)] transition hover:-translate-y-0.5 hover:bg-[#1768e8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
                >
                  Talk to Our Team
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/loan-products"
                  className="inline-flex min-h-14 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-4 text-sm font-semibold text-white transition hover:border-white/25 hover:bg-white/[0.09]"
                >
                  Explore Loan Products
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-300">
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#ff956e]" />
                  Customer-focused guidance
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#ff956e]" />
                  Multiple finance categories
                </span>
              </div>
            </div>

            {/* Visual identity panel built in code */}
            <div className="relative mx-auto w-full max-w-lg">
              <div className="absolute inset-8 rounded-full bg-blue-600/20 blur-[85px]" />

              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/[0.10] to-white/[0.025] p-5 shadow-[0_30px_100px_rgba(0,0,0,0.25)] backdrop-blur-xl sm:p-8">
                <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.17em] text-slate-400">
                      Our focus
                    </p>
                    <h2 className="mt-2 text-xl font-extrabold sm:text-2xl">
                      Your goals. Your options.
                    </h2>
                  </div>

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-blue-300/20 bg-blue-500/15 text-blue-300">
                    <HeartHandshake className="h-6 w-6" />
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  {[
                    {
                      icon: Users,
                      title: "Personal requirements",
                      description: "Options for individuals and families",
                      color: "text-[#ff956e] bg-orange-400/10",
                    },
                    {
                      icon: House,
                      title: "Home & property",
                      description: "Explore property-related financing",
                      color: "text-blue-300 bg-blue-400/10",
                    },
                    {
                      icon: BriefcaseBusiness,
                      title: "Business requirements",
                      description: "Explore business finance categories",
                      color: "text-emerald-300 bg-emerald-400/10",
                    },
                    {
                      icon: GraduationCap,
                      title: "Education & vehicles",
                      description: "Options for other financial goals",
                      color: "text-violet-300 bg-violet-400/10",
                    },
                  ].map((item) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.title}
                        className="flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-[#071526]/45 p-4 transition hover:border-white/20 hover:bg-white/[0.045]"
                      >
                        <div
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.color}`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-bold text-white">
                            {item.title}
                          </p>
                          <p className="mt-1 text-xs leading-5 text-slate-400">
                            {item.description}
                          </p>
                        </div>

                        <ArrowRight className="h-4 w-4 shrink-0 text-slate-500" />
                      </div>
                    );
                  })}
                </div>

                <div className="mt-5 flex items-start gap-3 rounded-2xl border border-emerald-300/15 bg-emerald-300/[0.05] p-4">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" />
                  <p className="text-xs leading-5 text-slate-300">
                    Clear guidance on the process, with final eligibility
                    and lending terms determined by the respective lender.
                  </p>
                </div>
              </div>

              <div className="absolute -bottom-5 -left-3 hidden items-center gap-3 rounded-2xl border border-white/10 bg-[#102641]/95 px-4 py-3 shadow-xl backdrop-blur-xl sm:flex">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-400/10 text-[#ff956e]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">Mumbai, India</p>
                  <p className="mt-1 text-xs text-slate-400">
                    PAN-India financial assistance
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      </section>

      {/* Introduction */}
      <section className="relative bg-white py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0b57d0]">
                Who we are
              </p>

              <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-[-0.035em] text-[#081c35] sm:text-4xl">
                Helping you navigate your financial journey.
              </h2>

              <div className="mt-6 h-1 w-16 rounded-full bg-[#f1592c]" />
            </div>

            <div className="space-y-5 text-sm leading-8 text-slate-600 sm:text-base">
              <p>
                Aarya Loans Solution Pvt. Ltd. is a financial solutions
                company based in Mumbai, Maharashtra, serving customers
                seeking to explore loan and finance categories across India.
              </p>

              <p>
                We recognise that customers approach financing with
                different goals, circumstances and documentation
                requirements. Our approach is to understand those needs,
                explain relevant financing categories and help customers
                navigate the next stages of the application process.
              </p>

              <p>
                We aim to make the process easier to understand while
                maintaining transparency about the role of the lender.
                Loan approval, eligibility, interest rates, fees and
                final terms are subject to the respective financial
                institution&apos;s policies and assessment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our approach */}
      <section className="relative overflow-hidden bg-[#f5f7fb] py-16 sm:py-20 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 h-80 w-80 rounded-full bg-blue-100/60 blur-[100px]"
        />

        <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0b57d0]">
              How we work
            </p>

            <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.035em] text-[#081c35] sm:text-4xl">
              A considered approach to financing.
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
              From understanding your requirement to navigating the
              application process, our focus is on clear information
              and practical guidance.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {principles.map((item, index) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="group rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_8px_30px_rgba(8,28,53,0.025)] transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_45px_rgba(8,28,53,0.08)] sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-[#0b57d0] transition group-hover:bg-[#0b57d0] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>

                    <span className="text-sm font-extrabold text-slate-300">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-7 text-lg font-extrabold text-[#081c35]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Customer groups */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0b57d0]">
                Who we assist
              </p>

              <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.035em] text-[#081c35] sm:text-4xl">
                Financing guidance for different needs.
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-slate-500">
              The relevant options depend on your financial objective,
              profile and the criteria of the applicable lender.
            </p>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {customerGroups.map((group) => {
              const Icon = group.icon;

              return (
                <article
                  key={group.number}
                  className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(8,28,53,0.08)] sm:p-8"
                >
                  <div className="absolute right-0 top-0 h-28 w-28 rounded-bl-full bg-blue-50/80" />

                  <div className="relative flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#071526] text-white">
                      <Icon className="h-5 w-5" />
                    </div>

                    <span className="text-xs font-extrabold tracking-[0.14em] text-slate-300">
                      {group.number}
                    </span>
                  </div>

                  <h3 className="relative mt-7 text-xl font-extrabold text-[#081c35]">
                    {group.title}
                  </h3>

                  <p className="relative mt-3 text-sm leading-7 text-slate-600">
                    {group.description}
                  </p>

                  <div className="relative mt-6 flex flex-wrap gap-2">
                    {group.services.map((service) => (
                      <span
                        key={service}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Financing categories */}
      <section className="bg-[#f5f7fb] py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0b57d0]">
              Our financing categories
            </p>

            <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.035em] text-[#081c35] sm:text-4xl">
              Explore options for your next step.
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base">
              Explore the financing categories we cover and learn more
              about the requirements associated with each product.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <Link
                  key={service.title}
                  href="/loan-products"
                  className="group flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 transition duration-300 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-lg sm:p-6"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#0b57d0] transition group-hover:bg-[#0b57d0] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-extrabold text-[#081c35]">
                      {service.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      {service.description}
                    </p>
                  </div>

                  <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-[#0b57d0]" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Transparency */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_12px_45px_rgba(8,28,53,0.04)] sm:p-9 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12 lg:p-12">
            <div className="relative overflow-hidden rounded-3xl bg-[#071526] p-7 text-white sm:p-9">
              <div
                aria-hidden="true"
                className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-blue-600/25 blur-3xl"
              />

              <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.07] text-[#ff956e]">
                <ShieldCheck className="h-7 w-7" />
              </div>

              <h2 className="relative mt-6 text-2xl font-extrabold leading-tight sm:text-3xl">
                Clarity matters at every step.
              </h2>

              <p className="relative mt-4 text-sm leading-7 text-slate-300">
                Understanding the process helps customers make informed
                decisions about their financial requirements.
              </p>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0b57d0]">
                Our commitment
              </p>

              <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-[#081c35] sm:text-3xl">
                Clear guidance. Realistic expectations.
              </h3>

              <p className="mt-4 text-sm leading-7 text-slate-600">
                We aim to help customers understand available financing
                categories, the application journey and the role of the
                respective lender before proceeding.
              </p>

              <div className="mt-6 space-y-4">
                {[
                  "Understand the product and its requirements.",
                  "Review applicable documentation and lender criteria.",
                  "Consider interest rates, fees and repayment obligations.",
                  "Make decisions based on the lender's actual terms.",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0b57d0]" />
                    <p className="text-sm leading-6 text-slate-600">
                      {item}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-6 border-t border-slate-100 pt-5 text-xs leading-6 text-slate-500">
                Aarya Loans does not guarantee loan approval, a specific
                amount, an interest rate or a disbursement timeline.
                All decisions remain subject to the applicable lender's
                assessment and policies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative isolate overflow-hidden bg-[#071526] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_50%,rgba(11,87,208,0.25),transparent_40%),radial-gradient(ellipse_at_0%_100%,rgba(241,89,44,0.10),transparent_35%)]"
        />

        <div className="container mx-auto px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#ff956e]">
                Start a conversation
              </p>

              <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-[-0.035em] sm:text-4xl">
                Let&apos;s understand your financial requirements.
              </h2>

              <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
                Get in touch with our team to discuss your needs and
                explore potentially relevant financing categories.
              </p>
            </div>

            <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
              <Link
                href="/contact-us"
                className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-xl bg-[#0b57d0] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#1768e8]"
              >
                Contact Our Team
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="/loan-products"
                className="inline-flex min-h-14 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] px-6 py-4 text-sm font-semibold text-white transition hover:bg-white/[0.09]"
              >
                View Loan Products
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
