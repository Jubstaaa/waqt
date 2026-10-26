import { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { generateCanonicalUrl } from "@/lib/hreflang";
import { getCitiesForLocale, getCountries, getCountryLocales } from "@/lib/prayer-times/cities";

const lastModifiedDate = new Date("2025-05-01");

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
        lastModified: lastModifiedDate,
        changeFrequency: "monthly",
        priority: 0.8,
      });
    });
  });

  // Prayer time pages are rebuilt every day, so their lastModified is the build.
  const buildDate = new Date();
  routing.locales.forEach((locale) => {
    sitemapEntries.push({
      url: generateCanonicalUrl(locale, "/prayer-times"),
      lastModified: buildDate,
      changeFrequency: "weekly",
      priority: 0.9,
    });
    getCountries()
      .filter(({ country }) => getCountryLocales(country).includes(locale))
      .forEach(({ country }) => {
        sitemapEntries.push({
          url: generateCanonicalUrl(locale, `/prayer-times/${country}`),
          lastModified: buildDate,
          changeFrequency: "weekly",
          priority: 0.7,
        });
      });
    getCitiesForLocale(locale).forEach((city) => {
      sitemapEntries.push({
        url: generateCanonicalUrl(locale, `/prayer-times/${city.country}/${city.slug}`),
        lastModified: buildDate,
        changeFrequency: "daily",
        priority: 0.8,
      });
    });
  });

  return sitemapEntries;
}
