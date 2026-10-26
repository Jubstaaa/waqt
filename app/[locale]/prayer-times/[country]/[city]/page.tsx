import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import CityPrayerTimes from "@/app/views/prayer-times/city-prayer-times";
import { getCityPageData } from "@/app/views/prayer-times/prayer-times.utils";
import { generateCanonicalUrl, generateHreflangAlternates } from "@/lib/hreflang";
import { findCity, getCitiesForLocale, getCityLocales } from "@/lib/prayer-times/cities";

interface CityPageParams {
  params: Promise<{ locale: string; country: string; city: string }>;
}

export const dynamicParams = false;

// Only layouts pass their params down, so [country] is listed here as well.
export function generateStaticParams({ params }: { params: { locale: string } }) {
  return getCitiesForLocale(params.locale).map((city) => ({ country: city.country, city: city.slug }));
}

export async function generateMetadata({ params }: CityPageParams): Promise<Metadata> {
  const { locale, country, city: slug } = await params;
  const t = await getTranslations({ locale, namespace: "prayerTimes.city" });
  const city = findCity(country, slug)!;
  const data = getCityPageData(city, locale);
  const path = `/prayer-times/${country}/${slug}`;

  return {
    title: t("metaTitle", { city: data.cityName }),
    description: t("metaDescription", { city: data.cityName, country: data.countryName, ...data.times }),
    alternates: {
      canonical: generateCanonicalUrl(locale, path),
      languages: generateHreflangAlternates(path, getCityLocales(city)),
    },
  };
}

export default async function CityPage({ params }: CityPageParams) {
  const { locale, country, city: slug } = await params;
  setRequestLocale(locale);

  return <CityPrayerTimes city={findCity(country, slug)!} />;
}
