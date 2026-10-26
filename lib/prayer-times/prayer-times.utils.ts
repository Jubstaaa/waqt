import { CalculationParameters, Coordinates, HighLatitudeRule, PrayerTimes, Qibla } from "adhan";

import {
  COUNTRY_METHODS,
  KAABA,
  METHODS,
  PRAYERS,
  TWILIGHT_ANGLE_COUNTRIES,
} from "./prayer-times.constants";
import type { CityLocation, DayPrayerTimes, MethodName, PrayerName } from "./prayer-times.types";

const COMPASS_POINTS = ["n", "ne", "e", "se", "s", "sw", "w", "nw"] as const;

export type CompassPoint = (typeof COMPASS_POINTS)[number];

export function getMethodName(cc: string): MethodName {
  return COUNTRY_METHODS[cc] ?? "muslimWorldLeague";
}

function getParameters(cc: string) {
  const method = METHODS[getMethodName(cc)];
  const parameters = new CalculationParameters(
    "Other",
    method.fajrAngle,
    method.ishaAngle,
    method.ishaInterval ?? 0,
    method.maghribAngle ?? 0
  );
  if (method.madhab) parameters.madhab = method.madhab;
  if (method.rounding) parameters.rounding = method.rounding;
  parameters.highLatitudeRule = TWILIGHT_ANGLE_COUNTRIES.has(cc)
    ? HighLatitudeRule.TwilightAngle
    : (method.highLatitudeRule ?? HighLatitudeRule.MiddleOfTheNight);
  parameters.methodAdjustments = { ...parameters.methodAdjustments, ...method.methodAdjustments };

  return parameters;
}

export function getCityDate(location: CityLocation, at: Date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: location.tz,
    year: "numeric",
    month: "numeric",
    day: "numeric",
  }).formatToParts(at);
  const value = (type: string) => Number(parts.find((part) => part.type === type)?.value);

  return { year: value("year"), month: value("month"), day: value("day") };
}

// adhan reads the calendar day from the Date's local fields, so the date is
// built from the city's own year/month/day whatever time zone this runs in.
export function getDayPrayerTimes(location: CityLocation, year: number, month: number, day: number): DayPrayerTimes {
  const date = new Date(year, month - 1, day);
  const prayerTimes = new PrayerTimes(new Coordinates(location.lat, location.lng), date, getParameters(location.cc));
  const times = Object.fromEntries(PRAYERS.map((prayer) => [prayer, prayerTimes[prayer]])) as Record<PrayerName, Date>;

  return { date: new Date(Date.UTC(year, month - 1, day, 12)), times };
}

export function getMonthPrayerTimes(location: CityLocation, year: number, month: number) {
  const days = new Date(year, month, 0).getDate();

  return Array.from({ length: days }, (_, index) => getDayPrayerTimes(location, year, month, index + 1));
}

export function getNextPrayer(location: CityLocation, at: Date = new Date()) {
  const { year, month, day } = getCityDate(location, at);
  const today = getDayPrayerTimes(location, year, month, day);
  const upcoming = PRAYERS.filter((prayer) => prayer !== "sunrise").find(
    (prayer) => today.times[prayer] > at
  );
  if (upcoming) return { prayer: upcoming, time: today.times[upcoming] };

  const tomorrow = new Date(Date.UTC(year, month - 1, day + 1));
  const next = getDayPrayerTimes(location, tomorrow.getUTCFullYear(), tomorrow.getUTCMonth() + 1, tomorrow.getUTCDate());

  return { prayer: "fajr" as PrayerName, time: next.times.fajr };
}

export function getQiblaDirection(location: CityLocation) {
  return Qibla(new Coordinates(location.lat, location.lng));
}

export function getCompassPoint(degrees: number): CompassPoint {
  return COMPASS_POINTS[Math.round(degrees / 45) % 8];
}

export function getDistanceToKaaba(location: CityLocation) {
  const toRadians = (degrees: number) => (degrees * Math.PI) / 180;
  const dLat = toRadians(KAABA.lat - location.lat);
  const dLng = toRadians(KAABA.lng - location.lng);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(location.lat)) * Math.cos(toRadians(KAABA.lat)) * Math.sin(dLng / 2) ** 2;

  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function formatPrayerTime(date: Date, locale: string, timeZone: string) {
  return new Intl.DateTimeFormat(locale, { hour: "2-digit", minute: "2-digit", timeZone }).format(date);
}

// ICU has no Hijri month names for Sorani and prints "Jumada I" in Latin.
const HIJRI_LOCALE_FALLBACKS: Record<string, string> = { ckb: "ar" };

// Some locales print the era ("Hicri 15 Cemaziyelevvel 1448"); the label next
// to it already says Hijri.
export function formatHijriDate(date: Date, locale: string, timeZone: string) {
  const hijriLocale = HIJRI_LOCALE_FALLBACKS[locale] ?? locale;

  return new Intl.DateTimeFormat(`${hijriLocale}-u-ca-islamic-umalqura`, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone,
  })
    .formatToParts(date)
    .filter((part) => part.type !== "era")
    .map((part) => part.value)
    .join("")
    .trim();
}
