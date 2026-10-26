import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import PrayerTimesDirectory from "@/app/views/prayer-times/prayer-times-directory";
import { generateCanonicalUrl, generateHreflangAlternates } from "@/lib/hreflang";
import { getCityCount } from "@/lib/prayer-times/cities";

const PATH = "/prayer-times";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "prayerTimes.index" });
  const count = getCityCount();

  return {
    title: t("metaTitle", { count }),
    description: t("metaDescription", { count }),
    alternates: {
      canonical: generateCanonicalUrl(locale, PATH),
      languages: generateHreflangAlternates(PATH),
    },
  };
}

export default async function PrayerTimesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <PrayerTimesDirectory />;
}
