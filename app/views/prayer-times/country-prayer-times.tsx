import { getLocale, getTranslations } from "next-intl/server";

import { getCountryCities, getCountryName } from "@/lib/prayer-times/cities";

import CityLinks from "./city-links";
import PrayerTimesHeader from "./prayer-times-header";
import type { CountryPrayerTimesProps } from "./prayer-times.types";

export default async function CountryPrayerTimes({ country }: CountryPrayerTimesProps) {
  const locale = await getLocale();
  const t = await getTranslations("prayerTimes");

  const cities = getCountryCities(country);
  const countryName = getCountryName(cities[0].cc, locale);

  return (
    <main className="min-h-screen bg-background">
      <PrayerTimesHeader
        title={t("country.title", { country: countryName })}
        description={t("country.description", { country: countryName })}
        breadcrumbs={[
          { label: t("home"), href: "/" },
          { label: t("nav"), href: "/prayer-times" },
          { label: countryName },
        ]}
      />
      <div className="container mx-auto px-4 pb-20 md:px-6">
        <CityLinks cities={cities} />
      </div>
    </main>
  );
}
