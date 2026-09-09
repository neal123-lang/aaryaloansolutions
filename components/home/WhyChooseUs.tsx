import { CheckCircle2 } from "lucide-react";
const points = [
  "Multiple Banks & NBFCs",
  "PAN-India Loan Assistance",
  "Multiple Loan Products Under One Platform",
  "Assistance for Salaried & Self-Employed Customers",
  "Business & Working Capital Solutions",
  "Balance Transfer & Top-Up Options",
  "End-to-End Documentation & Processing Assistance",
  "Suitable Lender Matching Based on Customer Profile",
];
export function WhyChooseUs() {
  return (
    <section className="bg-[#081c35] py-24 text-white">
      <div className="container grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <div className="eyebrow !text-[#f1592c]">Why Aarya</div>
          <h2 className="mt-4 text-4xl font-black leading-tight">
            Built around requirements, not one single product.
          </h2>
          <p className="mt-6 leading-8 text-slate-300">
            Aarya Loans Solution is positioned to help customers understand
            suitable financing categories and navigate the documentation and
            application journey.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {points.map((x) => (
            <div className="glass rounded-2xl p-5" key={x}>
              <CheckCircle2 className="text-[#f1592c]" size={20} />
              <p className="mt-4 font-semibold">{x}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
