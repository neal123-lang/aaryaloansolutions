
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { LoanEnquiryForm } from "@/components/forms/LoanEnquiryForm";
import { site } from "@/lib/site";


export const metadata: Metadata = {
  title: "Contact Aarya Loans Solution | Loan Enquiries Across India",

  description:
    "Contact Aarya Loans Solution for personal, home, business, car and other loan enquiries. Call, email or submit an online enquiry to discuss financing options across India.",

  alternates: {
    canonical: "https://www.aaryaloans.com/contact-us",
  },

  openGraph: {
    title: "Contact Aarya Loans Solution | Loan Enquiries",
    description:
      "Get in touch with Aarya Loans Solution to discuss personal, home, business and other loan requirements. Connect with our team for enquiry assistance across India.",
    url: "https://www.aaryaloans.com/contact-us",
    siteName: "Aarya Loans Solution",
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Contact Aarya Loans Solution",
    description:
      "Contact our team to discuss your loan requirements and explore potential financing options.",
  },

  robots: {
    index: true,
    follow: true,
  },
};


const contactDetails = [
  {
    icon: Phone,
    label: "Call our team",
    value: site.phone,
    href: `tel:${site.phone}`,
    description: "Discuss your loan requirements with our team.",
  },
  {
    icon: Phone,
    label: "Alternate contact",
    value: site.altphone,
    href: `tel:${site.altphone}`,
    description: "Reach us through our alternate contact number.",
  },
  {
    icon: Mail,
    label: "Email us",
    value: site.email,
    href: `mailto:${site.email}`,
    description: "Send us your enquiry or request more information.",
  },
];

