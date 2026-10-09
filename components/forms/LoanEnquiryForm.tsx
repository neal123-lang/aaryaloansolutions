
"use client";

import { useState } from "react";
import {
  Send,
  ShieldCheck,
  UserRound,
  Phone,
  Landmark,
  BriefcaseBusiness,
  IndianRupee,
  MapPin,
  ArrowRight,
  CheckCircle2,
  LockKeyhole,
  Sparkles,
  LoaderCircle,
  RotateCcw,
} from "lucide-react";

const products = [
  "Personal Loan",
  "Home Loan",
  "Loan Against Property",
  "Business Loan",
  "Working Capital Finance",
  "New Car Loan",
  "Used Car Loan",
  "Education Loan",
  "Credit Cards",
];

const inputClass =
  "block w-full min-w-0 rounded-xl border border-slate-200/90 bg-white px-4 py-3.5 text-sm text-[#081c35] outline-none transition duration-200 placeholder:text-slate-400 hover:border-slate-300 focus:border-[#0b57d0] focus:ring-4 focus:ring-blue-100/70 disabled:cursor-not-allowed disabled:bg-slate-50";

const selectClass = `${inputClass} appearance-none pr-10`;

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-w-0">
      <label
        htmlFor={htmlFor}
        className="mb-2 block text-[11px] font-bold uppercase tracking-[0.12em] text-slate-600"
      >
        {label}
      </label>
      {children}
    </div>
  );
}

