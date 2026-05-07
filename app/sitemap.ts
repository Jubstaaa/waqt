import { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";

const baseUrl = "https://waqt.haccoo.dev";
const lastModifiedDate = new Date("2025-05-01");

export default function sitemap(): MetadataRoute.Sitemap {
  const sitemapEntries: MetadataRoute.Sitemap = [];

  // Home page - all locales
  routing.locales.forEach((locale) => {
    const path = locale === routing.defaultLocale ? "/" : `/${locale}`;

    sitemapEntries.push({
      url: `${baseUrl}${path}`,
      lastModified: lastModifiedDate,
      changeFrequency: "daily",
      priority: 1.0,
    });
  });

  // Privacy, Terms, and Support - all locales
  const legalPages = ["/privacy", "/terms", "/support"];
  routing.locales.forEach((locale) => {
    legalPages.forEach((route) => {
      const path =
        locale === routing.defaultLocale ? route : `/${locale}${route}`;
      sitemapEntries.push({
        url: `${baseUrl}${path}`,
        lastModified: lastModifiedDate,
        changeFrequency: "monthly",
        priority: 0.8,
      });
    });
  });

  return sitemapEntries;
}
