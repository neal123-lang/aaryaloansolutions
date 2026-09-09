import Link from "next/link";
export function EligibilitySection() {
  return (
    <section className="py-24">
      <div className="container rounded-[2rem] bg-[#f6f1e6] p-8 md:p-12">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
          <div>
            <div className="eyebrow">Basic Eligibility</div>
            <h2 className="section-title mt-3">
              Start with the basics. The lender makes the final assessment.
            </h2>
            <p className="section-copy mt-5">
              For salaried customers, an indicative minimum monthly salary of
              ₹15,000 may be considered for certain products. Actual
              requirements vary by lender, city, employer profile, income,
              credit history and selected product.
            </p>
            <Link
              href="/eligibility"
              className="mt-7 inline-block rounded-xl bg-[#0b57d0] px-6 py-4 font-bold text-white"
            >
              View Eligibility Details
            </Link>
          </div>
          <div className="rounded-3xl bg-white p-7">
            <h3 className="text-xl font-extrabold text-[#081c35]">
              Typical documents
            </h3>
            <ul className="mt-5 grid gap-3 text-sm leading-6 text-slate-600">
              <li>• PAN Card / identity proof</li>
              <li>• Address proof</li>
              <li>• Income proof</li>
              <li>• Latest bank statements</li>
              <li>• Salary slips / Form 16 / ITR, where applicable</li>
              <li>• Additional documents requested by the lender</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
