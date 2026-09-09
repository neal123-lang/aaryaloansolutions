"use client";
import { useMemo, useState } from "react";
export default function Page() {
  const [a, setA] = useState(1000000),
    [r, setR] = useState(10),
    [y, setY] = useState(5);
  const emi = useMemo(() => {
    const n = y * 12,
      m = r / 1200;
    return Math.round(
      (a * m * Math.pow(1 + m, n)) / (Math.pow(1 + m, n) - 1) || 0,
    );
  }, [a, r, y]);
  return (
    <section className="py-20">
      <div className="container max-w-4xl">
        <div className="text-center">
          <div className="eyebrow">Financial Tool</div>
          <h1 className="section-title mt-3">EMI Calculator</h1>
          <p className="section-copy mt-4">
            Use this calculator for an illustrative repayment estimate. Actual
            rates and repayment schedules are determined by the lender.
          </p>
        </div>
        <div className="mt-10 grid gap-6 rounded-3xl border border-slate-200 bg-white p-7 shadow-premium md:grid-cols-2">
          <div className="grid gap-5">
            {[
              ["Loan Amount", a, setA, 100000],
              ["Annual Interest Rate (%)", r, setR, 0.1],
              ["Tenure (Years)", y, setY, 1],
            ].map(([label, val, setter, step]: any) => (
              <label className="grid gap-2" key={label}>
                <span className="text-sm font-bold text-[#081c35]">
                  {label}
                </span>
                <input
                  type="number"
                  step={step}
                  value={val}
                  onChange={(e) => setter(Number(e.target.value))}
                  className="rounded-xl border border-slate-200 px-4 py-3"
                />
              </label>
            ))}
          </div>
          <div className="rounded-3xl bg-[#071526] p-8 text-white">
            <div className="text-sm font-bold uppercase tracking-[.14em] text-[#f1592c]">
              Estimated Monthly EMI
            </div>
            <div className="mt-4 text-5xl font-black">
              ₹{emi.toLocaleString("en-IN")}
            </div>
            <div className="mt-8 border-t border-white/10 pt-5 text-sm leading-7 text-slate-300">
              This is an indicative mathematical estimate and does not
              constitute a loan offer, rate quote or sanction.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
