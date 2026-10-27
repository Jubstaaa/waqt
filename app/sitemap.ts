import { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { generateCanonicalUrl } from "@/lib/hreflang";
import { GUIDE_LOCALES, GUIDE_SLUGS } from "@/lib/guides/guides";

const lastModifiedDate = new Date("2025-05-01");
const guidesModifiedDate = new Date("2026-10-26");

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const sitemapEntries: MetadataRoute.Sitemap = [];

  // Home page - all locales
  routing.locales.forEach((locale) => {
    sitemapEntries.push({
      url: generateCanonicalUrl(locale, "/"),
      lastModified: lastModifiedDate,
      changeFrequency: "daily",
      priority: 1.0,
    });
  });

  // Privacy, Terms, and Support - all locales
  const legalPages = ["/privacy", "/terms", "/support"];
  routing.locales.forEach((locale) => {
    legalPages.forEach((route) => {
      sitemapEntries.push({
        url: generateCanonicalUrl(locale, route),
        lastModified: guidesModifiedDate,
        changeFrequency: "monthly",
        priority: 0.8,
      });
    });
  });

  // Only locales with their own copy of the guides; the rest are noindex.
  GUIDE_LOCALES.forEach((locale) => {
    ["/guides", ...GUIDE_SLUGS.map((slug) => `/guides/${slug}`)].forEach((route) => {
      sitemapEntries.push({
        url: generateCanonicalUrl(locale, route),
        lastModified: guidesModifiedDate,
        changeFrequency: "monthly",
        priority: 0.8,
      });
    });
  });

  return sitemapEntries;
}
