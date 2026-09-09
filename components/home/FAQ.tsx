const faqs = [
  [
    "Does Aarya Loans Solution guarantee loan approval?",
    "No. Approval, sanction amount, interest rate, tenure and charges are decided by the respective lender after assessment.",
  ],
  [
    "Can salaried and self-employed customers enquire?",
    "Yes. Available products and criteria can vary depending on profile and lender policy.",
  ],
  [
    "Can I explore more than one financial product?",
    "Yes. Your enquiry can be discussed according to your requirement and eligibility factors.",
  ],
  [
    "Are higher-ticket loan amounts guaranteed?",
    "No. Any indicative maximum funding is subject to income, credit assessment, valuation where applicable and final lender sanction.",
  ],
];
export function FAQ() {
  return (
    <section className="grid-bg py-24">
      <div className="container">
        <div className="text-center">
          <div className="eyebrow">Frequently Asked Questions</div>
          <h2 className="section-title mt-3">
            Clear answers before you begin.
          </h2>
        </div>
        <div className="mt-10 grid gap-4">
          {faqs.map(([q, a]) => (
            <details
              className="rounded-2xl border border-slate-200 p-6"
              key={q}
            >
              <summary className="cursor-pointer font-bold text-[#081c35]">
                {q}
              </summary>
              <p className="mt-4 text-sm leading-7 text-slate-600">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
