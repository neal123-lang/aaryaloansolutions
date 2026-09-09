const groups = [
  [
    "Private Sector Banks",
    "HDFC Bank, ICICI Bank, Axis Bank, Kotak Mahindra Bank, YES BANK, IDFC FIRST Bank, Bandhan Bank, IndusInd Bank, DCB Bank, Standard Chartered Bank, AU Small Finance Bank, Utkarsh Small Finance Bank and others.",
  ],
  [
    "Public Sector Banks",
    "Union Bank of India, Canara Bank, Central Bank of India, Bank of Maharashtra, Bank of India and other applicable PSU banking institutions.",
  ],
  [
    "NBFCs & Financial Institutions",
    "L&T Finance, Piramal Finance, Muthoot Finance, SMFG India Credit, InCred Finance, Axis Finance, Aditya Birla Finance, Bajaj Finance, Tata Capital, Cholamandalam Investment & Finance, Poonawalla Fincorp and other applicable institutions.",
  ],
];
export function NetworkSection() {
  return (
    <section className="bg-[#f8fafc] py-24">
      <div className="container">
        <div className="max-w-3xl">
          <div className="eyebrow">Financial Network</div>
          <h2 className="section-title mt-3">
            A broad ecosystem of banking and finance options.
          </h2>
          <p className="section-copy mt-5">
            The website can present institutions and product ecosystems
            carefully without implying that every listed name represents a
            confirmed public partnership. Exact product availability depends on
            applicable arrangements and customer eligibility.
          </p>
        </div>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {groups.map(([title, copy]) => (
            <div
              className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-200"
              key={title}
            >
              <div className="text-sm font-bold uppercase tracking-[.12em] text-[#f1592c]">
                {title}
              </div>
              <p className="mt-3 text-sm leading-7 text-slate-600">{copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
