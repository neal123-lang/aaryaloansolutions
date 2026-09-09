"use client";
import { useState } from "react";
import { Send, ShieldCheck } from "lucide-react";
const products = [
  "Personal Loan",
  "Home Loan",
  "Loan Against Property",
  "Business Loan",
  "Working Capital Finance",
  "New Car Loan",
  "Used Car Loan",
  "Education Loan",
  "Credit Cards",
];
export function LoanEnquiryForm({ compact = false }: { compact?: boolean }) {
  const [done, setDone] = useState(false);
  return (
    <div
      className={`rounded-3xl bg-white ${compact ? "p-6" : "p-7 sm:p-8"} shadow-premium`}
    >
      <div className="mb-5">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.15em] text-[#f1592c]">
          <ShieldCheck size={15} /> Secure Enquiry
        </div>
        <h2 className="mt-2 text-2xl font-extrabold text-[#081c35]">
          Find a suitable financing option
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-500">
          Tell us your requirement and our team can guide you through the next
          steps.
        </p>
      </div>
      {done ? (
        <div className="rounded-2xl bg-emerald-50 p-6 text-emerald-900">
          <h3 className="font-bold">Thank you for your enquiry.</h3>
          <p className="mt-2 text-sm">
            Our team can contact you regarding the information you submitted.
          </p>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setDone(true);
          }}
          className="grid gap-3"
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              required
              placeholder="Full Name"
              className="rounded-xl border border-slate-200 px-4 py-3 outline-none"
            />
            <input
              required
              type="tel"
              placeholder="Mobile Number"
              className="rounded-xl border border-slate-200 px-4 py-3 outline-none"
            />
          </div>
          <select
            required
            className="rounded-xl border border-slate-200 px-4 py-3 text-slate-600 outline-none"
          >
            <option value="">Select product</option>
            {products.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
          <div className="grid gap-3 sm:grid-cols-2">
            <select
              required
              className="rounded-xl border border-slate-200 px-4 py-3 text-slate-600 outline-none"
            >
              <option value="">Customer profile</option>
              <option>Salaried</option>
              <option>Self-employed</option>
              <option>Business owner</option>
              <option>Company</option>
            </select>
            <input
              placeholder="Required amount"
              className="rounded-xl border border-slate-200 px-4 py-3 outline-none"
            />
          </div>
          <input
            required
            placeholder="City"
            className="rounded-xl border border-slate-200 px-4 py-3 outline-none"
          />
          <button className="mt-1 flex items-center justify-center gap-2 rounded-xl bg-[#0b57d0] px-5 py-4 font-bold text-white transition hover:bg-[#0b57d0]">
            Check Eligibility <Send size={17} />
          </button>
          <p className="text-xs leading-5 text-slate-400">
            By submitting, you consent to being contacted regarding your
            enquiry. Final eligibility and sanction remain subject to the
            respective lender&apos;s assessment.
          </p>
        </form>
      )}
    </div>
  );
}
