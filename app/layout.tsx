
import type { Metadata, Viewport } from "next";
import { DM_Sans } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const BASE_URL = site.url.replace(/\/+$/, "");

const defaultTitle = `${site.name} | ${site.tagline}`;

const defaultDescription =
  "Explore personal loans, home loans, business loans, loans against property, working capital finance, car loans and education loans with Aarya Loans Solution. Get loan enquiry assistance and explore financing options across India, subject to lender eligibility and approval.";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#07172F",
};

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),

  applicationName: site.shortName,

  title: {
    default: defaultTitle,
    template: `%s | ${site.shortName}`,
  },

  description: defaultDescription,

  keywords: [
    "Aarya Loans",
    "Aarya Loans Solution",
    "Aarya Loans Solution Pvt Ltd",
    "loan assistance in India",
    "personal loan India",
    "personal loan eligibility",
    "home loan India",
    "business loan India",
    "MSME loan",
    "loan against property",
    "working capital finance",
    "new car loan",
    "used car loan",
    "education loan",
    "credit card applications",
    "loan enquiry",
    "loan documentation assistance",
    "financial solutions India",
  ],

  authors: [
    {
      name: site.name,
      url: BASE_URL,
    },
  ],

  creator: site.name,
  publisher: site.name,

  category: "Financial Services",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.shortName,
    url: BASE_URL,
    title: defaultTitle,
    description: defaultDescription,
  },

  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  referrer: "origin-when-cross-origin",

  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${BASE_URL}/#organization`,
    name: site.name,
    legalName: site.name,
    url: BASE_URL,
    description: defaultDescription,
    email: site.email,
    telephone: site.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Sumit Samarth Arcade, A402D, 4th Floor, Aarey Road, Goregaon West",
      addressLocality: "Mumbai",
      addressRegion: "Maharashtra",
      postalCode: "400104",
      addressCountry: "IN",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: site.phone,
        email: site.email,
        contactType: "customer support",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
    ],
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    knowsAbout: [
      "Personal Loans",
      "Home Loans",
      "Business Loans",
      "Loan Against Property",
      "Working Capital Finance",
      "Car Loans",
      "Education Loans",
      "Credit Cards",
      "Loan Eligibility",
      "Loan Documentation",
    ],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${BASE_URL}/#website`,
    name: site.shortName,
    url: BASE_URL,
    publisher: {
      "@id": `${BASE_URL}/#organization`,
    },
    inLanguage: "en-IN",
  };

  return (
    <html lang="en-IN" className={dmSans.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema).replace(
              /</g,
              "\\u003c"
            ),
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema).replace(
              /</g,
              "\\u003c"
            ),
          }}
        />

        <main>{children}</main>
      </body>
    </html>
  );
}
