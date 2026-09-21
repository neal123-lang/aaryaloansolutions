import Link from "next/link";
export default function Page() {
  return (
    <section className="py-28">
      <div className="container max-w-3xl text-center">
        <div className="eyebrow">Enquiry Received</div>
        <h1 className="section-title mt-4">
          Thank you for contacting Aarya Loans Solution.
        </h1>
        <p className="section-copy mt-5">
          Our team can review your enquiry and contact you regarding the next
          steps.
        </p>
        <Link
          href="/"
          className="mt-8 inline-block rounded-xl bg-[#081c35] px-6 py-4 font-bold text-white"
        >
          Back to Homepage
        </Link>
      </div>
    </section>
  );
}
