
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  IndianRupee,
  CalendarDays,
  Percent,
  Wallet,
  ShieldCheck,
  RotateCcw,
  TrendingUp,
  CircleHelp,
  House,
} from "lucide-react";

// import type { Metadata } from "next";

// export const metadata: Metadata = {
//   title: "EMI Calculator – Calculate Loan EMI Online | Aarya Loans",

//   description:
//     "Calculate your loan EMI online with Aarya Loans Solution's free EMI calculator. Estimate monthly repayments, total interest and total loan cost for different loan amounts, interest rates and tenures.",

//   alternates: {
//     canonical: "https://www.aaryaloans.com/emi-calculator",
//   },

//   openGraph: {
//     title: "Free Loan EMI Calculator | Aarya Loans Solution",
//     description:
//       "Calculate estimated monthly loan repayments, total interest and repayment amounts using our free online EMI calculator.",
//     url: "https://www.aaryaloans.com/emi-calculator",
//     siteName: "Aarya Loans Solution",
//     locale: "en_IN",
//     type: "website",
//   },

//   twitter: {
//     card: "summary_large_image",
//     title: "Free Loan EMI Calculator | Aarya Loans",
//     description:
//       "Estimate your loan EMI, interest payable and total repayment with our free online calculator.",
//   },

//   robots: {
//     index: true,
//     follow: true,
//   },
// };


const MIN_AMOUNT = 100000;
const MAX_AMOUNT = 10000000;
const MIN_RATE = 0.1;
const MAX_RATE = 30;
const MIN_TENURE = 1;
const MAX_TENURE = 30;

const formatINR = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
  }).format(Math.round(value));

const currency = (value: number) => `₹${formatINR(value)}`;

function LoanSlider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  format,
  id,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  format: (value: number) => string;
  id: string;
}) {
  const safeValue = Math.min(max, Math.max(min, value));
  const progress = ((safeValue - min) / (max - min)) * 100;

  return (
    <div className="min-w-0">
      <div className="mb-4 flex items-center justify-between gap-3">
        <label
          htmlFor={id}
          className="text-sm font-bold text-slate-700"
        >
          {label}
        </label>

        <span className="shrink-0 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-extrabold tabular-nums text-[#081c35]">
          {format(safeValue)}
        </span>
      </div>

      <input
        id={id}
        aria-label={label}
        type="range"
        min={min}
        max={max}
        step={step}
        value={safeValue}
        onChange={(event) =>
          onChange(Number(event.currentTarget.value))
        }
        className="emi-range block w-full"
        style={{
          background: `linear-gradient(to right, #0b57d0 0%, #0b57d0 ${progress}%, #e2e8f0 ${progress}%, #e2e8f0 100%)`,
        }}
      />

      <div className="mt-3 flex justify-between text-xs text-slate-400">
        <span>{format(min)}</span>
        <span>{format(max)}</span>
      </div>
    </div>
  );
}

function NumberField({
  id,
  label,
  value,
  min,
  max,
  step,
  onChange,
  prefix,
  suffix,
}: {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  prefix?: string;
  suffix?: string;
}) {
  return (
    <div className="min-w-0">
      <label
        htmlFor={id}
        className="mb-2 block text-xs font-bold uppercase tracking-[0.12em] text-slate-500"
      >
        {label}
      </label>

      <div className="flex h-12 items-center rounded-xl border border-slate-200 bg-white px-3 transition focus-within:border-[#0b57d0] focus-within:ring-4 focus-within:ring-blue-100/70">
        {prefix && (
          <span className="mr-2 text-sm font-semibold text-slate-400">
            {prefix}
          </span>
        )}

        <input
          id={id}
          type="number"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(event) => {
            const raw = event.currentTarget.value;
            if (raw === "") return;

            const nextValue = Number(raw);
            if (Number.isFinite(nextValue)) {
              onChange(Math.min(max, Math.max(min, nextValue)));
            }
          }}
          className="w-full min-w-0 bg-transparent text-right text-sm font-extrabold tabular-nums text-[#081c35] outline-none"
        />

        {suffix && (
          <span className="ml-2 text-xs font-semibold text-slate-400">
            {suffix}
          </span>
        )}
      </div>
    </div>
  );
}

