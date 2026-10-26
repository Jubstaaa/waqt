import { getLocale, getTranslations } from "next-intl/server";

import DownloadButtons from "@/app/components/ui/DownloadButtons";
import { getNearbyCities } from "@/lib/prayer-times/cities";

import CityLinks from "./city-links";
import MonthlyTimetable from "./monthly-timetable";
import PrayerTimesHeader from "./prayer-times-header";
import type { CityPrayerTimesProps } from "./prayer-times.types";
import { getCityPageData } from "./prayer-times.utils";
import TodayPrayerTimes from "./today-prayer-times";

export default async function CityPrayerTimes({ city }: CityPrayerTimesProps) {
  const locale = await getLocale();
  const t = await getTranslations("prayerTimes");

  const data = getCityPageData(city, locale);
  const direction = t(`directions.${data.qiblaDirection}`);
  const faq = [
    {
      question: t("city.faqFajrQuestion", { city: data.cityName }),
      answer: t("city.faqFajrAnswer", { city: data.cityName, time: data.times.fajr, sunrise: data.times.sunrise }),
    },
    {
      question: t("city.faqMaghribQuestion", { city: data.cityName }),
      answer: t("city.faqMaghribAnswer", { city: data.cityName, time: data.times.maghrib }),
    },
    {
      question: t("city.faqQiblaQuestion", { city: data.cityName }),
      answer: t("city.faqQiblaAnswer", { city: data.cityName, degrees: data.qiblaDegrees, direction }),
    },
  ];
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <main className="min-h-screen bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <PrayerTimesHeader
        title={t("city.title", { city: data.cityName })}
        description={data.countryName}
        breadcrumbs={[
          { label: t("home"), href: "/" },
          { label: t("nav"), href: "/prayer-times" },
          { label: data.countryName, href: `/prayer-times/${city.country}` },
          { label: data.cityName },
        ]}
      />
      <div className="container mx-auto flex flex-col gap-12 px-4 pb-20 md:px-6">
        <TodayPrayerTimes
          location={{ cc: city.cc, lat: city.lat, lng: city.lng, tz: city.tz }}
          hijriDate={data.hijriDate}
          times={data.times}
        />
        <MonthlyTimetable city={city} year={data.year} month={data.month} today={data.day} />
        <div className="grid gap-6 md:grid-cols-2">
          <section className="rounded-3xl border border-border-light bg-surface p-6 md:p-8">
            <h2 className="mb-3 text-2xl font-bold text-foreground">
              {t("city.qiblaTitle", { city: data.cityName })}
            </h2>
            <p className="text-foreground-secondary leading-relaxed">
              {t("city.qiblaText", {
                city: data.cityName,
                degrees: data.qiblaDegrees,
                direction,
                distance: data.distance,
              })}
            </p>
          </section>
          <section className="rounded-3xl border border-border-light bg-surface p-6 md:p-8">
            <h2 className="mb-3 text-2xl font-bold text-foreground">{t("city.methodTitle")}</h2>
            <p className="text-foreground-secondary leading-relaxed">
              {t("city.methodText", { city: data.cityName, method: data.method, country: data.countryName })}
            </p>
          </section>
        </div>
        <section className="rounded-3xl bg-waqt-primary/10 border border-waqt-primary/30 p-6 md:p-10 text-center">
          <h2 className="mb-3 text-2xl md:text-3xl font-black text-foreground">
            {t("city.ctaTitle", { city: data.cityName })}
          </h2>
          <p className="mx-auto mb-8 max-w-xl text-foreground-secondary">{t("city.ctaDescription")}</p>
          <DownloadButtons size="medium" />
        </section>
        <section>
          <h2 className="mb-4 text-2xl font-bold text-foreground">{t("city.faqTitle")}</h2>
          <dl className="flex flex-col gap-4">
            {faq.map((item) => (
              <div key={item.question} className="rounded-2xl border border-border-light p-5">
                <dt className="font-bold text-foreground">{item.question}</dt>
                <dd className="mt-2 text-foreground-secondary">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </section>
        <CityLinks title={t("city.nearbyTitle")} cities={getNearbyCities(city, locale)} />
      </div>
    </main>
  );
}
