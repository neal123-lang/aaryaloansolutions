import Link from "next/link";
export const metadata = { title: "Financial Resources & Guides" };
const posts = [
  [
    "Personal Loan Eligibility Guide",
    "Understand common factors that may affect personal-loan eligibility.",
  ],
  [
    "Home Loan Documentation Checklist",
    "A practical overview of documents commonly requested during a home-loan journey.",
  ],
  [
    "Business Loan vs Working Capital",
    "Understand the difference between long-term business funding and working-capital requirements.",
  ],
  [
    "Understanding Loan Against Property",
    "Learn about broad factors involved in property-backed financing.",
  ],
];
export default function Page() {
  return (
    <section className="grid-bg py-20">
      <div className="container">
        <div className="max-w-3xl">
          <div className="eyebrow">Resources</div>
          <h1 className="section-title mt-3">
            Clear financial information for better decisions.
          </h1>
          <p className="section-copy mt-5">
            Educational content should be expanded over time with accurate,
            original and useful information. It should never promise approval or
            override lender policies.
          </p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {posts.map(([t, d]) => (
            <article className="rounded-3xl border p-7" key={t}>
              <div className="text-xs font-bold uppercase tracking-[.12em] text-[#f1592c]">
                Financial Guide
              </div>
              <h2 className="mt-4 text-2xl font-extrabold text-[#081c35]">
                {t}
              </h2>
              <p className="mt-4 leading-7 text-slate-600">{d}</p>
              <Link
                href="/contact-us"
                className="mt-6 inline-block font-bold text-[#0b57d0]"
              >
                Discuss your requirement →
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
