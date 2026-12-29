
import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  ShieldCheck,
  WalletCards,
  House,
  BriefcaseBusiness,
  CarFront,
  GraduationCap,
  Building2,
  UserRound,
  Sparkles,
} from "lucide-react";

import { LoanEnquiryForm } from "@/components/forms/LoanEnquiryForm";

const highlights = [
  "Guidance based on your financial requirements",
  "Access to financing options through lending partners",
  "Assistance throughout the application journey",
];

const services = [
  { label: "Personal Loans", icon: UserRound },
  { label: "Home Loans", icon: House },
  { label: "Business Loans", icon: BriefcaseBusiness },
  { label: "Loan Against Property", icon: Building2 },
  { label: "Car Loans", icon: CarFront },
  { label: "Education Loans", icon: GraduationCap },
];

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#071526] text-white">
      {/* Background atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_8%_10%,rgba(21,85,184,0.24),transparent_42%),radial-gradient(ellipse_at_90%_75%,rgba(241,89,44,0.13),transparent_36%)]" />

        <div className="absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:72px_72px]" />

        <div className="absolute -left-48 top-20 h-[500px] w-[500px] rounded-full bg-[#1555b8]/10 blur-[120px]" />
        <div className="absolute -right-48 bottom-0 h-[500px] w-[500px] rounded-full bg-[#f1592c]/10 blur-[120px]" />

        <div className="absolute right-[35%] top-0 h-full w-px bg-gradient-to-b from-transparent via-white/[0.06] to-transparent" />
      </div>

      <div className="container relative mx-auto px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24 xl:py-28">
        <div className="grid items-center gap-14 lg:grid-cols-[1.04fr_0.96fr] lg:gap-10 xl:gap-16">

          {/* LEFT CONTENT */}
          <div className="max-w-2xl">

            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.055] px-4 py-2.5 shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-xl">
              <span className="flex h-2 w-2 rounded-full bg-[#ff875f] shadow-[0_0_12px_rgba(255,135,95,0.8)]" />

              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-200 sm:text-[11px]">
                Your Financial Journey, Thoughtfully Guided
              </span>
            </div>

            {/* Main heading */}
            <h1 className="mt-8 max-w-[720px] text-[2.8rem] font-semibold leading-[1.08] tracking-[-0.055em] sm:text-6xl lg:text-[3.8rem] xl:text-[4.35rem]">
  Finance Your
  <br />
  <span className="bg-gradient-to-r from-[#ffb18c] via-[#f1592c] to-[#ff956e] bg-clip-text text-transparent">
    Ambitions.
  </span>
  <br />
  Unlock New Possibilities.
</h1>

            {/* Supporting content */}
            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-[17px]">
              Explore personal loans, home loans, business finance, car loans
              and education loans across India with{" "}
              <span className="font-semibold text-white">
                Aarya Loans Solution.
              </span>{" "}
              Get guidance on loan eligibility, documentation and available
              financing options through applicable banks and lending partners.
            </p>

            {/* Primary actions */}
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/eligibility"
                className="group inline-flex min-h-[58px] items-center justify-center gap-3 rounded-xl bg-[#1555b8] px-7 py-4 text-sm font-semibold text-white shadow-[0_12px_35px_rgba(21,85,184,0.28)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#2068d4] hover:shadow-[0_18px_42px_rgba(21,85,184,0.36)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#071526]"
              >
                Explore Loan Eligibility
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/emi-calculator"
                className="inline-flex min-h-[58px] items-center justify-center gap-3 rounded-xl border border-white/15 bg-white/[0.045] px-7 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-white/30 hover:bg-white/[0.09] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                <Calculator className="h-[18px] w-[18px] text-[#ff956e]" />
                Calculate Loan EMI
              </Link>
            </div>

            {/* Trust highlights */}
            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              {highlights.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#ff956e]" />
                  <span className="text-[13px] leading-6 text-slate-300">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Elegant divider */}
            <div className="my-9 h-px max-w-xl bg-gradient-to-r from-white/20 via-white/10 to-transparent" />

            {/* Loan categories */}
            <div>
              <div className="mb-4 flex items-center gap-2">
                <Sparkles className="h-3.5 w-3.5 text-[#ff956e]" />
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-400 sm:text-[11px]">
                  Financing solutions to explore
                </p>
              </div>

              <div className="flex max-w-xl flex-wrap gap-2">
                {services.map((service) => {
                  const Icon = service.icon;

                  return (
                    <div
                      key={service.label}
                      className="inline-flex items-center gap-2 rounded-lg border border-white/[0.09] bg-white/[0.035] px-3 py-2.5 text-xs font-medium text-slate-200 transition-all duration-200 hover:border-[#ff956e]/30 hover:bg-white/[0.075] sm:text-[13px]"
                    >
                      <Icon className="h-3.5 w-3.5 text-[#ff956e]" />
                      {service.label}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Compliance note */}
            <p className="mt-7 max-w-xl text-[11px] leading-5 text-slate-500">
              Aarya Loans Solution Pvt. Ltd. facilitates access to financing
              options through applicable lending partners. Loan approval,
              interest rates, eligibility and disbursal are determined solely
              by the respective lender, subject to its policies and assessment.
            </p>
          </div>

          {/* RIGHT: ENQUIRY FORM */}
          <div className="relative mx-auto w-full max-w-[570px] lg:ml-auto lg:mr-0">

            {/* Decorative glow */}
            <div
              aria-hidden="true"
              className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-[#1555b8]/15 via-transparent to-[#f1592c]/15 blur-2xl"
            />

            <div className="relative">
              <LoanEnquiryForm />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom transition */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent"
      />
    </section>
  );
}