export function LoanEnquiryForm({
  compact = false,
}: {
  compact?: boolean;
}) {
  const [done, setDone] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"error" | "success">(
    "error"
  );

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);
    setMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    const data = {
      fullName: formData.get("fullName"),
      mobile: formData.get("mobile"),
      product: formData.get("product"),
      profile: formData.get("profile"),
      amount: formData.get("amount"),
      city: formData.get("city"),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        setMessageType("error");
        setMessage(
          result.message ||
            "We couldn't submit your enquiry. Please try again."
        );
        return;
      }

      setDone(true);
      setMessageType("success");
      setMessage("Your enquiry has been submitted successfully.");
      form.reset();
    } catch (error) {
      console.error("Form submission error:", error);
      setMessageType("error");
      setMessage(
        "Unable to connect right now. Please try again in a moment."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className={`relative isolate overflow-hidden rounded-[28px] border border-slate-200/80 bg-white shadow-[0_24px_80px_rgba(8,28,53,0.10)] ${
        compact ? "p-5 sm:p-6" : "p-5 sm:p-8 lg:p-9"
      }`}
    >
      {/* Subtle premium accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-24 -z-10 h-64 w-64 rounded-full bg-blue-100/60 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 -z-10 h-40 w-40 rounded-full bg-orange-50/80 blur-3xl"
      />

      {/* Form heading */}
      <div className="mb-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50/80 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#0b57d0]">
          <ShieldCheck className="h-3.5 w-3.5" />
          Secure enquiry
        </div>

        <h2 className="mt-4 text-[25px] font-extrabold leading-[1.2] tracking-[-0.045em] text-[#081c35] sm:text-[30px]">
          Let&apos;s find a way
          <br className="hidden sm:block" /> forward for you.
        </h2>

        <p className="mt-3 max-w-md text-sm leading-6 text-slate-500">
          Share a few details about your requirement. Our team can
          help you understand the available financing options and
          next steps.
        </p>

        <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#081c35] text-white">
            <LockKeyhole className="h-4 w-4" />
          </div>
          <div>
            <p className="text-xs font-bold text-[#081c35]">
              Your enquiry, handled with care
            </p>
            <p className="mt-0.5 text-[11px] leading-5 text-slate-500">
              Information is used to respond to your request.
            </p>
          </div>
        </div>
      </div>

      {done ? (
        <div
          role="status"
          aria-live="polite"
          className="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-6 sm:p-7"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
            <CheckCircle2 className="h-6 w-6" />
          </div>

          <h3 className="mt-5 text-xl font-extrabold tracking-tight text-emerald-950">
            Thank you for reaching out.
          </h3>

          <p className="mt-2 text-sm leading-6 text-emerald-900/80">
            Your enquiry has been received. Our team can contact you
            to discuss your requirement and explain the next steps.
          </p>

          <button
            type="button"
            onClick={() => {
              setDone(false);
              setMessage("");
            }}
            className="mt-5 inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-white px-4 py-3 text-sm font-bold text-emerald-900 transition hover:bg-emerald-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            Submit another enquiry
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Personal details */}
          <div>
            <div className="mb-3 flex items-center gap-2">
              <UserRound className="h-4 w-4 text-[#0b57d0]" />
              <h3 className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#081c35]">
                Your details
              </h3>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name" htmlFor="enquiry-fullName">
                <div className="relative">
                  <UserRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id="enquiry-fullName"
                    required
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    maxLength={100}
                    placeholder="Enter your full name"
                    className={`${inputClass} pl-10`}
                    disabled={isSubmitting}
                  />
                </div>
              </Field>

              <Field label="Mobile number" htmlFor="enquiry-mobile">
                <div className="relative">
                  <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id="enquiry-mobile"
                    required
                    name="mobile"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    maxLength={20}
                    pattern="[0-9+() -]{8,20}"
                    title="Enter a valid contact number."
                    placeholder="Enter contact number"
                    className={`${inputClass} pl-10`}
                    disabled={isSubmitting}
                  />
                </div>
              </Field>
            </div>
          </div>

          {/* Financing requirement */}
          <div className="border-t border-slate-100 pt-5">
            <div className="mb-3 flex items-center gap-2">
              <Landmark className="h-4 w-4 text-[#0b57d0]" />
              <h3 className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#081c35]">
                Financing requirement
              </h3>
            </div>

            <div className="space-y-4">
              <Field label="Loan product" htmlFor="enquiry-product">
                <div className="relative">
                  <select
                    id="enquiry-product"
                    required
                    name="product"
                    defaultValue=""
                    className={selectClass}
                    disabled={isSubmitting}
                  >
                    <option value="" disabled>
                      Select a product
                    </option>
                    {products.map((product) => (
                      <option key={product} value={product}>
                        {product}
                      </option>
                    ))}
                  </select>
                  <ArrowRight className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 rotate-90 text-slate-400" />
                </div>
              </Field>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  label="Employment profile"
                  htmlFor="enquiry-profile"
                >
                  <div className="relative">
                    <select
                      id="enquiry-profile"
                      required
                      name="profile"
                      defaultValue=""
                      className={selectClass}
                      disabled={isSubmitting}
                    >
                      <option value="" disabled>
                        Select your profile
                      </option>
                      <option value="Salaried">Salaried</option>
                      <option value="Self-employed">
                        Self-employed
                      </option>
                      <option value="Business owner">
                        Business owner
                      </option>
                      <option value="Company">Company</option>
                    </select>
                    <ArrowRight className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 rotate-90 text-slate-400" />
                  </div>
                </Field>

                <Field
                  label="Required amount"
                  htmlFor="enquiry-amount"
                >
                  <div className="relative">
                    <IndianRupee className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      id="enquiry-amount"
                      name="amount"
                      type="text"
                      inputMode="numeric"
                      maxLength={40}
                      placeholder="e.g. 5,00,000"
                      className={`${inputClass} pl-10`}
                      disabled={isSubmitting}
                    />
                  </div>
                </Field>
              </div>

              <Field label="City of residence" htmlFor="enquiry-city">
                <div className="relative">
                  <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id="enquiry-city"
                    required
                    name="city"
                    type="text"
                    autoComplete="address-level2"
                    maxLength={100}
                    placeholder="Enter your city"
                    className={`${inputClass} pl-10`}
                    disabled={isSubmitting}
                  />
                </div>
              </Field>
            </div>
          </div>

          {/* Submission feedback */}
          {message && (
            <div
              role="alert"
              aria-live="polite"
              className={`rounded-xl border px-4 py-3 text-sm leading-6 ${
                messageType === "success"
                  ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                  : "border-red-200 bg-red-50 text-red-700"
              }`}
            >
              {message}
            </div>
          )}

          {/* CTA */}
          <div className="pt-1">
            <button
              type="submit"
              disabled={isSubmitting}
              className="group relative flex min-h-[54px] w-full items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-[#0b57d0] px-5 py-4 text-sm font-extrabold text-white shadow-[0_8px_22px_rgba(11,87,208,0.18)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#0847ac] hover:shadow-[0_12px_28px_rgba(11,87,208,0.25)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-200 disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

              <span className="relative">
                {isSubmitting
                  ? "Submitting your enquiry..."
                  : "Explore Your Options"}
              </span>

              {isSubmitting ? (
                <LoaderCircle className="relative h-4 w-4 animate-spin" />
              ) : (
                <Send className="relative h-4 w-4 transition-transform group-hover:translate-x-1" />
              )}
            </button>

            <p className="mt-3 text-center text-[11px] leading-5 text-slate-500">
              No loan approval or sanction is guaranteed by submitting
              this form.
            </p>
          </div>

          {/* Trust footer */}
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 border-t border-slate-100 pt-4">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-medium text-slate-500">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
              Enquiry assistance
            </span>
            <span className="inline-flex items-center gap-1.5 text-[10px] font-medium text-slate-500">
              <LockKeyhole className="h-3.5 w-3.5 text-slate-400" />
              Privacy-conscious handling
            </span>
          </div>

          <p className="text-[10px] leading-[1.7] text-slate-400">
            By submitting, you consent to being contacted regarding
            your enquiry. Eligibility, interest rates, loan amounts,
            fees and final sanction are subject to the respective
            lender&apos;s assessment and terms.
          </p>
        </form>
      )}
    </div>
  );
}
