import { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";

const baseUrl = "https://waqt.haccoo.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  const sitemapEntries: MetadataRoute.Sitemap = [];

  // Home page - all locales
  routing.locales.forEach((locale) => {
    const path = locale === routing.defaultLocale ? "/" : `/${locale}`;

    sitemapEntries.push({
      url: `${baseUrl}${path}`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1.0,
    });
  });

  // Privacy and Terms - only default locale (no language prefix)
  const legalPages = ["/privacy", "/terms"];
  legalPages.forEach((route) => {
    sitemapEntries.push({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    });
  });

  return sitemapEntries;
}
