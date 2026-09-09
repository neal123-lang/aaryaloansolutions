const steps = [
  [
    "01",
    "Tell us your requirement",
    "Choose the financial product and share basic profile details.",
  ],
  [
    "02",
    "Initial profile review",
    "We understand the broad requirement and relevant eligibility factors.",
  ],
  [
    "03",
    "Explore suitable options",
    "Available options can be discussed based on profile, product and applicable arrangements.",
  ],
  [
    "04",
    "Documentation & processing support",
    "Receive assistance through the next stages of the application process.",
  ],
];
export function HowItWorks() {
  return (
    <section className="grid-bg py-24">
      <div className="container">
        <div className="text-center">
          <div className="eyebrow">How It Works</div>
          <h2 className="section-title mt-3">
            A simpler route from enquiry to the next step.
          </h2>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {steps.map(([n, t, d]) => (
            <div className="rounded-3xl border border-slate-200 p-7" key={n}>
              <div className="text-4xl font-black text-[#f1592c]">{n}</div>
              <h3 className="mt-4 text-lg font-extrabold text-[#081c35]">
                {t}
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-500">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
