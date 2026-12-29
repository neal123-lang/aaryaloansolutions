import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Building2,
  CheckCircle2,
  Compass,
  Handshake,
  Landmark,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { NetworkSection } from "@/components/home/NetworkSection";

export const metadata: Metadata = {
  title: "Banking & Financial Network",
  description:
    "Learn how Aarya Loans Solution approaches banking and financial institution networks to help individuals and businesses explore relevant loan options across India.",
  alternates: {
    canonical: "https://www.aaryaloans.com/partner-network",
  },
  openGraph: {
    title: "Banking & Financial Network | Aarya Loans Solution",
    description:
      "Discover Aarya Loans Solution's requirement-led approach to exploring financing options through banks and financial institutions.",
    url: "https://www.aaryaloans.com/partner-network",
    siteName: "Aarya Loans Solution",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Banking & Financial Network | Aarya Loans Solution",
    description:
      "Explore Aarya Loans Solution's approach to banking and financial institution networks.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const principles = [
  {
    icon: Compass,
    number: "01",
    title: "Requirement-led guidance",
    description:
      "We begin by understanding your financial needs and the type of financing you are exploring.",
  },
  {
    icon: ShieldCheck,
    number: "02",
    title: "Transparent communication",
    description:
      "We aim to explain the enquiry process, documentation requirements and relevant next steps clearly.",
  },
  {
    icon: Building2,
    number: "03",
    title: "Lender-led decisions",
    description:
      "Eligibility, pricing, terms and final approval remain subject to the relevant lender's policies and assessment.",
  },
];

export default function Page() {
  return (
    <main className="overflow-hidden bg-white">
      {/* Premium hero */}
      <section className="relative isolate overflow-hidden bg-[#071526] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
        >
          <div className="absolute -right-24 -top-32 h-[420px] w-[420px] rounded-full bg-blue-500/15 blur-[110px]" />
          <div className="absolute -bottom-40 left-[12%] h-[350px] w-[350px] rounded-full bg-orange-500/10 blur-[100px]" />

          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)",
              backgroundSize: "52px 52px",
            }}
          />
        </div>

        <div className="container relative mx-auto px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            {/* Hero copy */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-sm font-semibold text-blue-100">
                <span className="h-2 w-2 rounded-full bg-[#f1592c]" />
                Banking &amp; Finance Network
              </div>

              <h1 className="mt-7 max-w-3xl text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
                Exploring India's{" "}
                <span className="text-[#ff9a68]">
                  Banking & Financial Network.
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                Aarya Loans Solution helps individuals and businesses explore
                relevant financing possibilities through a requirement-led
                approach to banks and financial institutions. We focus on
                transparent communication, relevant information and lender-led
                assessments.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  href="/contact-us"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#f1592c] px-6 py-3 font-semibold text-white shadow-lg shadow-orange-950/20 transition hover:-translate-y-0.5 hover:bg-[#dc4820]"
                >
                  Discuss your requirements
                  <ArrowRight size={18} />
                </Link>

                <a
                  href="#network"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/[0.04] px-6 py-3 font-semibold text-white transition hover:bg-white/10"
                >
                  Explore the network
                  <ArrowDown size={17} />
                </a>
              </div>

              <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-sm text-slate-300">
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-[#ff9a68]" />
                  Clear communication
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-[#ff9a68]" />
                  Requirement-led approach
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-[#ff9a68]" />
                  Lender-led assessment
                </span>
              </div>
            </div>

            {/* Decorative finance visual built with code */}
            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              <div className="absolute -inset-5 rounded-[2rem] bg-blue-400/10 blur-2xl" />

              <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-white/[0.06] p-5 shadow-2xl backdrop-blur-md sm:p-7">
                <div className="flex items-center justify-between border-b border-white/10 pb-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-200">
                      Financial landscape
                    </p>
                    <h2 className="mt-2 text-xl font-bold text-white">
                      Explore your options
                    </h2>
                  </div>

                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f1592c]/15 text-[#ff9a68]">
                    <Landmark size={25} />
                  </div>
                </div>

                <div className="relative py-7">
                  <div className="absolute bottom-10 left-1/2 top-10 w-px -translate-x-1/2 bg-gradient-to-b from-blue-300/60 via-white/20 to-orange-300/60" />

                  <div className="relative flex items-center gap-4 rounded-2xl border border-white/10 bg-[#102640] p-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-400/15 text-blue-200">
                      <Compass size={23} />
                    </div>
                    <div>
                      <p className="font-semibold text-white">
                        Understand your needs
                      </p>
                      <p className="mt-1 text-sm text-slate-400">
                        Your financial requirements
                      </p>
                    </div>
                  </div>

                  <div className="relative mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#183454] text-blue-200">
                    <ArrowDown size={17} />
                  </div>

                  <div className="relative flex items-center gap-4 rounded-2xl border border-white/10 bg-[#102640] p-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-400/15 text-[#ffb18d]">
                      <Handshake size={23} />
                    </div>
                    <div>
                      <p className="font-semibold text-white">
                        Explore relevant options
                      </p>
                      <p className="mt-1 text-sm text-slate-400">
                        Information and next steps
                      </p>
                    </div>
                  </div>

                  <div className="relative mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#183454] text-blue-200">
                    <ArrowDown size={17} />
                  </div>

                  <div className="relative flex items-center gap-4 rounded-2xl border border-white/10 bg-[#102640] p-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-200">
                      <ShieldCheck size={23} />
                    </div>
                    <div>
                      <p className="font-semibold text-white">
                        Review lender requirements
                      </p>
                      <p className="mt-1 text-sm text-slate-400">
                        Assessment by the relevant lender
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                  <div className="flex items-start gap-3">
                    <Sparkles
                      size={18}
                      className="mt-0.5 shrink-0 text-[#ff9a68]"
                    />
                    <p className="text-xs leading-6 text-slate-300">
                      A structured enquiry process can help you understand
                      potential options. Financing remains subject to lender
                      eligibility checks and approval.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="absolute bottom-0 right-0 h-1 w-1/3 bg-gradient-to-l from-[#f1592c] via-blue-500 to-transparent"
        />
      </section>

      {/* Principles */}
      <section className="bg-[#f7f9fc] py-16 sm:py-20">
        <div className="container mx-auto px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#e6532a]">
              Our approach
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#081c35] sm:text-4xl">
              Clarity at every stage
            </h2>

            <p className="mt-4 text-base leading-7 text-slate-600">
              A considered approach to financial enquiries starts with
              understanding, transparent information and realistic expectations.
            </p>
          </div>

          <div className="mt-11 grid gap-5 md:grid-cols-3">
            {principles.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.number}
                  className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-950/[0.05] sm:p-8"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-[#1555b8] transition group-hover:bg-[#1555b8] group-hover:text-white">
                      <Icon size={23} />
                    </div>

                    <span className="text-sm font-bold tracking-widest text-slate-300">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-[#081c35]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Existing network component */}
      <div id="network" className="scroll-mt-24">
        <NetworkSection />
      </div>

      {/* Compliance and CTA */}
      <section className="bg-white py-14 sm:py-16">
        <div className="container mx-auto px-5 sm:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-[#081c35] px-6 py-9 text-white sm:px-10 sm:py-11 lg:flex lg:items-center lg:justify-between lg:gap-8">
            <div
              aria-hidden="true"
              className="absolute -right-16 -top-24 h-64 w-64 rounded-full border-[36px] border-white/[0.04]"
            />

            <div className="relative max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#ff9a68]">
                Start a conversation
              </p>

              <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                Let&apos;s understand your requirements.
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-300 sm:text-base">
                Contact our team to discuss the type of financing you are
                considering and the information you may need to prepare.
              </p>
            </div>

            <div className="relative mt-6 shrink-0 lg:mt-0">
              <Link
                href="/contact-us"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#f1592c] px-6 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#dc4820]"
              >
                Contact our team
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          <p className="mx-auto mt-7 max-w-4xl text-center text-xs leading-6 text-slate-500">
            References to banks and financial institutions are for general
            informational purposes. Their inclusion does not, by itself,
            establish a partnership, endorsement or authorisation. Any financing
            is subject to the relevant lender&apos;s policies, eligibility
            criteria, terms and final approval. Use institutional logos only
            where their use and any relevant relationship have been verified.
          </p>
        </div>
      </section>
    </main>
  );
}
