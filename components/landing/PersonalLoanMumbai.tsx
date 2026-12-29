"use client";

import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Banknote,
  BriefcaseBusiness,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock3,
  FileCheck2,
  IndianRupee,
  Menu,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  UserRound,
  Wallet,
  Zap,
} from "lucide-react";

const WHATSAPP_NUMBER = "918977604177";

const loanHighlights = [
  {
    icon: IndianRupee,
    title: "Flexible loan options",
    text: "Explore loan options based on your financial profile and requirements.",
  },
  {
    icon: Clock3,
    title: "Guided application",
    text: "Get assistance through the enquiry and application process.",
  },
  {
    icon: FileCheck2,
    title: "Documentation support",
    text: "Understand the documents generally required for your application.",
  },
];

const benefits = [
  {
    icon: Wallet,
    title: "Manage planned expenses",
    text: "Explore funding options for travel, education, medical needs, home improvements and other planned expenses.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Support your financial goals",
    text: "Discuss loan options that align with your current needs and repayment capacity.",
  },
  {
    icon: ShieldCheck,
    title: "Guidance at every step",
    text: "Get help understanding eligibility, documentation and the next steps in the process.",
  },
];

const steps = [
  {
    number: "01",
    title: "Share your requirements",
    text: "Tell us how much funding you are looking for and share a few basic details.",
  },
  {
    number: "02",
    title: "Discuss your options",
    text: "Our team can help you understand potential options based on your profile.",
  },
  {
    number: "03",
    title: "Complete your application",
    text: "Proceed with the relevant lender's application and documentation requirements.",
  },
  {
    number: "04",
    title: "Lender review",
    text: "The lender reviews your application and communicates the decision.",
  },
];

const faqs = [
  {
    question: "How can I enquire about a personal loan in Mumbai?",
    answer:
      "Fill in the enquiry form on this page or contact Aarya Loans Solution on WhatsApp. Our team can understand your requirements and guide you through the next steps.",
  },
  {
    question: "Who can apply for a personal loan?",
    answer:
      "Eligibility depends on the lender's criteria. Factors may include age, income, employment profile, credit history and existing financial obligations.",
  },
  {
    question: "What documents are generally required?",
    answer:
      "Depending on the lender and your profile, documents may include PAN, identity and address proof, salary slips or income proof, and bank statements.",
  },
  {
    question: "How much personal loan can I get?",
    answer:
      "The eligible amount depends on the lender's assessment of your income, repayment capacity, credit profile and existing obligations. The final amount is determined by the lender.",
  },
  {
    question: "How long does personal loan approval take?",
    answer:
      "Processing time varies by lender, applicant profile and document verification. An enquiry does not guarantee approval or a particular disbursal timeline.",
  },
  {
    question: "Does submitting an enquiry guarantee loan approval?",
    answer:
      "No. Submitting an enquiry is only the first step. Loan approval, interest rate, amount and terms are subject to the lender's assessment and approval.",
  },
];

