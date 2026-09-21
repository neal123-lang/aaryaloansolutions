import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/loan-products",
    "/loan-products/personal-loan",
    "/loan-products/home-loan",
    "/loan-products/loan-against-property",
    "/loan-products/business-loan",
    "/loan-products/working-capital-finance",
    "/loan-products/new-car-loan",
    "/loan-products/used-car-loan",
    "/loan-products/education-loan",
    "/loan-products/credit-cards",
    "/eligibility",
    "/partner-network",
    "/emi-calculator",
    "/about-us",
    "/resources",
    "/contact-us",
    "/privacy-policy",
    "/terms-and-conditions",
    "/disclaimer",
    "/grievance-redressal",
  ];
  return paths.map((p) => ({
    url: `${site.url}${p}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: p === "" ? 1 : 0.7,
  }));
}
