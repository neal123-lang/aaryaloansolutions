import Link from "next/link";
import {
  UserRound,
  House,
  Building2,
  BriefcaseBusiness,
  WalletCards,
  CarFront,
  GraduationCap,
  CreditCard,
  ArrowUpRight,
} from "lucide-react";
const items = [
  [
    "Personal Loan",
    "personal-loan",
    "Personal financing for eligible salaried and self-employed customers.",
    UserRound,
  ],
  [
    "Home Loan",
    "home-loan",
    "Financing support for purchase, construction, renovation and balance transfer.",
    House,
  ],
  [
    "Loan Against Property",
    "loan-against-property",
    "Property-backed financing for eligible residential and commercial assets.",
    Building2,
  ],
  [
    "Business Loan",
    "business-loan",
    "Funding options for business growth, expansion, machinery and other requirements.",
    BriefcaseBusiness,
  ],
  [
    "Working Capital",
    "working-capital-finance",
    "Solutions for inventory, vendor payments, cash flow and operating requirements.",
    WalletCards,
  ],
  [
    "New Car Loan",
    "new-car-loan",
    "Explore financing options for eligible new vehicle purchases.",
    CarFront,
  ],
  [
    "Used Car Loan",
    "used-car-loan",
    "Pre-owned vehicle financing and applicable balance-transfer options.",
    CarFront,
  ],
  [
    "Education Loan",
    "education-loan",
    "Domestic and overseas education financing options based on profile and lender policy.",
    GraduationCap,
  ],
  [
    "Credit Cards",
    "credit-cards",
    "Explore multiple card options subject to issuer eligibility and approval.",
    CreditCard,
  ],
] as const;
export function LoanProducts() {
  return (
    <section className="grid-bg py-24">
      <div className="container">
        <div className="max-w-3xl">
          <div className="eyebrow">Our Financial Solutions</div>
          <h2 className="section-title mt-3">
            The right financial category for the requirement in front of you.
          </h2>
          <p className="section-copy mt-5">
            Explore multiple loan and financial product categories from one
            platform. Actual product availability, eligibility and final
            sanction depend on the relevant financial institution.
          </p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(([title, slug, desc, Icon]) => (
            <Link
              href={`/loan-products/${slug}`}
              key={slug}
              className="group rounded-3xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-premium"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f8f2e4] text-[#f1592c]">
                <Icon size={24} />
              </div>
              <h3 className="mt-6 text-xl font-extrabold text-[#081c35]">
                {title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-500">{desc}</p>
              <div className="mt-3 flex items-center gap-2 text-sm font-bold text-[#0b57d0]">
                Explore product <ArrowUpRight size={16} />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
