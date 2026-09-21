import type { Metadata } from "next";
import "./globals.css";
import { DM_Sans } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { site } from "@/lib/site";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { GlobalStructuredData } from "@/components/seo/GlobalStructuredData";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),

  title: {
    default: `${site.name} | ${site.tagline}`,
    template: `%s | ${site.shortName}`,
  },

  description:
    "Explore personal loans, home loans, loan against property, business finance, working capital, vehicle loans, education loans and credit-card options through Aarya Loans Solution.",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.shortName,
    url: site.url,
    title: `${site.name} | ${site.tagline}`,
    description:
      "Explore personal loans, home loans, loan against property, business finance, working capital, vehicle loans, education loans and credit-card options through Aarya Loans Solution.",
  },

  twitter: {
    card: "summary_large_image",
    title: `${site.name} | ${site.tagline}`,
    description:
      "Explore personal loans, home loans, loan against property, business finance, working capital, vehicle loans, education loans and credit-card options through Aarya Loans Solution.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={dmSans.variable}>
      
      <body>
        <GoogleAnalytics />
        <GlobalStructuredData />
        

        <Header />

        <main>{children}</main>

        <Footer />

        <WhatsAppButton />
      </body>
    </html>
  );
}