export default function Page() {
  const [amount, setAmount] = useState(1000000);
  const [rate, setRate] = useState(10);
  const [years, setYears] = useState(5);

  const calculation = useMemo(() => {
    const principal = Math.max(0, amount);
    const months = Math.max(1, years * 12);
    const monthlyRate = rate / 1200;

    let emi = 0;

    if (principal > 0) {
      if (monthlyRate === 0) {
        emi = principal / months;
      } else {
        const factor = Math.pow(1 + monthlyRate, months);
        emi = (principal * monthlyRate * factor) / (factor - 1);
      }
    }

    const totalPayment = emi * months;

    return {
      emi: Math.round(emi),
      totalPayment: Math.round(totalPayment),
      totalInterest: Math.max(
        0,
        Math.round(totalPayment - principal)
      ),
      principal,
      months,
    };
  }, [amount, rate, years]);

  const principalPercentage =
    calculation.totalPayment > 0
      ? Math.min(
          100,
          (calculation.principal / calculation.totalPayment) * 100
        )
      : 0;

  const interestPercentage =
    calculation.totalPayment > 0
      ? 100 - principalPercentage
      : 0;

  const resetCalculator = () => {
    setAmount(1000000);
    setRate(10);
    setYears(5);
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#f5f7fb] text-[#081c35]">
      {/* Scoped slider styles: all styles remain in this TSX file */}
      <style jsx global>{`
        .emi-range {
          height: 8px;
          margin: 0;
          padding: 0;
          border: 0;
          border-radius: 9999px;
          appearance: none;
          -webkit-appearance: none;
          cursor: pointer;
          touch-action: pan-y;
        }

        .emi-range::-webkit-slider-thumb {
          appearance: none;
          -webkit-appearance: none;
          width: 20px;
          height: 20px;
          border: 3px solid #ffffff;
          border-radius: 50%;
          background: #0b57d0;
          box-shadow:
            0 0 0 2px #0b57d0,
            0 2px 8px rgba(8, 28, 53, 0.2);
          cursor: grab;
        }

        .emi-range::-webkit-slider-thumb:active {
          cursor: grabbing;
          transform: scale(1.08);
        }

        .emi-range::-moz-range-thumb {
          width: 14px;
          height: 14px;
          border: 3px solid #ffffff;
          border-radius: 50%;
          background: #0b57d0;
          box-shadow:
            0 0 0 2px #0b57d0,
            0 2px 8px rgba(8, 28, 53, 0.2);
          cursor: grab;
        }

        .emi-range:focus-visible {
          outline: 3px solid rgba(11, 87, 208, 0.25);
          outline-offset: 5px;
        }

        @media (prefers-reduced-motion: reduce) {
          .emi-motion {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      {/* Premium hero */}
      <section className="relative isolate overflow-hidden bg-[#071526] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_12%_0%,rgba(11,87,208,0.25),transparent_45%),radial-gradient(ellipse_at_100%_100%,rgba(241,89,44,0.10),transparent_35%)]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.045] [background-image:linear-gradient(rgba(255,255,255,0.4)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.4)_1px,transparent_1px)] [background-size:64px_64px]"
        />

        <div className="container mx-auto px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="mx-auto max-w-4xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-200 sm:text-xs">
              <span className="h-2 w-2 rounded-full bg-[#ff875f]" />
              Financial Planning Tool
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-[-0.045em] sm:text-5xl lg:text-6xl">
              Plan your repayments.
              <span className="mt-2 block bg-gradient-to-r from-[#ff956e] via-[#f1592c] to-[#ffc08d] bg-clip-text text-transparent">
                Know your numbers.
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">
              Estimate your monthly loan repayment, explore the impact
              of interest and tenure, and plan your finances with
              greater clarity.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs text-slate-300 sm:text-sm">
              <span className="inline-flex items-center gap-2">
                <Calculator className="h-4 w-4 text-[#ff956e]" />
                Instant estimates
              </span>
              <span className="inline-flex items-center gap-2">
                <Wallet className="h-4 w-4 text-[#ff956e]" />
                Repayment breakdown
              </span>
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#ff956e]" />
                Free to use
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section className="container mx-auto px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0b57d0]">
                Your estimate
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#081c35] sm:text-3xl">
                EMI Calculator
              </h2>
            </div>

            <button
              type="button"
              onClick={resetCalculator}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-blue-200 hover:text-[#0b57d0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b57d0]"
            >
              <RotateCcw className="h-4 w-4" />
              Reset calculator
            </button>
          </div>

          <div className="grid items-start gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            {/* Inputs */}
            <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_12px_45px_rgba(8,28,53,0.045)] sm:p-8">
              <div className="flex items-start gap-3 border-b border-slate-100 pb-6">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#0b57d0]">
                  <Calculator className="h-5 w-5" />
                </div>

                <div>
                  <h3 className="text-lg font-extrabold text-[#081c35]">
                    Loan details
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-slate-500">
                    Adjust the values to calculate an illustrative EMI.
                  </p>
                </div>
              </div>

              <div className="mt-7 space-y-8">
                {/* Amount slider and editable field */}
                <div className="space-y-5">
                  <LoanSlider
                    id="loan-amount-slider"
                    label="Loan amount"
                    value={amount}
                    min={MIN_AMOUNT}
                    max={MAX_AMOUNT}
                    step={50000}
                    onChange={setAmount}
                    format={currency}
                  />

                  <NumberField
                    id="loan-amount-number"
                    label="Enter amount"
                    value={amount}
                    min={MIN_AMOUNT}
                    max={MAX_AMOUNT}
                    step={50000}
                    onChange={setAmount}
                    prefix="₹"
                  />
                </div>

                <div className="h-px bg-slate-100" />

                {/* Rate slider and editable field */}
                <div className="space-y-5">
                  <LoanSlider
                    id="loan-rate-slider"
                    label="Annual interest rate"
                    value={rate}
                    min={MIN_RATE}
                    max={MAX_RATE}
                    step={0.1}
                    onChange={setRate}
                    format={(value) => `${value.toFixed(1)}%`}
                  />

                  <NumberField
                    id="loan-rate-number"
                    label="Enter interest rate"
                    value={rate}
                    min={MIN_RATE}
                    max={MAX_RATE}
                    step={0.1}
                    onChange={setRate}
                    suffix="% p.a."
                  />
                </div>

                <div className="h-px bg-slate-100" />

                {/* Tenure slider and editable field */}
                <div className="space-y-5">
                  <LoanSlider
                    id="loan-tenure-slider"
                    label="Loan tenure"
                    value={years}
                    min={MIN_TENURE}
                    max={MAX_TENURE}
                    step={1}
                    onChange={setYears}
                    format={(value) =>
                      `${value} ${value === 1 ? "year" : "years"}`
                    }
                  />

                  <NumberField
                    id="loan-tenure-number"
                    label="Enter tenure"
                    value={years}
                    min={MIN_TENURE}
                    max={MAX_TENURE}
                    step={1}
                    onChange={setYears}
                    suffix="years"
                  />
                </div>
              </div>

              <div className="mt-8 flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50/70 p-4">
                <CircleHelp className="mt-0.5 h-5 w-5 shrink-0 text-[#0b57d0]" />
                <p className="text-xs leading-5 text-slate-600">
                  Change the slider or enter a value directly. Your
                  estimated EMI and repayment breakdown update automatically.
                </p>
              </div>
            </div>

            {/* Results */}
            <div
              aria-live="polite"
              aria-atomic="true"
              className="relative isolate overflow-hidden rounded-3xl bg-[#071526] p-6 text-white shadow-[0_22px_60px_rgba(8,28,53,0.18)] sm:p-8"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 -z-10 h-64 w-64 rounded-full bg-blue-600/20 blur-3xl"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-20 -left-16 -z-10 h-56 w-56 rounded-full bg-orange-500/10 blur-3xl"
              />

              <div className="flex items-center justify-between gap-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-200">
                  <TrendingUp className="h-4 w-4 text-[#ff956e]" />
                  Your estimate
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] text-[#ff956e]">
                  <CalendarDays className="h-5 w-5" />
                </div>
              </div>

              <p className="mt-8 text-sm font-medium text-slate-300">
                Estimated monthly EMI
              </p>

              <div className="mt-3 break-words text-4xl font-extrabold tracking-[-0.04em] sm:text-5xl">
                {currency(calculation.emi)}
              </div>

              <p className="mt-3 text-xs leading-5 text-slate-400">
                Over {years} {years === 1 ? "year" : "years"} (
                {calculation.months} monthly instalments)
              </p>

              <div className="my-8 h-px bg-white/10" />

              <div className="space-y-5">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm text-slate-300">
                    Principal amount
                  </span>
                  <span className="text-sm font-bold text-white">
                    {currency(calculation.principal)}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm text-slate-300">
                    Total interest
                  </span>
                  <span className="text-sm font-bold text-[#ff956e]">
                    {currency(calculation.totalInterest)}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <span className="text-sm font-semibold text-slate-200">
                    Total repayment
                  </span>
                  <span className="text-lg font-extrabold text-white">
                    {currency(calculation.totalPayment)}
                  </span>
                </div>
              </div>

              {/* Principal and interest breakdown */}
              <div className="mt-8">
                <div className="mb-3 flex items-center justify-between text-xs text-slate-400">
                  <span>Repayment composition</span>
                  <span>Illustrative</span>
                </div>

                <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="bg-blue-400 transition-[width] duration-200"
                    style={{ width: `${principalPercentage}%` }}
                  />
                  <div
                    className="bg-[#ff956e] transition-[width] duration-200"
                    style={{ width: `${interestPercentage}%` }}
                  />
                </div>

                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                  <span className="flex items-center gap-2 text-xs text-slate-300">
                    <span className="h-2.5 w-2.5 rounded-sm bg-blue-400" />
                    Principal
                  </span>
                  <span className="flex items-center gap-2 text-xs text-slate-300">
                    <span className="h-2.5 w-2.5 rounded-sm bg-[#ff956e]" />
                    Interest
                  </span>
                </div>
              </div>

              <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.045] p-4">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" />
                  <p className="text-xs leading-5 text-slate-300">
                    This is an illustrative mathematical estimate, not
                    a lender quote, loan offer or sanction.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact CTA */}
          <div className="mt-8 flex flex-col items-center justify-between gap-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:p-8">
            <div>
              <h3 className="text-lg font-extrabold text-[#081c35]">
                Looking to explore loan options?
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
                Discuss your requirements with Aarya Loans to understand
                potential options and applicable lender criteria.
              </p>
            </div>

            <Link
              href="/contact-us"
              className="group inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#0b57d0] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-900/10 transition hover:-translate-y-0.5 hover:bg-[#0847ac] sm:w-auto"
            >
              Discuss Your Requirement
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <p className="mx-auto mt-6 max-w-3xl text-center text-xs leading-6 text-slate-500">
            EMI calculations are estimates based on the entered principal,
            annual interest rate and tenure, assuming a standard monthly
            reducing-balance repayment structure. Actual EMI, interest,
            fees, taxes and repayment terms may vary by lender and product.
          </p>
        </div>
      </section>
    </main>
  );
}
