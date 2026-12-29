
import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { getPublishedPosts } from "@/lib/notion";

const BASE_URL = site.url.replace(/\/+$/, "");

// Refresh the sitemap periodically to include newly published blogs.
export const revalidate = 3600;

type SitemapPage = {
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
};

// ==========================================
// STATIC WEBSITE PAGES
// ==========================================

const staticPages: SitemapPage[] = [
  // CORE WEBSITE
  { path: "", priority: 1.0, changeFrequency: "weekly" },
  { path: "/loan-products", priority: 0.95, changeFrequency: "weekly" },
  { path: "/about-us", priority: 0.75, changeFrequency: "monthly" },
  { path: "/contact-us", priority: 0.85, changeFrequency: "monthly" },

  // LOAN PRODUCTS
  { path: "/loan-products/personal-loan", priority: 0.9, changeFrequency: "weekly" },
  { path: "/loan-products/home-loan", priority: 0.85, changeFrequency: "weekly" },
  { path: "/loan-products/loan-against-property", priority: 0.85, changeFrequency: "weekly" },
  { path: "/loan-products/business-loan", priority: 0.9, changeFrequency: "weekly" },
  { path: "/loan-products/working-capital-finance", priority: 0.85, changeFrequency: "weekly" },
  { path: "/loan-products/new-car-loan", priority: 0.85, changeFrequency: "weekly" },
  { path: "/loan-products/used-car-loan", priority: 0.85, changeFrequency: "weekly" },
  { path: "/loan-products/education-loan", priority: 0.8, changeFrequency: "monthly" },
  { path: "/loan-products/credit-cards", priority: 0.8, changeFrequency: "monthly" },

  // MUMBAI LOCAL SEO LANDING PAGES
  { path: "/personal-loan-in-mumbai", priority: 0.95, changeFrequency: "weekly" },
  { path: "/business-loan-in-mumbai", priority: 0.95, changeFrequency: "weekly" },
  { path: "/car-loan-in-mumbai", priority: 0.95, changeFrequency: "weekly" },

  // EXISTING STATIC BLOG ROUTES
  { path: "/cibil-score-rules-credit-report-updates-2026", priority: 0.85, changeFrequency: "monthly" },
  { path: "/home-loan-vs-loan-against-property-2026", priority: 0.85, changeFrequency: "monthly" },
  { path: "/home-loan-documentation-checklist", priority: 0.85, changeFrequency: "monthly" },
  { path: "/personal-loan-eligibility-guide", priority: 0.85, changeFrequency: "monthly" },

  // TOOLS AND SUPPORTING PAGES
  { path: "/eligibility", priority: 0.85, changeFrequency: "monthly" },
  { path: "/emi-calculator", priority: 0.85, changeFrequency: "monthly" },
  { path: "/faq", priority: 0.85, changeFrequency: "monthly" },
  { path: "/partner-network", priority: 0.7, changeFrequency: "monthly" },
  { path: "/resources", priority: 0.85, changeFrequency: "weekly" },

  // LEGAL AND COMPLIANCE
  { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/terms-and-conditions", priority: 0.3, changeFrequency: "yearly" },
  { path: "/disclaimer", priority: 0.3, changeFrequency: "yearly" },
  { path: "/grievance-redressal", priority: 0.4, changeFrequency: "monthly" },
];

// ==========================================
// DATE VALIDATION
// ==========================================

function getValidDate(value: unknown): Date | undefined {
  if (!value) return undefined;

  const date = value instanceof Date ? value : new Date(String(value));

  return Number.isNaN(date.getTime()) ? undefined : date;
}

// ==========================================
// GENERATE SITEMAP
// ==========================================

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticEntries: MetadataRoute.Sitemap = staticPages.map((page) => ({
    url: `${BASE_URL}${page.path}`,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));

  let blogEntries: MetadataRoute.Sitemap = [];

  try {
    // Fetch published blogs from Notion.
    const posts = await getPublishedPosts();

    blogEntries = posts
      .filter(
        (post) =>
          typeof post.slug === "string" &&
          post.slug.trim().length > 0 &&
          !post.slug.includes("/")
      )
      .map((post) => {
        const publishedDate = getValidDate(post.publishedDate);

        return {
          // Individual blog pages use root-level URLs.
          url: `${BASE_URL}/${encodeURIComponent(post.slug)}`,
          ...(publishedDate ? { lastModified: publishedDate } : {}),
          changeFrequency: "monthly" as const,
          priority: 0.85,
        };
      });
  } catch (error) {
    // Keep static website URLs available if the CMS is temporarily unavailable.
    console.error("Failed to fetch published blogs for sitemap:", error);
  }

  // ==========================================
  // REMOVE DUPLICATE URLS
  // ==========================================

  const uniqueEntries = new Map<
    string,
    MetadataRoute.Sitemap[number]
  >();

  [...staticEntries, ...blogEntries].forEach((entry) => {
    uniqueEntries.set(entry.url, entry);
  });

  return Array.from(uniqueEntries.values());
}
