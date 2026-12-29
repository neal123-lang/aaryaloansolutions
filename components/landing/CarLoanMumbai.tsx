
"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Banknote,
  CarFront,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock3,
  FileCheck2,
  IndianRupee,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  UserRound,
  Wallet,
  BriefcaseBusiness,
  Gauge,
  Calculator,
  MapPin,
} from "lucide-react";

const WHATSAPP_NUMBER = "918977604177";

const vehicleTypes = [
  {
    icon: CarFront,
    title: "New Car Loan",
    text: "Explore financing options when purchasing a new car from an authorised dealership, subject to lender and vehicle eligibility.",
    tag: "NEW VEHICLES",
  },
  {
    icon: Gauge,
    title: "Used Car Loan",
    text: "Explore finance for eligible pre-owned vehicles, subject to vehicle age, valuation, condition and lender requirements.",
    tag: "PRE-OWNED VEHICLES",
  },
  {
    icon: Wallet,
    title: "Car Refinance",
    text: "If you already own a financed vehicle, ask about possible refinancing options and whether your circumstances qualify.",
    tag: "EXISTING VEHICLES",
  },
];

const benefits = [
  {
    icon: IndianRupee,
    title: "Understand your financing requirement",
    text: "Explore how the vehicle price, down payment and proposed loan amount may affect your financing needs.",
  },
  {
    icon: FileCheck2,
    title: "Documentation guidance",
    text: "Understand common KYC, income and vehicle documents that lenders may request.",
  },
  {
    icon: ShieldCheck,
    title: "Informed loan decisions",
    text: "Compare applicable interest rates, fees, repayment schedules and lender conditions before proceeding.",
  },
];

const eligibility = [
  "Age and residency requirements",
  "Monthly income and stability",
  "Employment or business profile",
  "Credit history and repayment record",
  "Existing loans and financial commitments",
  "Vehicle type, age and valuation",
];

const documents = [
  {
    icon: UserRound,
    title: "Identity proof",
    text: "PAN card and other identity documents accepted by the lender.",
  },
  {
    icon: MapPin,
    title: "Address proof",
    text: "Accepted documents confirming your residential address.",
  },
  {
    icon: Banknote,
    title: "Income proof",
    text: "Salary slips, income tax returns or other applicable income records.",
  },
  {
    icon: FileCheck2,
    title: "Bank statements",
    text: "Recent bank statements as required by the lender.",
  },
];

const steps = [
  {
    number: "01",
    title: "Share your car loan requirement",
    text: "Tell us whether you are considering a new or used car and the approximate vehicle budget.",
  },
  {
    number: "02",
    title: "Discuss financing options",
    text: "Understand possible financing routes based on your profile and vehicle requirements.",
  },
  {
    number: "03",
    title: "Prepare your documents",
    text: "Review the KYC, income and vehicle documents required by the relevant lender.",
  },
  {
    number: "04",
    title: "Lender assessment",
    text: "The lender evaluates your application, verifies the information and communicates its decision.",
  },
];

