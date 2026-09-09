export const metadata = { title: "About Aarya Loans Solution" };
export default function Page() {
  return (
    <>
      <section className="bg-[#071526] py-20 text-white">
        <div className="container">
          <div className="eyebrow !text-[#f1592c]">About Us</div>
          <h1 className="mt-4 text-5xl font-black">
            Financial assistance built around customer requirements.
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-300">
            Aarya Loans Solution Pvt. Ltd. is positioned as a PAN-India
            financial solutions platform helping customers explore relevant loan
            and finance categories through applicable banking and financial
            ecosystems.
          </p>
        </div>
      </section>
      <section className="grid-bg py-20">
        <div className="container">
          <h2 className="text-3xl font-black text-[#081c35]">Our approach</h2>
          <p className="mt-5 leading-8 text-slate-600">
            We focus on understanding the customer requirement, identifying
            relevant product categories, supporting documentation and helping
            customers navigate the next stages of the financing process. Actual
            eligibility, pricing and sanction are determined by the respective
            financial institution.
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              [
                "Individuals",
                "Personal, home, vehicle and education requirements",
              ],
              [
                "Professionals",
                "Profile-based financial options for salaried and self-employed customers",
              ],
              [
                "Businesses",
                "Business finance, working capital and property-backed requirements",
              ],
            ].map(([t, d]) => (
              <div className="rounded-3xl border p-6" key={t}>
                <h3 className="font-extrabold text-[#081c35]">{t}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
