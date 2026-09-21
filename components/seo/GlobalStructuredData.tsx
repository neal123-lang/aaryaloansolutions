import { StructuredData } from "./StructuredData";

const organizationId = "https://www.aaryaloans.com/#organization";

export function GlobalStructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: "Aarya Loans Solution Pvt. Ltd.",
        legalName: "AARYA LOANS SOLUTION PRIVATE LIMITED",
        url: "https://www.aaryaloans.com",
        description:
          "Aarya Loans Solution Pvt. Ltd. is a PAN-India loan and financial product facilitator assisting customers with loan enquiries and applications through banks, NBFCs, housing finance companies and financial institutions.",
        telephone: "+91 8976604177",
        email: "info@aaryaloans.com",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Sumit Samarth Arcade, A402D, 4th Floor, Aarey Road, Goregaon West",
          addressLocality: "Mumbai",
          postalCode: "400104",
          addressRegion: "Maharashtra",
          addressCountry: "IN",
        },
      },
      {
        "@type": "WebSite",
        "@id": "https://www.aaryaloans.com/#website",
        url: "https://www.aaryaloans.com",
        name: "Aarya Loans Solution",
        description: "PAN-India Loan & Financial Solutions",
        publisher: {
          "@id": organizationId,
        },
        inLanguage: "en-IN",
      },
    ],
  };

  return <StructuredData data={data} />;
}