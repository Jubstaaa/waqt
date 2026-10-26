import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import CountryPrayerTimes from "@/app/views/prayer-times/country-prayer-times";
import { generateCanonicalUrl, generateHreflangAlternates } from "@/lib/hreflang";
import { getCountries, getCountryLocales, getCountryName } from "@/lib/prayer-times/cities";

interface CountryPageParams {
  params: Promise<{ locale: string; country: string }>;
}

export const dynamicParams = false;

export function generateStaticParams({ params }: { params: { locale: string } }) {
  return getCountries()
    .filter(({ country }) => getCountryLocales(country).includes(params.locale))
    .map(({ country }) => ({ country }));
}

export async function generateMetadata({ params }: CountryPageParams): Promise<Metadata> {
  const { locale, country } = await params;
  const t = await getTranslations({ locale, namespace: "prayerTimes.country" });
  const cc = getCountries().find((item) => item.country === country)!.cc;
  const countryName = getCountryName(cc, locale);
  const path = `/prayer-times/${country}`;

  return {
    title: t("metaTitle", { country: countryName }),
    description: t("metaDescription", { country: countryName }),
    alternates: {
      canonical: generateCanonicalUrl(locale, path),
      languages: generateHreflangAlternates(path, getCountryLocales(country)),
    },
  };
}

export default async function CountryPage({ params }: CountryPageParams) {
  const { locale, country } = await params;
  setRequestLocale(locale);

  return <CountryPrayerTimes country={country} />;
}