export default function PersonalLoanMumbai() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    amount: "",
    employment: "",
    city: "Mumbai",
  });

  const [consent, setConsent] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const updateField = (field: string, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const submitEnquiry = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!consent) return;

    const message = [
      "Hello Aarya Loans Solution, I would like to enquire about a Personal Loan in Mumbai.",
      "",
      `Name: ${form.name}`,
      `Mobile: ${form.phone}`,
      `Loan requirement: ${form.amount}`,
      `Employment: ${form.employment}`,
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

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-20 lg:grid-cols-[1.05fr_.95fr] lg:px-10 lg:pb-28 lg:pt-24">
          <div className="relative z-10">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-4 py-2 text-xs font-semibold tracking-[0.16em] text-blue-100">
              <span className="h-2 w-2 rounded-full bg-cyan-300" />
              PERSONAL LOAN SOLUTIONS · MUMBAI
            </div>

            <h1 className="max-w-3xl text-[42px] font-semibold leading-[1.12] tracking-[-0.045em] text-white sm:text-5xl lg:text-[66px]">
              Your plans deserve
              <span className="block bg-gradient-to-r from-[#8CCBFF] via-white to-[#A6D7FF] bg-clip-text text-transparent">
                financial support.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Exploring a personal loan in Mumbai? Get guidance to understand
              your available options, eligibility requirements and application
              process with Aarya Loans Solution.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a
                href="#loan-enquiry"
                className="group inline-flex items-center justify-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-bold text-[#0A2143] shadow-xl shadow-black/10 transition hover:-translate-y-1 hover:bg-blue-50"
              >
                Check Your Loan Options
                <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  "Hello, I would like to enquire about a personal loan in Mumbai."
                )}`}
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
                <p className="text-2xl font-semibold text-white">01</p>
                <p className="mt-1 text-xs leading-5 text-slate-400">
                  Share your requirement
                </p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-white">02</p>
                <p className="mt-1 text-xs leading-5 text-slate-400">
                  Explore suitable options
                </p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-white">03</p>
                <p className="mt-1 text-xs leading-5 text-slate-400">
                  Proceed with guidance
                </p>
              </div>
            </div>
          </div>

          {/* ENQUIRY CARD */}
          <div id="loan-enquiry" className="relative scroll-mt-8">
            <div className="absolute -inset-4 rounded-[34px] bg-gradient-to-br from-blue-400/20 to-cyan-300/5 blur-2xl" />

            <div className="relative rounded-[28px] border border-white/70 bg-white p-6 shadow-[0_30px_100px_rgba(0,0,0,.3)] sm:p-9">
              <div className="mb-7 flex items-start justify-between gap-4">
                <div>
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.13em] text-blue-700">
                    <Sparkles className="h-3.5 w-3.5" />
                    Personal loan enquiry
                  </div>
                  <h2 className="text-2xl font-bold tracking-tight text-[#10213D] sm:text-3xl">
                    Let's get started.
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    Share a few details. Our team will help you understand the
                    next steps.
                  </p>
                </div>

                <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EDF5FF] text-blue-700 sm:flex">
                  <Banknote className="h-6 w-6" />
                </div>
              </div>

              <form onSubmit={submitEnquiry} className="space-y-5">
                <div>
                  <label className="mb-2 block text-xs font-bold text-slate-700">
                    Full name
                  </label>
                  <div className="relative">
                    <UserRound className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      required
                      value={form.name}
                      onChange={(e) => updateField("name", e.target.value)}
                      placeholder="Enter your full name"
                      className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                    />
                  </div>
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
                      <option value="Below ₹1 lakh">Below ₹1 lakh</option>
                      <option value="₹1 lakh – ₹3 lakh">₹1 lakh – ₹3 lakh</option>
                      <option value="₹3 lakh – ₹5 lakh">₹3 lakh – ₹5 lakh</option>
                      <option value="₹5 lakh – ₹10 lakh">₹5 lakh – ₹10 lakh</option>
                      <option value="₹10 lakh – ₹20 lakh">₹10 lakh – ₹20 lakh</option>
                      <option value="Above ₹20 lakh">Above ₹20 lakh</option>
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold text-slate-700">
                    Employment type
                  </label>
                  <div className="relative">
                    <BriefcaseBusiness className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <select
                      required
                      value={form.employment}
                      onChange={(e) =>
                        updateField("employment", e.target.value)
                      }
                      className="h-12 w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-10 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                    >
                      <option value="">Select employment type</option>
                      <option value="Salaried">Salaried</option>
                      <option value="Self-employed">Self-employed</option>
                      <option value="Business owner">Business owner</option>
                      <option value="Professional">Professional</option>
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
                    my enquiry. I understand that submitting this form does not
                    guarantee loan approval.
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={!consent}
                  className="group flex h-13 w-full items-center justify-center gap-3 rounded-xl bg-[#1455B8] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-blue-900/20 transition hover:-translate-y-0.5 hover:bg-[#0D469E] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Submit Loan Enquiry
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

      {/* TRUST STRIP */}
      <section className="border-b border-slate-100 bg-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-8 sm:grid-cols-3 sm:px-8 lg:px-10">
          {loanHighlights.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#10213D]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    {item.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
              Personal loans in Mumbai
            </p>
            <h2 className="mt-5 max-w-xl text-3xl font-semibold leading-tight tracking-[-0.035em] text-[#10213D] sm:text-5xl">
              Financial decisions deserve a clearer path.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-slate-500">
              Whether you are planning a major expense or managing an
              unexpected requirement, a personal loan may be one option worth
              exploring. Aarya Loans Solution helps you understand the enquiry
              process and the factors that lenders consider.
            </p>
            <p className="mt-4 max-w-xl text-base leading-8 text-slate-500">
              Start with your requirement, review the available possibilities
              and make an informed decision based on the terms offered by the
              lender.
            </p>

            <a
              href="#loan-enquiry"
              className="mt-8 inline-flex items-center gap-3 text-sm font-bold text-blue-700 transition hover:gap-5"
            >
              Discuss your loan requirement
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
                  <Sparkles className="h-7 w-7" />
                </div>
                <p className="mt-12 text-sm font-medium text-blue-200">
                  A more informed way to explore
                </p>
                <h3 className="mt-3 max-w-sm text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                  Understand your options before you decide.
                </h3>
                <div className="mt-10 space-y-4">
                  {[
                    "Discuss your funding requirement",
                    "Understand lender eligibility criteria",
                    "Review applicable terms and conditions",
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

      {/* BENEFITS */}
      <section className="bg-[#F5F8FD] px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
              Why explore a personal loan?
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] text-[#10213D] sm:text-5xl">
              Funding options for life's important moments.
            </h2>
            <p className="mt-5 text-sm leading-7 text-slate-500 sm:text-base">
              Explore whether a personal loan aligns with your financial
              priorities and repayment capacity.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {benefits.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group rounded-[24px] border border-slate-200/80 bg-white p-8 transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-[0_24px_60px_rgba(20,65,130,.09)]"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF2FF] text-blue-700 transition group-hover:bg-blue-700 group-hover:text-white">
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

      {/* PROCESS */}
      <section className="px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
                The process
              </p>
              <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.035em] text-[#10213D] sm:text-5xl">
                Four steps.
                <span className="block text-blue-700">
                  A clearer journey.
                </span>
              </h2>
              <p className="mt-6 text-base leading-8 text-slate-500">
                Begin with a simple enquiry. Understand the options and
                requirements before proceeding with a lender.
              </p>
              <a
                href="#loan-enquiry"
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#1455B8] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#0D469E]"
              >
                Start Your Enquiry
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="space-y-0">
              {steps.map((step, index) => (
                <div
                  key={step.number}
                  className="relative flex gap-6 pb-10 last:pb-0"
                >
                  {index !== steps.length - 1 && (
                    <div className="absolute left-[23px] top-14 h-[calc(100%-42px)] w-px bg-gradient-to-b from-blue-300 to-slate-100" />
                  )}
                  <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-blue-100 bg-blue-50 text-sm font-bold text-blue-700">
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

      {/* ELIGIBILITY */}
      <section className="bg-[#07172F] px-5 py-20 text-white sm:px-8 sm:py-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
              Before you apply
            </p>
            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.035em] sm:text-5xl">
              Know what lenders may look at.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300">
              Every lender has its own eligibility policy. Your profile and
              supporting documents help the lender assess your application.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              "Age and residency criteria",
              "Monthly income and stability",
              "Employment or business profile",
              "Credit history and repayment record",
              "Existing loans and obligations",
              "Identity and income documents",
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

      {/* DOCUMENTS */}
      <section className="px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
              Documentation
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] text-[#10213D] sm:text-5xl">
              Get familiar with the documents.
            </h2>
            <p className="mt-5 text-sm leading-7 text-slate-500 sm:text-base">
              Requirements vary by lender, employment type and applicant
              profile. These are common examples.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: UserRound,
                title: "Identity proof",
                text: "PAN card and other accepted identity documents.",
              },
              {
                icon: FileCheck2,
                title: "Address proof",
                text: "An accepted document confirming your current address.",
              },
              {
                icon: Banknote,
                title: "Income proof",
                text: "Salary slips, income records or business documents, as applicable.",
              },
              {
                icon: Wallet,
                title: "Bank statements",
                text: "Recent bank statements as requested by the lender.",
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

      {/* FAQ */}
      <section className="bg-[#F5F8FD] px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.75fr_1.25fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
              Frequently asked questions
            </p>
            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.035em] text-[#10213D] sm:text-5xl">
              Questions?
              <span className="block text-blue-700">We've got answers.</span>
            </h2>
            <p className="mt-6 text-sm leading-7 text-slate-500">
              Find answers to common questions about personal loan enquiries
              in Mumbai.
            </p>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                "Hello, I have a question about personal loans in Mumbai."
              )}`}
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
                  onClick={() =>
                    setOpenFaq(openFaq === index ? null : index)
                  }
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
      <section className="px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[30px] bg-gradient-to-br from-[#123D7B] via-[#104B9E] to-[#0876B8] px-7 py-14 text-center text-white sm:px-14 sm:py-20">
          <div className="absolute -right-24 -top-32 h-80 w-80 rounded-full border border-white/10" />
          <div className="absolute -bottom-48 -left-20 h-96 w-96 rounded-full border border-white/10" />
          <div className="relative mx-auto max-w-2xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10">
              <Zap className="h-7 w-7 text-cyan-200" />
            </div>
            <p className="mt-7 text-xs font-bold uppercase tracking-[0.2em] text-blue-100">
              Take the first step
            </p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.035em] sm:text-5xl">
              Let's understand your personal loan requirements.
            </h2>
            <p className="mt-5 text-sm leading-7 text-blue-100 sm:text-base">
              Connect with Aarya Loans Solution and explore the next steps for
              your personal loan enquiry in Mumbai.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href="#loan-enquiry"
                className="inline-flex items-center justify-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-bold text-[#104B9E] transition hover:bg-blue-50"
              >
                Enquire Now
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  "Hello Aarya Loans Solution, I would like to discuss a personal loan in Mumbai."
                )}`}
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

      {/* DISCLAIMER */}
      <section className="border-t border-slate-100 px-5 py-7 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <p className="text-[11px] leading-6 text-slate-400">
            Disclaimer: Aarya Loans Solution provides loan-related enquiry
            assistance. Loan products, eligibility, interest rates, charges,
            approval and disbursal are subject to the respective lender's
            policies, verification and final decision. This page does not
            constitute an offer or guarantee of credit. Applicants should
            review all applicable terms and conditions before accepting a
            loan.
          </p>
        </div>
      </section>
    </main>
  );
}