const faqs = [
  {
    question: "How can I enquire about a car loan in Mumbai?",
    answer:
      "You can submit the enquiry form on this page or contact Aarya Loans Solution through WhatsApp. Share your vehicle and financing requirements to begin the enquiry process.",
  },
  {
    question: "Can I explore finance for a new car in Mumbai?",
    answer:
      "New car finance options may be available through participating lenders, subject to vehicle eligibility, applicant profile and lender assessment.",
  },
  {
    question: "Can I get a loan for a used car in Mumbai?",
    answer:
      "Used car financing may be available for eligible applicants and vehicles. Lenders may consider the vehicle's age, valuation, condition, ownership documents and applicant's financial profile.",
  },
  {
    question: "What documents are required for a car loan?",
    answer:
      "Commonly requested documents may include PAN, identity proof, address proof, income documents and bank statements. Vehicle-related documents may also be required, particularly for used car finance.",
  },
  {
    question: "What factors affect car loan eligibility?",
    answer:
      "Lenders may consider age, income, employment or business profile, credit history, existing financial obligations, vehicle details and repayment capacity.",
  },
  {
    question: "Can a self-employed person apply for a car loan?",
    answer:
      "Self-employed applicants may be eligible for car finance, depending on the lender's requirements. Income tax returns, bank statements and business or professional records may be requested.",
  },
  {
    question: "Is a down payment required for a car loan?",
    answer:
      "The down payment depends on the lender's financing policy, vehicle price, applicant profile and loan structure. The applicant may need to contribute a portion of the vehicle's cost.",
  },
  {
    question: "How is the car loan EMI calculated?",
    answer:
      "EMI generally depends on the loan principal, applicable interest rate and repayment tenure. Additional charges may apply. Review the lender's repayment schedule before accepting an offer.",
  },
  {
    question: "Does submitting a car loan enquiry guarantee approval?",
    answer:
      "No. An enquiry does not guarantee loan approval, a particular interest rate or disbursal. The final decision is made by the lender after eligibility checks and verification.",
  },
];

