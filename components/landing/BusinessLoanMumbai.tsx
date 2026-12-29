
"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Building2,
  BriefcaseBusiness,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock3,
  FileCheck2,
  IndianRupee,
  Landmark,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Wallet,
  Users,
  Factory,
} from "lucide-react";

const WHATSAPP_NUMBER = "918977604177";

const services = [
  {
    icon: TrendingUp,
    title: "Business Expansion Finance",
    text: "Explore funding options for expanding operations, entering new markets or growing your business.",
  },
  {
    icon: Wallet,
    title: "Working Capital Finance",
    text: "Understand potential finance options for managing day-to-day business expenses and cash flow requirements.",
  },
  {
    icon: Building2,
    title: "MSME & SME Business Loans",
    text: "Explore funding solutions for eligible small and medium-sized businesses.",
  },
  {
    icon: Factory,
    title: "Machinery & Equipment Finance",
    text: "Discuss finance requirements for business equipment, machinery and operational assets.",
  },
];

const advantages = [
  {
    icon: BriefcaseBusiness,
    title: "Business-focused guidance",
    text: "Discuss your funding requirement with a team that understands different business needs.",
  },
  {
    icon: FileCheck2,
    title: "Documentation assistance",
    text: "Understand common financial and business documents that lenders may require.",
  },
  {
    icon: ShieldCheck,
    title: "Informed financial decisions",
    text: "Review the relevant terms, eligibility criteria and repayment obligations before proceeding.",
  },
];

const process = [
  {
    number: "01",
    title: "Tell us about your business",
    text: "Share your business type, location and approximate funding requirement.",
  },
  {
    number: "02",
    title: "Discuss finance options",
    text: "Understand possible business loan options based on your requirements and profile.",
  },
  {
    number: "03",
    title: "Prepare your documents",
    text: "Review the documentation required by the relevant lender.",
  },
  {
    number: "04",
    title: "Lender assessment",
    text: "The lender evaluates your application and communicates the final decision.",
  },
];

const faqs = [
  {
    question: "How can I apply for a business loan in Mumbai?",
    answer:
      "You can submit the enquiry form on this page or contact Aarya Loans Solution through WhatsApp. Share your business details and funding requirement to begin the enquiry process.",
  },
  {
    question: "Who can apply for a business loan?",
    answer:
      "Depending on the lender, eligible applicants may include proprietorships, partnerships, LLPs, private limited companies, self-employed individuals and other registered business entities.",
  },
  {
    question: "What types of business loans are available?",
    answer:
      "Depending on the lender and applicant profile, options may include working capital finance, business expansion loans, MSME loans, equipment finance and other business funding products.",
  },
  {
    question: "What documents are required for a business loan?",
    answer:
      "Common documents may include PAN, identity and address proof, business registration documents, bank statements, GST returns, income tax returns and financial statements. Requirements vary by lender.",
  },
  {
    question: "Can a small business apply for a business loan?",
    answer:
      "Small businesses may be eligible to apply, subject to the lender's business vintage, turnover, income, credit profile and other eligibility requirements.",
  },
  {
    question: "Can I get a business loan for working capital?",
    answer:
      "Working capital finance may be available through selected lenders to eligible businesses. The product, amount and terms depend on the business profile and lender assessment.",
  },
  {
    question: "Is business loan approval guaranteed?",
    answer:
      "No. All applications are subject to the lender's eligibility criteria, verification, underwriting and final approval. Submitting an enquiry does not guarantee approval.",
  },
];

