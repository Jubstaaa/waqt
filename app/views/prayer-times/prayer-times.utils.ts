import { getCityName, getCountryName } from "@/lib/prayer-times/cities";
import { METHOD_LABELS, PRAYERS } from "@/lib/prayer-times/prayer-times.constants";
import type { City, PrayerName } from "@/lib/prayer-times/prayer-times.types";
import {
  formatHijriDate,
  formatPrayerTime,
  getCityDate,
  getCompassPoint,
  getDayPrayerTimes,
  getDistanceToKaaba,
  getMethodName,
  getQiblaDirection,
} from "@/lib/prayer-times/prayer-times.utils";

// Everything the city page and its metadata say about "today", computed once
// at build time for the city's own calendar day.
export function getCityPageData(city: City, locale: string) {
  const now = new Date();
  const { year, month, day } = getCityDate(city, now);
  const today = getDayPrayerTimes(city, year, month, day);
  const qibla = getQiblaDirection(city);
  const number = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 });

  return {
    year,
    month,
    day,
    cityName: getCityName(city, locale),
    countryName: getCountryName(city.cc, locale),
    method: METHOD_LABELS[getMethodName(city.cc)],
    times: Object.fromEntries(
      PRAYERS.map((prayer) => [prayer, formatPrayerTime(today.times[prayer], locale, city.tz)])
    ) as Record<PrayerName, string>,
    hijriDate: formatHijriDate(now, locale, city.tz),
    qiblaDegrees: new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(qibla),
    qiblaDirection: getCompassPoint(qibla),
    distance: number.format(Math.round(getDistanceToKaaba(city))),
  };
}
