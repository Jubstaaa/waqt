import { getLocale, getTranslations } from "next-intl/server";

import { Link } from "@/i18n/navigation";
import { getCitiesForLocale, getCountries, getCountryName, getCountryPath } from "@/lib/prayer-times/cities";

import CityLinks from "./city-links";
import PrayerTimesHeader from "./prayer-times-header";

// Cities with a page in this locale come first; every other country is listed
// below by name so the whole set stays one click away for crawlers.
export default async function PrayerTimesDirectory() {
  const locale = await getLocale();
  const t = await getTranslations("prayerTimes");

  const localCities = getCitiesForLocale(locale).filter((city) => locale !== "en" || city.population >= 3_000_000);
  const countries = getCountries()
    .map(({ country, cc }) => ({ country, name: getCountryName(cc, locale), ...getCountryPath(country, locale) }))
    .sort((a, b) => a.name.localeCompare(b.name, locale));

  return (
    <main className="min-h-screen bg-background">
      <PrayerTimesHeader
        title={t("index.title")}
        description={t("index.description")}
        breadcrumbs={[{ label: t("home"), href: "/" }, { label: t("nav") }]}
      />
      <div className="container mx-auto flex flex-col gap-12 px-4 pb-20 md:px-6">
        <CityLinks cities={localCities.slice(0, 48)} />
        <ul className="columns-2 gap-6 sm:columns-3 lg:columns-4">
          {countries.map(({ country, name, locale: pageLocale, path }) => (
            <li key={country} className="mb-2 break-inside-avoid">
              <Link
                href={path}
                locale={pageLocale}
                className="text-foreground-secondary hover:text-waqt-primary transition-colors"
              >
                {name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
