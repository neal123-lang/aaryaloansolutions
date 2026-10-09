
import Image from "next/image";
import {
  ArrowUpRight,
  Landmark,
  ShieldCheck,
  Building2,
} from "lucide-react";

const privateBanks = [
  { name: "HDFC Bank", logo: "/logos/hdfc-bank.svg" },
  { name: "ICICI Bank", logo: "/logos/icici-bank.svg" },
  { name: "Axis Bank", logo: "/logos/axis-bank.svg" },
  { name: "Kotak Mahindra Bank", logo: "/logos/kotak-bank.svg" },
  { name: "YES BANK", logo: "/logos/yes-bank.svg" },
  { name: "IDFC FIRST Bank", logo: "/logos/idfc-first-bank.svg" },
  { name: "Bandhan Bank", logo: "/logos/bandhan-bank.svg" },
  { name: "IndusInd Bank", logo: "/logos/indusind-bank.svg" },
  { name: "DCB Bank", logo: "/logos/dcb-bank.svg" },
  { name: "Standard Chartered", logo: "/logos/standard-chartered.svg" },
  { name: "AU Small Finance Bank", logo: "/logos/au-bank.svg" },
  { name: "Utkarsh Small Finance Bank", logo: "/logos/utkarsh-bank.svg" },
];

const publicBanks = [
  { name: "Union Bank of India", logo: "/logos/union-bank.svg" },
  { name: "Canara Bank", logo: "/logos/canara-bank.svg" },
  { name: "Central Bank of India", logo: "/logos/central-bank.svg" },
  { name: "Bank of Maharashtra", logo: "/logos/bank-of-maharashtra.svg" },
  { name: "Bank of India", logo: "/logos/bank-of-india.svg" },
];

const nbfcPartners = [
  { name: "L&T Finance", logo: "/logos/lt-finance.svg" },
  { name: "Piramal Finance", logo: "/logos/piramal-finance.svg" },
  { name: "Muthoot Finance", logo: "/logos/muthoot-finance.svg" },
  { name: "SMFG India Credit", logo: "/logos/smfg-india-credit.svg" },
  { name: "InCred Finance", logo: "/logos/incred-finance.svg" },
  { name: "Axis Finance", logo: "/logos/axis-finance.svg" },
  { name: "Aditya Birla Finance", logo: "/logos/aditya-birla-finance.svg" },
  { name: "Bajaj Finance", logo: "/logos/bajaj-finance.svg" },
  { name: "Tata Capital", logo: "/logos/tata-capital.svg" },
  {
    name: "Cholamandalam Investment & Finance",
    logo: "/logos/cholamandalam.svg",
  },
  { name: "Poonawalla Fincorp", logo: "/logos/poonawalla-fincorp.svg" },
];

type Institution = {
  name: string;
  logo: string;
};

function LogoCard({ institution }: { institution: Institution }) {
  return (
    <div
      title={institution.name}
      className="group flex h-[94px] w-[190px] shrink-0 items-center justify-center rounded-2xl border border-slate-200/80 bg-white px-6 py-5 shadow-[0_3px_15px_rgba(15,35,65,0.035)] transition-all duration-300 hover:border-blue-200 hover:shadow-[0_10px_28px_rgba(15,35,65,0.09)] sm:w-[210px]"
    >
      <Image
        src={institution.logo}
        alt={institution.name}
        width={160}
        height={54}
        unoptimized
        className="max-h-12 w-full object-contain transition-transform duration-300 group-hover:scale-105"
      />
    </div>
  );
}

function LogoMarquee({
  items,
  direction = "left",
  duration = 40,
}: {
  items: Institution[];
  direction?: "left" | "right";
  duration?: number;
}) {
  // Duplicate the items to create a continuous loop.
  const duplicatedItems = [...items, ...items];

  return (
    <div className="logo-marquee relative overflow-hidden">
      <div
        className={`logo-marquee-track ${
          direction === "right" ? "logo-marquee-reverse" : ""
        }`}
        style={{ animationDuration: `${duration}s` }}
      >
        {duplicatedItems.map((institution, index) => (
          <LogoCard
            key={`${institution.name}-${index}`}
            institution={institution}
          />
        ))}
      </div>
    </div>
  );
}

export function NetworkSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#f7f8fb] py-20 sm:py-24 lg:py-28">
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-blue-100/50 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-orange-100/40 blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2.5 shadow-sm">
            <Landmark className="h-4 w-4 text-[#f1592c]" />

            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#0b57d0] sm:text-xs">
              Financial Network
            </span>
          </div>

          <h2 className="mt-6 text-3xl font-bold leading-tight tracking-[-0.04em] text-[#081c35] sm:text-4xl lg:text-[3.25rem]">
            A wider ecosystem of{" "}
            <span className="text-[#0b57d0]">
              financial possibilities.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            Explore the wider banking and financial services landscape
            through a range of institutions and product categories.
            Availability depends on applicable arrangements and lender
            eligibility criteria.
          </p>
        </div>

        {/* Private sector banks */}
        <div className="mt-14 sm:mt-16">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#0b57d0]">
                <Landmark className="h-5 w-5" />
              </div>

              <div>
                <h3 className="text-base font-bold text-[#081c35] sm:text-lg">
                  Private Sector Banks
                </h3>
                <p className="mt-0.5 text-xs text-slate-500">
                  Banking institutions
                </p>
              </div>
            </div>

            <span className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-500">
              Explore the ecosystem
            </span>
          </div>

          <LogoMarquee items={privateBanks} direction="left" duration={42} />
        </div>

        {/* Public sector banks */}
        <div className="mt-10 sm:mt-12">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-[#f1592c]">
              <Building2 className="h-5 w-5" />
            </div>

            <div>
              <h3 className="text-base font-bold text-[#081c35] sm:text-lg">
                Public Sector Banks
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                Public sector banking institutions
              </p>
            </div>
          </div>

          <LogoMarquee items={publicBanks} direction="right" duration={30} />
        </div>

        {/* NBFCs and financial institutions */}
        <div className="mt-10 sm:mt-12">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#0b57d0]">
              <ShieldCheck className="h-5 w-5" />
            </div>

            <div>
              <h3 className="text-base font-bold text-[#081c35] sm:text-lg">
                NBFCs & Financial Institutions
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                Additional financing categories
              </p>
            </div>
          </div>

          <LogoMarquee items={nbfcPartners} direction="left" duration={45} />
        </div>

        {/* Bottom information panel */}
        <div className="mt-12 flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#0b57d0]">
              <ShieldCheck className="h-5 w-5" />
            </div>

            <div>
              <h3 className="text-sm font-bold text-[#081c35] sm:text-base">
                Looking for a suitable financing option?
              </h3>

              <p className="mt-1 max-w-2xl text-sm leading-6 text-slate-500">
                Share your requirements to explore relevant products and
                understand the next steps.
              </p>
            </div>
          </div>

          <a
            href="/contact-us"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#0b57d0] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#1768e8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:ring-offset-2"
          >
            Contact Our Team
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* Disclaimer */}
        <p className="mx-auto mt-6 max-w-4xl text-center text-xs leading-6 text-slate-500">
          Institution names are shown for general informational purposes
          and do not imply a confirmed partnership, authorization or
          endorsement. Product access depends on applicable arrangements,
          customer eligibility and the institution's policies.
        </p>
      </div>
    </section>
  );
}
