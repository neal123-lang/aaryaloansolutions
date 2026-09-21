import { LoanEnquiryForm } from "@/components/forms/LoanEnquiryForm";
import { site } from "@/lib/site";
export const metadata = { title: "Contact Us" };
export default function Page() {
  return (
    <>
      <section className="bg-[#071526] py-20 text-white">
        <div className="container">
          <div className="eyebrow !text-[#d9b45c]">Contact Us</div>
          <h1 className="mt-4 text-5xl font-black">
            Let&apos;s discuss your requirement.
          </h1>
          <p className="mt-5 text-lg text-slate-300">
            Speak with our team about your financial requirement and the next
            steps.
          </p>
        </div>
      </section>
      <section className="py-20">
        <div className="container grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <h2 className="text-3xl font-black text-[#081c35]">
              Contact information
            </h2>
            <div className="mt-7 grid gap-4 text-slate-600">
              <a
                className="rounded-2xl border p-5"
                href={`tel:+91 8976604177`}
              >
                 +91 8976604177, +91 7738779918
              </a>
              <a
                className="rounded-2xl border p-5"
                href={`mailto:${site.email}`}
              >
                {site.email}
              </a>
              <div className="rounded-2xl border p-5">
                PAN-India customer assistance
              </div>
            </div>
          </div>
          <LoanEnquiryForm />
        </div>
      </section>
    </>
  );
}
