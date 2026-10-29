import {GoogleAnalytics} from "@/components/GoogleAnalytics";
import {GlobalStructuredData} from "@/components/seo/GlobalStructuredData";
import {WhatsAppButton} from "@/components/WhatsAppButton";
import {Header} from "@/components/layout/Header";
import {Footer} from "@/components/layout/Footer";

export default function WebsiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <GoogleAnalytics />
      <GlobalStructuredData />
      <Header />
      <main>{children}</main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}