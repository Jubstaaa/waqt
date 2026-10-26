import { routing } from "@/i18n/routing";
import { localePath } from "@/lib/hreflang";

import citiesData from "./cities.json";
import { COUNTRY_LOCALES, INDIA_STATE_LOCALES } from "./prayer-times.constants";
import type { City } from "./prayer-times.types";

const cities = citiesData as City[];

export function getCityLocales(city: City) {
  const locales = new Set([routing.defaultLocale, ...(COUNTRY_LOCALES[city.cc] ?? [])]);
  const stateLocale = city.cc === "IN" ? INDIA_STATE_LOCALES[city.admin1] : undefined;
  if (stateLocale) locales.add(stateLocale);

  return [...locales];
}

export function hasCityPage(city: City, locale: string) {
  return getCityLocales(city).includes(locale);
}

export function getCitiesForLocale(locale: string) {
  return cities.filter((city) => hasCityPage(city, locale));
}

export function getCountryLocales(country: string) {
  return [...new Set(getCountryCities(country).flatMap(getCityLocales))];
}

export function getCountries() {
  return [...new Map(cities.map((city) => [city.country, city.cc])).entries()].map(([country, cc]) => ({ country, cc }));
}

export function getCityCount() {
  return cities.length;
}

export function findCity(country: string, slug: string) {
  return cities.find((city) => city.country === country && city.slug === slug);
}

export function getCountryCities(country: string) {
  return cities.filter((city) => city.country === country);
}

export function getNearbyCities(city: City, locale: string, limit = 8) {
  const distance = (other: City) => (other.lat - city.lat) ** 2 + ((other.lng - city.lng) * Math.cos((city.lat * Math.PI) / 180)) ** 2;

  return cities
    .filter((other) => other.id !== city.id && hasCityPage(other, locale))
    .sort((a, b) => distance(a) - distance(b))
    .slice(0, limit);
}

export function getCityName(city: City, locale: string) {
  return city.names[locale] ?? city.names.en;
}

export function getCountryName(cc: string, locale: string) {
  return new Intl.DisplayNames([locale, routing.defaultLocale], { type: "region" }).of(cc) ?? cc;
}

export function getCountryHref(country: string, locale: string) {
  const pageLocale = getCountryLocales(country).includes(locale) ? locale : routing.defaultLocale;

  return localePath(pageLocale, `/prayer-times/${country}`);
}

// A city link in a locale that has no page for that city points at the
// English page instead, so a directory in e.g. Malayalam is never empty.
export function getCityHref(city: City, locale: string) {
  const pageLocale = hasCityPage(city, locale) ? locale : routing.defaultLocale;

  return localePath(pageLocale, `/prayer-times/${city.country}/${city.slug}`);
}
