"use client";

import { useState } from "react";
import { Send, ShieldCheck } from "lucide-react";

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

export function LoanEnquiryForm({
  compact = false,
}: {
  compact?: boolean;
}) {
  const [done, setDone] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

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

      if (result.success) {
        setDone(true);
        setMessage(
          "Your enquiry has been submitted successfully."
        );

        form.reset();
      } else {
        setMessage(
          result.message ||
            "Unable to submit your enquiry. Please try again."
        );
      }
    } catch (error) {
      console.error("Form submission error:", error);

      setMessage(
        "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className={`rounded-3xl bg-white ${
        compact ? "p-6" : "p-7 sm:p-8"
      } shadow-premium`}
    >
      {/* Header */}
      <div className="mb-5">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.15em] text-[#f1592c]">
          <ShieldCheck size={15} />
          Secure Enquiry
        </div>

        <h2 className="mt-2 text-2xl font-extrabold text-[#081c35]">
          Find a suitable financing option
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          Tell us your requirement and our team can guide you
          through the next steps.
        </p>
      </div>

      {/* Success Message */}
      {done ? (
        <div className="rounded-2xl bg-emerald-50 p-6 text-emerald-900">
          <h3 className="font-bold">
            Thank you for your enquiry.
          </h3>

          <p className="mt-2 text-sm">
            Our team can contact you regarding the information
            you submitted.
          </p>
        </div>
      ) : (
        /* Form */
        <form
          onSubmit={handleSubmit}
          className="grid gap-3"
        >
          {/* Name + Mobile */}
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              required
              name="fullName"
              placeholder="Full Name"
              className="rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-[#0b57d0]"
            />

            <input
              required
              name="mobile"
              type="tel"
              placeholder="Mobile Number"
              className="rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-[#0b57d0]"
            />
          </div>

          {/* Loan Product */}
          <select
            required
            name="product"
            defaultValue=""
            className="rounded-xl border border-slate-200 px-4 py-3 text-slate-600 outline-none focus:border-[#0b57d0]"
          >
            <option value="">
              Select product
            </option>

            {products.map((x) => (
              <option key={x} value={x}>
                {x}
              </option>
            ))}
          </select>

          {/* Profile + Amount */}
          <div className="grid gap-3 sm:grid-cols-2">
            <select
              required
              name="profile"
              defaultValue=""
              className="rounded-xl border border-slate-200 px-4 py-3 text-slate-600 outline-none focus:border-[#0b57d0]"
            >
              <option value="">
                Customer profile
              </option>

              <option value="Salaried">
                Salaried
              </option>

              <option value="Self-employed">
                Self-employed
              </option>

              <option value="Business owner">
                Business owner
              </option>

              <option value="Company">
                Company
              </option>
            </select>

            <input
              name="amount"
              placeholder="Required amount"
              className="rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-[#0b57d0]"
            />
          </div>

          {/* City */}
          <input
            required
            name="city"
            placeholder="City"
            className="rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-[#0b57d0]"
          />

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-1 flex items-center justify-center gap-2 rounded-xl bg-[#0b57d0] px-5 py-4 font-bold text-white transition hover:bg-[#0847ad] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting
              ? "Submitting..."
              : "Check Eligibility"}

            {!isSubmitting && <Send size={17} />}
          </button>

          {/* Error / Status Message */}
          {message && (
            <p className="mt-2 text-sm font-medium text-red-600">
              {message}
            </p>
          )}

          {/* Disclaimer */}
          <p className="text-xs leading-5 text-slate-400">
            By submitting, you consent to being contacted
            regarding your enquiry. Final eligibility and
            sanction remain subject to the respective
            lender&apos;s assessment.
          </p>
        </form>
      )}
    </div>
  );
}