export default function CarLoanMumbai() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    vehicle: "",
    budget: "",
    employment: "",
    purchase: "",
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
      "Hello Aarya Loans Solution, I would like to enquire about a Car Loan in Mumbai.",
      "",
      `Name: ${form.name}`,
      `Mobile: ${form.phone}`,
      `Vehicle type: ${form.vehicle}`,
      `Vehicle budget: ${form.budget}`,
      `Employment type: ${form.employment}`,
      `Purchase timeline: ${form.purchase}`,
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
              CAR FINANCE SOLUTIONS · MUMBAI
            </div>

            <h1 className="max-w-3xl text-[42px] font-semibold leading-[1.12] tracking-[-0.045em] text-white sm:text-5xl lg:text-[66px]">
              Your next journey
              <span className="block bg-gradient-to-r from-[#8CCBFF] via-white to-[#A6D7FF] bg-clip-text text-transparent">
                starts with the right finance.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Looking for a car loan in Mumbai? Explore new and used car
              financing options with guidance on eligibility, documentation
              and the application process from Aarya Loans Solution.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a
                href="#car-loan-enquiry"
                className="group inline-flex items-center justify-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-bold text-[#0A2143] shadow-xl transition hover:-translate-y-1 hover:bg-blue-50"
              >
                Explore Car Loan Options
                <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello, I would like to enquire about a car loan in Mumbai.")}`}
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
                <p className="text-sm font-semibold text-white sm:text-base">New Cars</p>
                <p className="mt-1 text-xs leading-5 text-slate-400">Explore new car finance</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-white sm:text-base">Used Cars</p>
                <p className="mt-1 text-xs leading-5 text-slate-400">Explore pre-owned finance</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-white sm:text-base">Guidance</p>
                <p className="mt-1 text-xs leading-5 text-slate-400">Understand the process</p>
              </div>
            </div>
          </div>

          {/* ENQUIRY FORM */}
          <div id="car-loan-enquiry" className="relative scroll-mt-8">
            <div className="absolute -inset-4 rounded-[34px] bg-gradient-to-br from-blue-400/20 to-cyan-300/5 blur-2xl" />

            <div className="relative rounded-[28px] border border-white/70 bg-white p-6 shadow-[0_30px_100px_rgba(0,0,0,.3)] sm:p-9">
              <div className="mb-7">
                <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.13em] text-blue-700">
                  <Sparkles className="h-3.5 w-3.5" />
                  Car loan enquiry
                </div>

                <h2 className="text-2xl font-bold tracking-tight text-[#10213D] sm:text-3xl">
                  Find your financing direction.
                </h2>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Share a few details about your vehicle and financing needs.
                </p>
              </div>

              <form onSubmit={submitEnquiry} className="space-y-4">
                <div>
                  <label className="mb-2 block text-xs font-bold text-slate-700">
                    Full name
                  </label>
                  <input
                    required
                    autoComplete="name"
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
                      autoComplete="tel-national"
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
                    Vehicle requirement
                  </label>
                  <div className="relative">
                    <CarFront className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <select
                      required
                      value={form.vehicle}
                      onChange={(e) => updateField("vehicle", e.target.value)}
                      className="h-12 w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-10 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                    >
                      <option value="">Select vehicle type</option>
                      <option value="New car">New car</option>
                      <option value="Used car">Used car</option>
                      <option value="Car refinance">Car refinance</option>
                      <option value="Not decided yet">Not decided yet</option>
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold text-slate-700">
                    Approximate vehicle budget
                  </label>
                  <div className="relative">
                    <IndianRupee className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <select
                      required
                      value={form.budget}
                      onChange={(e) => updateField("budget", e.target.value)}
                      className="h-12 w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-10 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                    >
                      <option value="">Select vehicle budget</option>
                      <option value="Below ₹5 lakh">Below ₹5 lakh</option>
                      <option value="₹5 lakh – ₹10 lakh">₹5 lakh – ₹10 lakh</option>
                      <option value="₹10 lakh – ₹15 lakh">₹10 lakh – ₹15 lakh</option>
                      <option value="₹15 lakh – ₹25 lakh">₹15 lakh – ₹25 lakh</option>
                      <option value="₹25 lakh – ₹40 lakh">₹25 lakh – ₹40 lakh</option>
                      <option value="Above ₹40 lakh">Above ₹40 lakh</option>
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
                      onChange={(e) => updateField("employment", e.target.value)}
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

                <div>
                  <label className="mb-2 block text-xs font-bold text-slate-700">
                    When are you planning to purchase?
                  </label>
                  <div className="relative">
                    <Clock3 className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <select
                      required
                      value={form.purchase}
                      onChange={(e) => updateField("purchase", e.target.value)}
                      className="h-12 w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-10 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                    >
                      <option value="">Select purchase timeline</option>
                      <option value="Immediately">Immediately</option>
                      <option value="Within 1 month">Within 1 month</option>
                      <option value="Within 3 months">Within 3 months</option>
                      <option value="Within 6 months">Within 6 months</option>
                      <option value="Just exploring options">Just exploring options</option>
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
                    my car loan enquiry. I understand that submitting this
                    enquiry does not guarantee loan approval.
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={!consent}
                  className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#1455B8] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-blue-900/20 transition hover:-translate-y-0.5 hover:bg-[#0D469E] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Submit Car Loan Enquiry
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </button>

                <p className="text-center text-[10px] leading-5 text-slate-400">
                  Your enquiry will open WhatsApp with the details you
                  provided. Please do not share sensitive financial documents
                  through this form.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="border-b border-slate-100 bg-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-8 sm:grid-cols-3 sm:px-8 lg:px-10">
          {[
            {
              icon: BadgeCheck,
              title: "Understand your options",
              text: "Explore financing possibilities based on your requirements.",
            },
            {
              icon: FileCheck2,
              title: "Documentation guidance",
              text: "Get familiar with commonly requested application documents.",
            },
            {
              icon: ShieldCheck,
              title: "Informed decisions",
              text: "Review lender terms and repayment obligations before proceeding.",
            },
          ].map((item) => {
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
              Car finance in Mumbai
            </p>

            <h2 className="mt-5 max-w-xl text-3xl font-semibold leading-tight tracking-[-0.035em] text-[#10213D] sm:text-5xl">
              Make your next car purchase a more informed decision.
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-500">
              Buying a car involves more than choosing the right model. It
              also means understanding the vehicle price, down payment,
              financing amount, repayment tenure and overall cost of
              ownership.
            </p>

            <p className="mt-4 max-w-xl text-base leading-8 text-slate-500">
              If you are exploring a car loan in Mumbai, Aarya Loans Solution
              can help you begin an enquiry and understand the factors that
              lenders may consider when reviewing a vehicle finance
              application.
            </p>

            <a
              href="#car-loan-enquiry"
              className="mt-8 inline-flex items-center gap-3 text-sm font-bold text-blue-700 transition hover:gap-5"
            >
              Discuss your car finance requirement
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
                  <CarFront className="h-7 w-7" />
                </div>

                <p className="mt-12 text-sm font-medium text-blue-200">
                  Your vehicle. Your requirements.
                </p>

                <h3 className="mt-3 max-w-sm text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                  Understand the financing before you take the drive.
                </h3>

                <div className="mt-10 space-y-4">
                  {[
                    "Estimate your vehicle budget",
                    "Understand potential financing options",
                    "Review lender terms and repayment",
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

      {/* VEHICLE FINANCE TYPES */}
      <section className="bg-[#F5F8FD] px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
              Vehicle financing options
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] text-[#10213D] sm:text-5xl">
              Explore car finance for different needs.
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-500 sm:text-base">
              Your vehicle type, budget and financial profile can influence
              which financing products may be relevant.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {vehicleTypes.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group rounded-[24px] border border-slate-200/80 bg-white p-8 transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-[0_24px_60px_rgba(20,65,130,.09)]"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF2FF] text-blue-700 transition group-hover:bg-blue-700 group-hover:text-white">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="text-xs font-bold tracking-[0.12em] text-slate-300">
                      0{index + 1}
                    </span>
                  </div>

                  <p className="mt-7 text-[10px] font-bold tracking-[0.16em] text-blue-700">
                    {item.tag}
                  </p>

                  <h3 className="mt-3 text-xl font-bold text-[#10213D]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {item.text}
                  </p>

                  <a
                    href="#car-loan-enquiry"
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

      {/* WHY PLAN CAREFULLY */}
      <section className="px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
              Plan your car finance
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] text-[#10213D] sm:text-5xl">
              Look beyond the vehicle price.
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-500 sm:text-base">
              Understanding the full cost of a car loan can help you make a
              more informed borrowing decision.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {benefits.map((item, index) => {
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

      {/* EMI PLANNING */}
      <section className="bg-[#07172F] px-5 py-20 text-white sm:px-8 sm:py-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
              Plan your repayment
            </p>

            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.035em] sm:text-5xl">
              Understand your car loan EMI before applying.
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300">
              Your monthly instalment depends on the loan amount, applicable
              interest rate and repayment tenure. Consider your regular
              expenses and existing financial commitments before deciding
              how much to borrow.
            </p>

            <a
              href="#car-loan-enquiry"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-white px-6 py-4 text-sm font-bold text-[#0A2143] transition hover:-translate-y-0.5 hover:bg-blue-50"
            >
              Discuss Your Requirement
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/[0.06] p-7 sm:p-9">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-cyan-200">
              <Calculator className="h-7 w-7" />
            </div>

            <h3 className="mt-7 text-2xl font-semibold">
              What affects your EMI?
            </h3>

            <div className="mt-7 space-y-5">
              {[
                {
                  title: "Loan amount",
                  text: "The principal amount borrowed from the lender.",
                },
                {
                  title: "Interest rate",
                  text: "The applicable rate and calculation method.",
                },
                {
                  title: "Repayment tenure",
                  text: "The period over which the loan is repaid.",
                },
                {
                  title: "Additional charges",
                  text: "Processing fees and other applicable costs.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex gap-4 border-b border-white/10 pb-5 last:border-0 last:pb-0"
                >
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-cyan-300" />
                  <div>
                    <h4 className="text-sm font-bold">{item.title}</h4>
                    <p className="mt-1 text-sm leading-6 text-slate-300">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-7 text-xs leading-6 text-slate-400">
              Actual EMI and total repayment depend on the lender's offer and
              loan agreement. Review the complete repayment schedule.
            </p>
          </div>
        </div>
      </section>

      {/* ELIGIBILITY */}
      <section className="px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
              Car loan eligibility
            </p>

            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.035em] text-[#10213D] sm:text-5xl">
              What do lenders consider?
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-500">
              Car loan eligibility criteria vary across banks and financial
              institutions. Lenders may evaluate your financial profile,
              repayment capacity and vehicle details before making a
              decision.
            </p>

            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-500">
              The requirements for a new car loan may differ from those for a
              used car loan. Always check the specific lender's eligibility
              conditions.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {eligibility.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-[#F8FAFD] p-5"
              >
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" />
                <span className="text-sm leading-6 text-[#243A59]">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DOCUMENTS */}
      <section className="bg-[#F5F8FD] px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
              Car loan documents
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] text-[#10213D] sm:text-5xl">
              Prepare the documents for your application.
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-500 sm:text-base">
              Documentation varies according to the applicant, vehicle and
              lender. These are common examples.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {documents.map((item) => {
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

          <div className="mt-5 rounded-2xl border border-blue-100 bg-blue-50/70 p-6">
            <h3 className="text-sm font-bold text-[#10213D]">
              Additional documents for used car finance
            </h3>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              Depending on the lender, additional vehicle documents may be
              requested. These can include the registration certificate,
              insurance details, ownership information, vehicle valuation
              and other relevant records.
            </p>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
                How it works
              </p>

              <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.035em] text-[#10213D] sm:text-5xl">
                From car loan enquiry to lender assessment.
              </h2>

              <p className="mt-6 text-base leading-8 text-slate-500">
                Start by sharing your vehicle and financing requirements.
                Understand the next steps before proceeding with a lender.
              </p>

              <a
                href="#car-loan-enquiry"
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

      {/* MUMBAI LOCAL SEO */}
      <section className="bg-[#F5F8FD] px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
            Car loan in Mumbai
          </p>

          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] text-[#10213D] sm:text-5xl">
            Exploring car finance across Mumbai.
          </h2>

          <p className="mt-6 text-sm leading-8 text-slate-500 sm:text-base">
            Whether you are planning to purchase a new car or considering a
            pre-owned vehicle, understanding your financing options is an
            important part of the buying process. If you are looking for a car
            loan in Mumbai, start by reviewing your vehicle budget, expected
            down payment, income profile and repayment capacity.
          </p>

          <p className="mt-4 text-sm leading-8 text-slate-500 sm:text-base">
            Applicants from Andheri, Bandra, Borivali, Dadar, Goregaon,
            Kandivali, Kurla, Lower Parel, Malad, Powai, Thane and Navi Mumbai
            can share their car finance enquiry with Aarya Loans Solution,
            subject to service availability and lender coverage.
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
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600"
              >
                {area}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.75fr_1.25fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
              Frequently asked questions
            </p>

            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.035em] text-[#10213D] sm:text-5xl">
              Car loan questions, answered.
            </h2>

            <p className="mt-6 text-sm leading-7 text-slate-500">
              Find answers to common questions about car loans, vehicle
              finance, eligibility and documents in Mumbai.
            </p>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello, I have a question about car loans in Mumbai.")}`}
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
              <CarFront className="h-7 w-7 text-cyan-200" />
            </div>

            <p className="mt-7 text-xs font-bold uppercase tracking-[0.2em] text-blue-100">
              Take the first step
            </p>

            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.035em] sm:text-5xl">
              Let's explore your car finance requirements.
            </h2>

            <p className="mt-5 text-sm leading-7 text-blue-100 sm:text-base">
              Tell us about the vehicle you are planning to purchase and
              explore potential car loan options in Mumbai with Aarya Loans
              Solution.
            </p>

            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href="#car-loan-enquiry"
                className="inline-flex items-center justify-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-bold text-[#104B9E] transition hover:bg-blue-50"
              >
                Enquire Now
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Aarya Loans Solution, I would like to discuss a car loan in Mumbai.")}`}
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
            assistance. Car loan products, eligibility, interest rates,
            charges, down payment, approval and disbursal are subject to the
            respective lender's policies, vehicle eligibility, verification
            and final decision. This page does not constitute an offer or
            guarantee of credit. Applicants should review all applicable
            terms and conditions before accepting a loan.
          </p>
        </div>
      </section>
    </main>
  );
}
