import Link from "next/link";
import { ArrowRight, Calculator, CheckCircle2 } from "lucide-react";
import { LoanEnquiryForm } from "@/components/forms/LoanEnquiryForm";
import {
  Users,
  UserRound,
  WalletCards,
  ChartNoAxesColumnIncreasing,
} from "lucide-react";
export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#071526] py-16 lg:py-24">
      <div className="absolute inset-0 opacity-40 [background:radial-gradient(circle_at_15%_20%,#b98a2e33,transparent_28%),radial-gradient(circle_at_75%_60%,#174b8833,transparent_30%)]" />
      <div className="container relative grid items-center gap-12 lg:grid-cols-[1.08fr_.92fr]">
        <div className="text-white">
          <div className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-[.14em] text-[#ffdcd2]">
            PAN-India Loan & Financial Solutions
          </div>
          <h1 className="mt-7 max-w-3xl text-5xl font-black leading-[1.2] tracking-tight sm:text-6xl">
            One platform.
            <br />
            <span className="text-[#f1592c]">Multiple financial</span>
            <br />
            possibilities.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">
            Explore suitable financing solutions for personal goals, property,
            business growth, working capital, vehicles and education through
            applicable banks, NBFCs and financial institutions.
          </p>
          <div className="mt-8 grid gap-3 text-sm text-slate-200 sm:grid-cols-2">
            {[
              "PAN-India customer assistance",
              "Multiple loan products",
              "Salaried & self-employed profiles",
              "Business & working-capital solutions",
            ].map((x) => (
              <div className="flex items-center gap-2" key={x}>
                <CheckCircle2 size={17} className="text-[#f1592c]" />
                {x}
              </div>
            ))}
          </div>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/eligibility"
              className="w-full inline-flex justify-center items-center gap-2 rounded-xl bg-[#0b57d0] px-6 py-4 font-bold text-[#fff] hover:bg-[#0b57d0] md:inline-flex md:w-auto"
            >
              Check Your Eligibility <ArrowRight size={18} />
            </Link>
            <Link
              href="/emi-calculator"
              className="w-full inline-flex justify-center items-center gap-2 rounded-xl border border-white/20 px-6 py-4 font-bold text-white hover:bg-white/10 md:w-auto"
            >
              <Calculator size={18} /> Calculate EMI
            </Link>
          </div>

          {/* Hero Statistics */}
          <div className="w-full mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
            {/* Stat 1 */}
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10">
                <Users className="h-5 w-5 text-white" />
              </div>

              <div>
                <div className="text-lg font-bold text-white">50K+</div>
                <div className="text-sm text-white/70">Active Clients</div>
              </div>
            </div>

            {/* Stat 2 */}
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10">
                <UserRound className="h-5 w-5 text-white" />
              </div>

              <div>
                <div className="text-lg font-bold text-white">115</div>
                <div className="text-sm text-white/70">Team Members</div>
              </div>
            </div>

            {/* Stat 3 */}
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10">
                <WalletCards className="h-5 w-5 text-white" />
              </div>

              <div>
                <div className="text-lg font-bold text-white">300M</div>
                <div className="text-sm text-white/70">
                  Financing Facilitated
                </div>
              </div>
            </div>
          </div>
        </div>

        <LoanEnquiryForm compact />
      </div>
    </section>
  );
}
