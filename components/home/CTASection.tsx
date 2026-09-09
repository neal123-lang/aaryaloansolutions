import Link from "next/link";
export function CTASection() {
  return (
    <section className="bg-[#f8fafc] py-20">
      <div className="container flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <div>
          <div className="text-sm font-bold uppercase tracking-[.14em] text-[#f1592c]">
            Ready to explore your options?
          </div>
          <h2 className="mt-3 text-4xl font-black text-[#071526]">
            Start with a simple eligibility enquiry.
          </h2>
        </div>
        <Link
          href="/eligibility"
          className="rounded-xl bg-[#0b57d0] px-7 py-4 font-bold text-white"
        >
          Check Your Eligibility
        </Link>
      </div>
    </section>
  );
}
