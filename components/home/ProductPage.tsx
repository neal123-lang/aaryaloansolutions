import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { LoanEnquiryForm } from "@/components/forms/LoanEnquiryForm";
type Props = {
  title: string;
  description: string;
  points: readonly string[];
  funding: string;
  seoIntro: string;
};
export function ProductPage({
  title,
  description,
  points,
  funding,
  seoIntro,
}: Props) {
  return (
    <>
      <section className="bg-[#071526] py-20 text-white">
        <div className="container grid gap-10 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <div className="eyebrow !text-[#f1592c]">Aarya Loan Products</div>
            <h1 className="mt-4 text-5xl font-black leading-tight">{title}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              {description}
            </p>
            <Link
              href="/eligibility"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#0b57d0] px-6 py-4 font-bold text-[#fff]"
            >
              Check Eligibility <ArrowRight size={18} />
            </Link>
          </div>
          <div className="rounded-3xl bg-white p-7 text-[#081c35]">
            <div className="text-xs font-bold uppercase tracking-[.14em] text-[#f1592c]">
              Indicative Funding
            </div>
            <div className="mt-3 text-3xl font-black">{funding}</div>
            <p className="mt-4 text-sm leading-6 text-slate-500">
              Indicative figures are not guaranteed. Final sanction depends on
              lender assessment, profile, documentation and applicable policy.
            </p>
          </div>
        </div>
      </section>
      <section className="py-20">
        <div className="container grid gap-12 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <div className="eyebrow">Overview</div>
            <h2 className="section-title mt-3">
              Understand the product before you apply.
            </h2>
            <p className="section-copy mt-5">{seoIntro}</p>
            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              {points.map((x) => (
                <div
                  className="flex gap-3 rounded-2xl border border-slate-200 p-5"
                  key={x}
                >
                  <CheckCircle2 className="shrink-0 text-[#f1592c]" size={20} />
                  <span className="text-sm font-semibold text-slate-700">
                    {x}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-10 rounded-3xl bg-slate-50 p-7">
              <h3 className="text-xl font-extrabold text-[#081c35]">
                Typical next steps
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Share your requirement, discuss relevant eligibility factors,
                provide applicable documents and proceed according to the
                relevant financial institution&apos;s process. Product
                availability and final terms vary.
              </p>
            </div>
          </div>
          <LoanEnquiryForm compact />
        </div>
      </section>
      <section className="border-y bg-amber-50 py-6">
        <div className="container text-sm leading-7 text-amber-950">
          <strong>Important disclaimer:</strong> Loan approval, interest rate,
          loan amount, tenure and charges are subject to the respective
          lender&apos;s credit policy, eligibility criteria, documentation,
          verification and final sanction.
        </div>
      </section>
    </>
  );
}