export default function BusinessLoanMumbai() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    business: "",
    amount: "",
    turnover: "",
    city: "Mumbai",
  });

  const [consent, setConsent] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const updateField = (field: string, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const submitEnquiry = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!consent) return;

    const message = [
      "Hello Aarya Loans Solution, I would like to enquire about a Business Loan in Mumbai.",
      "",
      `Name: ${form.name}`,
      `Mobile: ${form.phone}`,
      `Business type: ${form.business}`,
      `Required loan amount: ${form.amount}`,
      `Annual turnover: ${form.turnover}`,
      `City: ${form.city}`,
    ].join("\n");

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <main className="overflow-hidden bg-white text-[#10213D]">

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#07172F]">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -right-40 -top-40 h-[600px] w-[600px] rounded-full bg-blue-500/20 blur-[120px]" />
          <div className="absolute -bottom-64 left-1/4 h-[500px] w-[500px] rounded-full bg-cyan-400/10 blur-[120px]" />
          <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,.3)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.3)_1px,transparent_1px)] [background-size:64px_64px]" />
        </div>

        <div className="container mx-auto grid items-center gap-14 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-20 lg:grid-cols-[1.05fr_.95fr] lg:pb-28 lg:pt-24">

          <div className="relative z-10">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-4 py-2 text-xs font-semibold tracking-[0.16em] text-blue-100">
              <span className="h-2 w-2 rounded-full bg-cyan-300" />
              BUSINESS FINANCE SOLUTIONS · MUMBAI
            </div>

            <h1 className="max-w-3xl text-[42px] font-semibold leading-[1.12] tracking-[-0.045em] text-white sm:text-5xl lg:text-[66px]">
              Power your business.
              <span className="block bg-gradient-to-r from-[#8CCBFF] via-white to-[#A6D7FF] bg-clip-text text-transparent">
                Plan your next move.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Looking for a business loan in Mumbai? Explore business finance
              options for working capital, expansion, equipment and operational
              requirements with Aarya Loans Solution.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a
                href="#business-enquiry"
                className="group inline-flex items-center justify-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-bold text-[#0A2143] shadow-xl transition hover:-translate-y-1 hover:bg-blue-50"
              >
                Explore Business Finance
                <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello, I would like to enquire about a business loan in Mumbai.")}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Us
              </a>
            </div>

            <div className="mt-12 grid max-w-xl grid-cols-3 gap-5 border-t border-white/15 pt-8">
              <div>
                <p className="text-sm font-semibold text-white sm:text-base">Working Capital</p>
                <p className="mt-1 text-xs leading-5 text-slate-400">Business cash flow</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-white sm:text-base">Expansion</p>
                <p className="mt-1 text-xs leading-5 text-slate-400">Growth requirements</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-white sm:text-base">Equipment</p>
                <p className="mt-1 text-xs leading-5 text-slate-400">Business assets</p>
              </div>
            </div>
          </div>

          {/* ENQUIRY FORM */}
          <div id="business-enquiry" className="relative scroll-mt-8">
            <div className="absolute -inset-4 rounded-[34px] bg-gradient-to-br from-blue-400/20 to-cyan-300/5 blur-2xl" />

            <div className="relative rounded-[28px] border border-white/70 bg-white p-6 shadow-[0_30px_100px_rgba(0,0,0,.3)] sm:p-9">
              <div className="mb-7">
                <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.13em] text-blue-700">
                  <Sparkles className="h-3.5 w-3.5" />
                  Business loan enquiry
                </div>

                <h2 className="text-2xl font-bold tracking-tight text-[#10213D] sm:text-3xl">
                  Tell us about your business.
                </h2>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Share a few details to begin your business finance enquiry.
                </p>
              </div>

              <form onSubmit={submitEnquiry} className="space-y-4">

                <div>
                  <label className="mb-2 block text-xs font-bold text-slate-700">
                    Full name
                  </label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    placeholder="Enter your full name"
                    className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold text-slate-700">
                    Mobile number
                  </label>
                  <div className="flex h-12 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 transition focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10">
                    <span className="flex items-center border-r border-slate-200 px-4 text-sm font-semibold text-slate-600">
                      +91
                    </span>
                    <input
                      required
                      type="tel"
                      inputMode="numeric"
                      pattern="[6-9][0-9]{9}"
                      maxLength={10}
                      value={form.phone}
                      onChange={(e) =>
                        updateField("phone", e.target.value.replace(/\D/g, ""))
                      }
                      placeholder="10-digit mobile number"
                      className="min-w-0 flex-1 bg-transparent px-4 text-sm text-slate-800 outline-none placeholder:text-slate-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold text-slate-700">
                    Business type
                  </label>
                  <div className="relative">
                    <Building2 className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <select
                      required
                      value={form.business}
                      onChange={(e) => updateField("business", e.target.value)}
                      className="h-12 w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-10 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                    >
                      <option value="">Select business type</option>
                      <option value="Proprietorship">Proprietorship</option>
                      <option value="Partnership">Partnership</option>
                      <option value="Private Limited Company">Private Limited Company</option>
                      <option value="LLP">LLP</option>
                      <option value="MSME / Small Business">MSME / Small Business</option>
                      <option value="Other">Other</option>
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold text-slate-700">
                    Required loan amount
                  </label>
                  <div className="relative">
                    <IndianRupee className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <select
                      required
                      value={form.amount}
                      onChange={(e) => updateField("amount", e.target.value)}
                      className="h-12 w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-10 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                    >
                      <option value="">Select loan amount</option>
                      <option value="Below ₹5 lakh">Below ₹5 lakh</option>
                      <option value="₹5 lakh – ₹10 lakh">₹5 lakh – ₹10 lakh</option>
                      <option value="₹10 lakh – ₹25 lakh">₹10 lakh – ₹25 lakh</option>
                      <option value="₹25 lakh – ₹50 lakh">₹25 lakh – ₹50 lakh</option>
                      <option value="₹50 lakh – ₹1 crore">₹50 lakh – ₹1 crore</option>
                      <option value="Above ₹1 crore">Above ₹1 crore</option>
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold text-slate-700">
                    Approximate annual business turnover
                  </label>
                  <div className="relative">
                    <IndianRupee className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <select
                      required
                      value={form.turnover}
                      onChange={(e) => updateField("turnover", e.target.value)}
                      className="h-12 w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-10 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                    >
                      <option value="">Select annual turnover</option>
                      <option value="Below ₹10 lakh">Below ₹10 lakh</option>
                      <option value="₹10 lakh – ₹25 lakh">₹10 lakh – ₹25 lakh</option>
                      <option value="₹25 lakh – ₹50 lakh">₹25 lakh – ₹50 lakh</option>
                      <option value="₹50 lakh – ₹1 crore">₹50 lakh – ₹1 crore</option>
                      <option value="₹1 crore – ₹5 crore">₹1 crore – ₹5 crore</option>
                      <option value="Above ₹5 crore">Above ₹5 crore</option>
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  </div>
                </div>

                <label className="flex cursor-pointer items-start gap-3 text-xs leading-5 text-slate-500">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-1 h-4 w-4 shrink-0 accent-blue-700"
                  />
                  <span>
                    I agree to be contacted by Aarya Loans Solution regarding
                    my business loan enquiry. I understand that submitting
                    this form does not guarantee loan approval.
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={!consent}
                  className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#1455B8] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-blue-900/20 transition hover:-translate-y-0.5 hover:bg-[#0D469E] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Submit Business Loan Enquiry
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </button>

                <p className="text-center text-[10px] leading-5 text-slate-400">
                  Your enquiry will open WhatsApp with the details you provided.
                  Please avoid sharing sensitive financial information here.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE INTRO */}
      <section className="container py-20 sm:py-28">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
              Business loans in Mumbai
            </p>

            <h2 className="mt-5 max-w-xl text-3xl font-semibold leading-tight tracking-[-0.035em] text-[#10213D] sm:text-5xl">
              The right financial support can help businesses move forward.
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-500">
              From established companies to growing small businesses, access
              to suitable business finance can play an important role in
              managing operations and pursuing new opportunities.
            </p>

            <p className="mt-4 max-w-xl text-base leading-8 text-slate-500">
              Aarya Loans Solution helps businesses in Mumbai explore
              financing requirements and understand potential loan options
              based on their business profile and lender eligibility.
            </p>

            <a
              href="#business-enquiry"
              className="mt-8 inline-flex items-center gap-3 text-sm font-bold text-blue-700 transition hover:gap-5"
            >
              Discuss your business funding requirement
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="relative">
            <div className="absolute -left-8 -top-8 h-40 w-40 rounded-full bg-blue-100/70 blur-3xl" />
            <div className="relative overflow-hidden rounded-[30px] bg-[#0B2345] p-8 text-white sm:p-10">
              <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-white/10" />
              <div className="absolute -right-6 -top-6 h-44 w-44 rounded-full border border-white/10" />

              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-cyan-200">
                  <Landmark className="h-7 w-7" />
                </div>

                <p className="mt-12 text-sm font-medium text-blue-200">
                  Business finance, made clearer
                </p>

                <h3 className="mt-3 max-w-sm text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                  Understand your funding options before you move ahead.
                </h3>

                <div className="mt-10 space-y-4">
                  {[
                    "Understand your business finance requirement",
                    "Explore relevant lender options",
                    "Review documentation and repayment terms",
                  ].map((text) => (
                    <div key={text} className="flex items-center gap-3">
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-cyan-300" />
                      <span className="text-sm text-slate-200">{text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LOAN TYPES */}
      <section className="bg-[#F5F8FD] px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="mx-auto container">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
              Business finance solutions
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] text-[#10213D] sm:text-5xl">
              Finance options for different business needs.
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-500 sm:text-base">
              Explore different types of business funding in Mumbai, subject
              to lender availability and eligibility criteria.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {services.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group rounded-[24px] border border-slate-200/80 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_24px_60px_rgba(20,65,130,.09)] sm:p-9"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF2FF] text-blue-700 transition group-hover:bg-blue-700 group-hover:text-white">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="text-xs font-bold tracking-[0.16em] text-slate-300">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-8 text-xl font-bold text-[#10213D]">
                    {item.title}
                  </h3>

                  <p className="mt-3 max-w-lg text-sm leading-7 text-slate-500">
                    {item.text}
                  </p>

                  <a
                    href="#business-enquiry"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-blue-700 transition group-hover:gap-4"
                  >
                    Enquire now
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY AARYA */}
      <section className="container py-20 sm:py-28">
        <div className="mx-auto">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
              Why Aarya Loans Solution
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] text-[#10213D] sm:text-5xl">
              Guidance that starts with understanding your business.
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-500 sm:text-base">
              Every business has different funding needs. Start with a
              conversation about yours.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {advantages.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-[24px] border border-slate-200 bg-white p-8 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-900/5"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                    <Icon className="h-6 w-6" />
                  </div>

                  <p className="mt-8 text-xs font-bold tracking-[0.16em] text-blue-700">
                    0{index + 1}
                  </p>

                  <h3 className="mt-3 text-xl font-bold text-[#10213D]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BUSINESS PROFILE */}
      <section className="bg-[#07172F] py-20 text-white sm:py-24">
        <div className="mx-auto grid container gap-14 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
              Business loan eligibility
            </p>

            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.035em] sm:text-5xl">
              Understand what lenders may evaluate.
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300">
              Business loan eligibility varies across financial institutions.
              Lenders may consider your business performance, financial
              records and repayment capacity before making a decision.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              "Business vintage and operating history",
              "Annual turnover and profitability",
              "Banking and cash flow records",
              "Credit history and repayment behaviour",
              "Business registration and legal structure",
              "Existing financial obligations",
            ].map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.05] p-5"
              >
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300" />
                <span className="text-sm leading-6 text-slate-200">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DOCUMENTATION */}
      <section className=" py-20 sm:py-24 ">
        <div className="mx-auto container">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
              Business loan documents
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] text-[#10213D] sm:text-5xl">
              Documentation to help prepare your application.
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-500 sm:text-base">
              The exact documents depend on the applicant, business structure
              and selected lender.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: BadgeCheck,
                title: "KYC documents",
                text: "PAN, identity proof and address proof of the applicant.",
              },
              {
                icon: Building2,
                title: "Business documents",
                text: "Business registration, GST and other applicable records.",
              },
              {
                icon: Wallet,
                title: "Bank statements",
                text: "Business and/or personal bank statements as requested.",
              },
              {
                icon: FileCheck2,
                title: "Financial records",
                text: "ITR, financial statements and other income records.",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6"
                >
                  <Icon className="h-6 w-6 text-blue-700" />

                  <h3 className="mt-5 font-bold text-[#10213D]">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-[#F5F8FD] py-20 sm:py-24 ">
        <div className="mx-auto container">
          <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
                How it works
              </p>

              <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.035em] text-[#10213D] sm:text-5xl">
                From enquiry to lender assessment.
              </h2>

              <p className="mt-6 text-base leading-8 text-slate-500">
                A structured process helps you understand the next steps
                involved in exploring business finance.
              </p>

              <a
                href="#business-enquiry"
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#1455B8] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#0D469E]"
              >
                Start Your Enquiry
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="space-y-0">
              {process.map((step, index) => (
                <div
                  key={step.number}
                  className="relative flex gap-6 pb-10 last:pb-0"
                >
                  {index !== process.length - 1 && (
                    <div className="absolute left-[23px] top-14 h-[calc(100%-42px)] w-px bg-gradient-to-b from-blue-300 to-slate-100" />
                  )}

                  <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-blue-100 bg-white text-sm font-bold text-blue-700">
                    {step.number}
                  </div>

                  <div className="pt-1">
                    <h3 className="text-lg font-bold text-[#10213D]">
                      {step.title}
                    </h3>

                    <p className="mt-2 max-w-lg text-sm leading-7 text-slate-500">
                      {step.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MUMBAI LOCAL SEO */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto container text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
            Business finance in Mumbai
          </p>

          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] text-[#10213D] sm:text-5xl">
            Exploring business loans across Mumbai.
          </h2>

          <p className="mt-6 text-sm leading-8 text-slate-500 sm:text-base">
            Businesses across Mumbai have different financial requirements,
            from daily working capital and inventory purchases to machinery,
            equipment and business expansion. If you are looking for a
            business loan in Mumbai, Aarya Loans Solution can help you begin
            an enquiry and understand potential financing options based on
            your business profile.
          </p>

          <p className="mt-4 text-sm leading-8 text-slate-500 sm:text-base">
            Whether your business operates in Andheri, Bandra, Borivali,
            Dadar, Goregaon, Kandivali, Kurla, Lower Parel, Malad, Powai,
            Thane or Navi Mumbai, you can share your business funding
            requirements with our team.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-2">
            {[
              "Andheri",
              "Bandra",
              "Borivali",
              "Dadar",
              "Goregaon",
              "Kandivali",
              "Kurla",
              "Lower Parel",
              "Malad",
              "Powai",
              "Thane",
              "Navi Mumbai",
            ].map((area) => (
              <span
                key={area}
                className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-600"
              >
                {area}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#F5F8FD] py-20 sm:py-24">
        <div className="mx-auto grid container gap-12 lg:grid-cols-[.75fr_1.25fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
              Frequently asked questions
            </p>

            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.035em] text-[#10213D] sm:text-5xl">
              Everything you need to know.
            </h2>

            <p className="mt-6 text-sm leading-7 text-slate-500">
              Common questions about business loans, eligibility,
              documentation and business finance in Mumbai.
            </p>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello, I have a question about business loans in Mumbai.")}`}
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-blue-700"
            >
              Ask us on WhatsApp
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  aria-expanded={openFaq === index}
                  className="flex w-full items-center justify-between gap-5 px-6 py-5 text-left"
                >
                  <span className="text-sm font-bold leading-6 text-[#10213D] sm:text-base">
                    {faq.question}
                  </span>

                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-blue-700 transition-transform ${
                      openFaq === index ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {openFaq === index && (
                  <div className="border-t border-slate-100 px-6 pb-6 pt-4 text-sm leading-7 text-slate-500">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 sm:py-24">
        <div className="relative mx-auto container overflow-hidden rounded-[30px] bg-gradient-to-br from-[#123D7B] via-[#104B9E] to-[#0876B8] py-14 text-center text-white sm:py-20">
          <div className="absolute -right-24 -top-32 h-80 w-80 rounded-full border border-white/10" />
          <div className="absolute -bottom-48 -left-20 h-96 w-96 rounded-full border border-white/10" />

          <div className="relative mx-auto max-w-2xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10">
              <TrendingUp className="h-7 w-7 text-cyan-200" />
            </div>

            <p className="mt-7 text-xs font-bold uppercase tracking-[0.2em] text-blue-100">
              Take the next step
            </p>

            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.035em] sm:text-5xl">
              Your next business milestone starts with a conversation.
            </h2>

            <p className="mt-5 text-sm leading-7 text-blue-100 sm:text-base">
              Tell us about your business funding requirements and explore
              potential business loan options in Mumbai.
            </p>

            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href="#business-enquiry"
                className="inline-flex items-center justify-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-bold text-[#104B9E] transition hover:bg-blue-50"
              >
                Enquire Now
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Aarya Loans Solution, I would like to discuss a business loan in Mumbai.")}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 px-7 py-4 text-sm font-bold text-white transition hover:bg-white/10"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

    
    </main>
  );
}
