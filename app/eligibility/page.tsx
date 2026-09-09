import { LoanEnquiryForm } from "@/components/forms/LoanEnquiryForm";
export const metadata = { title: "Loan Eligibility" };
export default function Page() {
  return (
    <>
      <section className="bg-[#071526] py-20 text-white">
        <div className="container">
          <div className="eyebrow !text-[#f1592c]">Eligibility</div>
          <h1 className="mt-4 text-5xl font-black">
            Start with the right information.
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">
            Eligibility differs across lenders and financial products. Income,
            employment or business profile, location, credit history, existing
            obligations and documentation may all be considered.
          </p>
        </div>
      </section>
      <section className="grid-bg py-20">
        <div className="container grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-black text-[#081c35]">
              Basic salaried customer guidance
            </h2>
            <div className="mt-7 rounded-3xl border border-slate-200 p-7">
              <div className="text-sm font-bold uppercase tracking-[.12em] text-[#f1592c]">
                Indicative minimum monthly salary
              </div>
              <div className="mt-3 text-4xl font-black text-[#081c35]">
                ₹15,000*
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                The requirement can vary by bank/NBFC, location, employer
                profile, credit score and selected loan product.
              </p>
            </div>
            <h3 className="mt-9 text-xl font-extrabold">Typical documents</h3>
            <ul className="mt-4 grid gap-3 text-sm text-slate-600">
              <li>• PAN Card / identity proof</li>
              <li>• Address proof</li>
              <li>• Income proof</li>
              <li>• Latest bank statements</li>
              <li>• Salary slips / Form 16 / ITR, wherever applicable</li>
              <li>• Additional documents requested by the respective lender</li>
            </ul>
          </div>
          <LoanEnquiryForm />
        </div>
      </section>
    </>
  );
}
