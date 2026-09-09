import { NetworkSection } from "@/components/home/NetworkSection";
export const metadata = { title: "Banking & Finance Network" };
export default function Page() {
  return (
    <>
      <section className="bg-[#071526] py-20 text-white">
        <div className="container">
          <div className="eyebrow !text-[#f1592c]">Partner Network</div>
          <h1 className="mt-4 text-5xl font-black">
            A broad financial ecosystem.
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">
            We present banking and finance options carefully and transparently.
            Institution names should only be represented as formal partners
            where the relationship and public-branding rights have been
            confirmed.
          </p>
        </div>
      </section>
      <NetworkSection />
    </>
  );
}