export default function Page() {
  return (
    <main className="overflow-hidden bg-white">
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-[#071526] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
        >
          <div className="absolute -right-32 -top-40 h-[440px] w-[440px] rounded-full bg-blue-500/15 blur-[110px]" />
          <div className="absolute -bottom-48 left-[15%] h-[380px] w-[380px] rounded-full bg-orange-500/10 blur-[100px]" />
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
              backgroundSize: "54px 54px",
            }}
          />
        </div>

        <div className="container relative mx-auto px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-sm font-semibold text-blue-100">
              <span className="h-2 w-2 rounded-full bg-orange-400" />
              Contact Aarya Loans Solution
            </div>

            <h1 className="mt-7 max-w-4xl text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
              Let&apos;s discuss your{" "}
              <span className="text-[#ff9a68]">financial goals.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              Tell us what you are planning. Our team can help you understand
              the available loan options and the next steps based on your
              requirements.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#contact-form"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#f1592c] px-6 py-3 font-semibold text-white shadow-lg shadow-orange-950/20 transition hover:-translate-y-0.5 hover:bg-[#dc4820]"
              >
                Send an enquiry
                <ArrowRight size={18} />
              </a>

              <a
                href={`tel:${site.phone}`}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/[0.04] px-6 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                <Phone size={17} />
                Call our team
              </a>
            </div>

            <div className="mt-12 grid max-w-3xl gap-4 border-t border-white/10 pt-7 sm:grid-cols-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-blue-200">
                  <MapPin size={19} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Mumbai office</p>
                  <p className="mt-1 text-xs text-slate-400">
                    Maharashtra, India
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-blue-200">
                  <MessageCircle size={19} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">
                    PAN-India assistance
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Enquiries from across India
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-blue-200">
                  <ShieldCheck size={19} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">
                    Informed decisions
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Clear next-step guidance
                  </p>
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

      {/* Contact and enquiry */}
      <section className="relative bg-[#f7f9fc] py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto px-5 sm:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <div className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.16em] text-[#e6532a]">
              <Sparkles size={16} />
              We&apos;re here to help
            </div>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#081c35] sm:text-4xl">
              How would you like to connect?
            </h2>

            <p className="mt-4 text-base leading-7 text-slate-600">
              Choose a contact option or share your details through the enquiry
              form. Our team can follow up to understand your requirements.
            </p>
          </div>

          <div className="grid items-start gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-10">
            {/* Left contact panel */}
            <aside className="space-y-6">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <h3 className="text-2xl font-bold tracking-tight text-[#081c35]">
                  Contact information
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Have a question about a loan product or the enquiry process?
                  Reach out using the details below.
                </p>

                <div className="mt-7 space-y-4">
                  {contactDetails.map((item) => {
                    const Icon = item.icon;

                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        className="group flex gap-4 rounded-2xl border border-slate-200 p-4 transition duration-200 hover:border-blue-200 hover:bg-blue-50/60"
                      >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#edf3ff] text-[#1555b8] transition group-hover:bg-[#1555b8] group-hover:text-white">
                          <Icon size={21} />
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                            {item.label}
                          </p>
                          <p className="mt-1 break-words text-sm font-bold text-[#081c35] sm:text-base">
                            {item.value}
                          </p>
                          <p className="mt-1 text-xs leading-5 text-slate-500">
                            {item.description}
                          </p>
                        </div>

                        <ArrowRight
                          size={17}
                          className="mt-1 shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-[#1555b8]"
                        />
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* Office address */}
              <div className="rounded-3xl bg-[#081c35] p-6 text-white shadow-xl shadow-blue-950/10 sm:p-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-[#ff9a68]">
                    <MapPin size={21} />
                  </div>
                  <div>
                    <p className="text-lg font-bold">Our office</p>
                    <p className="text-xs text-slate-400">
                      Goregaon West, Mumbai
                    </p>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-7 text-slate-300">
                  Sumit Samarth Arcade, A402D,
                  <br />
                  4th Floor, Aarey Road,
                  <br />
                  Goregaon West, Mumbai – 400104,
                  <br />
                  Maharashtra, India.
                </p>

                <div className="mt-6 flex items-start gap-3 border-t border-white/10 pt-5">
                  <Clock3
                    size={18}
                    className="mt-0.5 shrink-0 text-[#ff9a68]"
                  />
                  <p className="text-xs leading-6 text-slate-400">
                    Please contact our team to confirm availability before
                    planning an office visit.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5">
                <div className="flex items-start gap-3">
                  <ShieldCheck
                    size={20}
                    className="mt-0.5 shrink-0 text-[#1555b8]"
                  />
                  <div>
                    <p className="font-bold text-[#081c35]">
                      Your enquiry, handled thoughtfully
                    </p>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      Share only the information requested in the form. Do not
                      submit passwords, OTPs, PINs or full payment-card details.
                    </p>
                  </div>
                </div>
              </div>
            </aside>

            {/* Enquiry form */}
            <div id="contact-form" className="scroll-mt-28">
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-900/[0.06]">
                <div className="relative overflow-hidden bg-gradient-to-r from-[#081c35] to-[#123b70] px-6 py-7 text-white sm:px-9 sm:py-8">
                  <div
                    aria-hidden="true"
                    className="absolute -right-8 -top-16 h-48 w-48 rounded-full border-[24px] border-white/[0.05]"
                  />

                  <div className="relative flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#ff9a68]">
                      <MessageCircle size={23} />
                    </div>

                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-200">
                        Enquiry form
                      </p>
                      <h3 className="mt-2 text-2xl font-bold sm:text-3xl">
                        Tell us what you need
                      </h3>
                      <p className="mt-2 max-w-lg text-sm leading-6 text-slate-300">
                        Complete the form below so our team can better
                        understand your financial requirements.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-5 sm:p-8 lg:p-9">
                  <LoanEnquiryForm />
                </div>
              </div>

              <p className="mt-4 text-center text-xs leading-6 text-slate-500">
                Submitting an enquiry does not constitute loan approval or a
                commitment to provide finance. Eligibility, terms and final
                approval are determined by the relevant lender.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-white py-14 sm:py-16">
        <div className="container mx-auto px-5 sm:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-[#eef4ff] px-6 py-9 sm:px-10 sm:py-11 lg:flex lg:items-center lg:justify-between lg:gap-8">
            <div
              aria-hidden="true"
              className="absolute -right-16 -top-24 h-64 w-64 rounded-full border-[36px] border-blue-100"
            />

            <div className="relative max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#1555b8]">
                Take the next step
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#081c35] sm:text-3xl">
                Have a financial goal in mind?
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
                Get in touch with Aarya Loans Solution to discuss your
                requirements and explore potential options.
              </p>
            </div>

            <div className="relative mt-6 flex shrink-0 flex-wrap gap-3 lg:mt-0">
              <a
                href={`tel:${site.phone}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#081c35] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#123b70]"
              >
                <Phone size={17} />
                Call us
              </a>

              <Link
                href="/loan-products"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-blue-200 bg-white px-5 py-3 text-sm font-semibold text-[#081c35] transition hover:border-blue-400 hover:bg-blue-50"
              >
                Explore loan products
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
