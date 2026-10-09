
import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  Check,
  CheckCircle2,
  ChevronRight,
  ShieldCheck,
  WalletCards,
  MapPin,
  Headset,
  
  House,
  BriefcaseBusiness,
  CarFront,
  GraduationCap,
  
  Building2,
  UserRound,
} from "lucide-react";

import { LoanEnquiryForm } from "@/components/forms/LoanEnquiryForm";
import Image from "next/image";

const highlights = [
  "Personalised loan assistance",
  "Multiple financing options",
  "Support throughout the application",
];

const services = [
  "Personal Loan",
  "Home Loan",
  "Business Loan",
  "Property Finance",
  "Car Loan",
  "Education Loan",
];

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#071526] text-white">
      {/* Background effects */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_8%_12%,rgba(11,87,208,0.22),transparent_42%),radial-gradient(ellipse_at_90%_70%,rgba(241,89,44,0.10),transparent_35%)]" />

        <div className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(rgba(255,255,255,0.4)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.4)_1px,transparent_1px)] [background-size:64px_64px]" />

        <div className="absolute -left-32 top-40 h-80 w-80 rounded-full bg-[#0b57d0]/10 blur-3xl" />

        <div className="absolute -right-40 top-10 h-96 w-96 rounded-full bg-[#f1592c]/10 blur-3xl" />
      </div>

      <div className="container relative mx-auto px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-8 xl:grid-cols-[1.05fr_0.95fr] xl:gap-10">
          {/* Left content */}
          <div className="max-w-2xl">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2.5 shadow-sm backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#f1592c] opacity-50" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#f1592c]" />
              </span>

              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-200 sm:text-xs">
                PAN-India Loan & Financial Solutions
              </span>
            </div>

            {/* Heading */}
            <div className="max-w-2xl">
          
            <h1 className="mt-7 max-w-[650px] text-[2.65rem] font-bold leading-[1.08] tracking-[-0.045em] sm:text-5xl lg:text-[3.35rem] xl:text-[3.8rem]">
    Your financial goals.
    <br />
    <span className="mt-1 inline-block bg-gradient-to-r from-[#ff875f] via-[#f1592c] to-[#ffb17b] bg-clip-text text-transparent">
      More ways forward.
    </span>
  </h1>

            {/* Description */}
            <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
              Explore financing options for your personal needs, home,
              business, vehicle or education. Aarya Loans helps you understand
              available options and navigate the application process through
              applicable lending partners.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/eligibility"
                className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-xl bg-[#0b57d0] px-6 py-4 text-sm font-bold text-white shadow-[0_10px_30px_rgba(11,87,208,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1768e8] hover:shadow-[0_14px_35px_rgba(11,87,208,0.32)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#071526]"
              >
                Explore Your Eligibility
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/emi-calculator"
                className="inline-flex min-h-14 items-center justify-center gap-2.5 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-4 text-sm font-semibold text-white transition-colors hover:border-white/25 hover:bg-white/[0.09] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                <Calculator className="h-[18px] w-[18px] text-[#ff956e]" />
                Calculate Your EMI
              </Link>
            </div>

            {/* Trust / service highlights */}
            <div className="mt-9 grid gap-3 sm:grid-cols-2">
              {highlights.map((item) => (
                <div key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-[17px] w-[17px] shrink-0 text-[#ff875f]" />
                  <span className="text-sm leading-6 text-slate-200">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Divider */}
            <div className="my-8 h-px w-full max-w-xl bg-gradient-to-r from-white/20 via-white/10 to-transparent" />

            {/* Service overview */}
            <div>
              <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 sm:text-xs">
                Financing options to explore
              </p>

              <div className="flex max-w-xl flex-wrap gap-2">
                {services.map((service) => (
                  <span
                    key={service}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.045] px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-white/20 hover:bg-white/[0.08] sm:text-sm"
                  >
                    <Check className="h-3.5 w-3.5 text-[#ff875f]" />
                    {service}
                  </span>
                ))}
              </div>
            </div>

            {/* Service reassurance */}
            {/* <div className="mt-8 flex items-start gap-3 rounded-xl border border-white/[0.08] bg-white/[0.035] p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0b57d0]/20">
                <ShieldCheck className="h-5 w-5 text-blue-300" />
              </div>

              <div>
                <p className="text-sm font-semibold text-white">
                  Guidance through your loan journey
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-400 sm:text-sm">
                  Understand available options, eligibility requirements and
                  lender-specific terms before proceeding.
                </p>
              </div>
            </div> */}
            </div>
          </div>

         
{/* Right-side animated financial visual */}
<div className="relative mx-auto w-full max-w-[570px] lg:ml-auto lg:mr-0">
  <div className="relative isolate min-h-[460px] sm:min-h-[560px] lg:min-h-[650px]">

    {/* Ambient lighting */}
    <div
      aria-hidden="true"
      className="absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/20 blur-[100px] sm:h-[480px] sm:w-[480px]"
    />

    <div
      aria-hidden="true"
      className="absolute right-10 top-20 h-48 w-48 rounded-full bg-orange-500/10 blur-[90px]"
    />

    {/* Orbital rings */}
    <div
      aria-hidden="true"
      className="absolute left-1/2 top-[44%] aspect-square w-[88%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-300/20 motion-safe:animate-[orbit_24s_linear_infinite]"
    />

    <div
      aria-hidden="true"
      className="absolute left-1/2 top-[44%] aspect-square w-[68%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-orange-300/20 motion-safe:animate-[orbit_30s_linear_infinite_reverse]"
    />

    {/* Orbit highlights */}
    <div className="absolute left-[12%] top-[28%] z-10 h-2.5 w-2.5 rounded-full bg-[#ff956e] shadow-[0_0_20px_5px_rgba(241,89,44,0.35)]" />
    <div className="absolute right-[13%] top-[22%] z-10 h-2 w-2 rounded-full bg-blue-300 shadow-[0_0_20px_5px_rgba(59,130,246,0.5)]" />
    <div className="absolute bottom-[24%] right-[18%] z-10 h-2 w-2 rounded-full bg-[#ff956e] shadow-[0_0_20px_5px_rgba(241,89,44,0.4)]" />

    {/* Person cutout — no card or image background */}
    <div className="absolute inset-x-0 bottom-0 z-20 flex h-full items-end justify-center">
      <Image
        src="/images/hero-man.png"
        alt="Professional representing Aarya Loans financial services"
        width={900}
        height={1200}
        priority
        sizes="(max-width: 1023px) 90vw, 45vw"
        className="h-[92%] w-auto max-w-full object-contain object-bottom drop-shadow-[0_15px_45px_rgba(0,0,0,0.3)] motion-safe:animate-[personFloat_7s_ease-in-out_infinite]"
      />
    </div>

    {/* Floating Home Loan card */}
    <div className="absolute left-0 top-[9%] z-30 w-[180px] rounded-2xl border border-white/20 bg-[#102641]/75 p-3 shadow-[0_15px_45px_rgba(0,0,0,0.2)] backdrop-blur-xl motion-safe:animate-[cardFloat_6s_ease-in-out_infinite] sm:left-2 sm:w-[205px] sm:p-4">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-500/15 text-[#ff956e]">
          <House className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm font-bold text-white">Home Loan</p>
          <p className="mt-1 text-[10px] text-slate-300 sm:text-xs">
            Build your dream home
          </p>
        </div>
      </div>
    </div>

    {/* Floating Business Loan card */}
    <div className="absolute right-0 top-[31%] z-30 w-[185px] rounded-2xl border border-white/20 bg-[#102641]/75 p-3 shadow-[0_15px_45px_rgba(0,0,0,0.2)] backdrop-blur-xl motion-safe:animate-[cardFloat_7s_ease-in-out_infinite] [animation-delay:900ms] sm:right-0 sm:w-[210px] sm:p-4">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300">
          <BriefcaseBusiness className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm font-bold text-white">Business Loan</p>
          <p className="mt-1 text-[10px] text-slate-300 sm:text-xs">
            Grow your business
          </p>
        </div>
      </div>
    </div>

    {/* Floating Personal Loan card */}
    <div className="absolute bottom-[22%] left-0 z-30 w-[180px] rounded-2xl border border-white/20 bg-[#102641]/75 p-3 shadow-[0_15px_45px_rgba(0,0,0,0.2)] backdrop-blur-xl motion-safe:animate-[cardFloat_6.5s_ease-in-out_infinite] [animation-delay:1500ms] sm:left-1 sm:w-[205px] sm:p-4">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-500/15 text-[#ff956e]">
          <UserRound className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm font-bold text-white">Personal Loan</p>
          <p className="mt-1 text-[10px] text-slate-300 sm:text-xs">
            Explore your options
          </p>
        </div>
      </div>
    </div>

    {/* Floating Car Loan card */}
    <div className="absolute right-0 top-[7%] z-30 w-[160px] rounded-2xl border border-white/20 bg-[#102641]/75 p-3 shadow-[0_15px_45px_rgba(0,0,0,0.2)] backdrop-blur-xl motion-safe:animate-[cardFloat_7.5s_ease-in-out_infinite] [animation-delay:500ms] sm:right-2 sm:w-[185px] sm:p-4">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300">
          <CarFront className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm font-bold text-white">Car Loan</p>
          <p className="mt-1 text-[10px] text-slate-300 sm:text-xs">
            Drive your journey
          </p>
        </div>
      </div>
    </div>

    {/* Floating Education Loan card */}
    <div className="absolute bottom-[12%] right-0 z-30 w-[190px] rounded-2xl border border-white/20 bg-[#102641]/75 p-3 shadow-[0_15px_45px_rgba(0,0,0,0.2)] backdrop-blur-xl motion-safe:animate-[cardFloat_6.5s_ease-in-out_infinite] [animation-delay:1200ms] sm:right-1 sm:w-[210px] sm:p-4">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
          <GraduationCap className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm font-bold text-white">Education Loan</p>
          <p className="mt-1 text-[10px] text-slate-300 sm:text-xs">
            Invest in your future
          </p>
        </div>
      </div>
    </div>

    {/* Property Finance card */}
    <div className="absolute bottom-[3%] left-[26%] z-30 hidden w-[205px] rounded-2xl border border-white/20 bg-[#102641]/80 p-4 shadow-[0_15px_45px_rgba(0,0,0,0.2)] backdrop-blur-xl motion-safe:animate-[cardFloat_7s_ease-in-out_infinite] [animation-delay:1800ms] sm:block">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300">
          <Building2 className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm font-bold text-white">Property Finance</p>
          <p className="mt-1 text-xs text-slate-300">
            Explore property financing
          </p>
        </div>
      </div>
    </div>

    {/* Bottom visual label */}
    <div className="absolute bottom-[10px] left-[46%] z-40 w-max max-w-[95%] -translate-x-1/2 rounded-full border border-white/15 bg-[#071526]/85 px-4 py-3 shadow-xl backdrop-blur-xl sm:bottom-1 sm:px-5">
      <div className="flex items-center gap-2.5">
        <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" />
        <span className="text-[10px] font-semibold text-slate-200 sm:text-xs">
          Guidance through your loan journey
        </span>
      </div>
    </div>
  </div>

  <p className="mt-5 flex items-center justify-center gap-2 px-2 text-center text-[11px] leading-5 text-slate-400 sm:text-xs">
    <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" />
    Final eligibility and loan terms are subject to lender assessment.
  </p>
</div>

        </div>
      </div>

      {/* Bottom transition */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />
    </section>
  );
}
