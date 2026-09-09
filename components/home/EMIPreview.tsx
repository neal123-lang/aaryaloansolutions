import Link from "next/link";
import { Calculator } from "lucide-react";
export function EMIPreview() {
  return (
    <section className="section">
      <div className="container rounded-3xl bg-slate-100 p-8 md:p-14">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Planning Tool</p>
            <h2 className="mt-3 text-4xl font-bold">
              Estimate your monthly EMI.
            </h2>
            <p className="mt-4 leading-8 text-slate-600">
              Use our illustrative EMI calculator to understand how loan amount,
              interest rate and tenure can affect monthly payments.
            </p>
            <Link
              href="/emi-calculator"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-4 font-bold text-white"
            >
              <Calculator size={18} /> Open EMI Calculator
            </Link>
          </div>
          <div className="rounded-3xl bg-white p-7 shadow-sm">
            <div className="text-sm text-slate-500">Example only</div>
            <div className="mt-4 text-4xl font-bold">₹21,247</div>
            <div className="mt-2 text-slate-500">Illustrative monthly EMI</div>
            <div className="mt-7 grid grid-cols-2 gap-4 text-sm">
              <div className="rounded-xl bg-slate-50 p-4">
                <b>₹10,00,000</b>
                <br />
                Loan amount
              </div>
              <div className="rounded-xl bg-slate-50 p-4">
                <b>5 years</b>
                <br />
                Illustrative tenure
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
