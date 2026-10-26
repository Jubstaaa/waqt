import type { City, CityLocation, PrayerName } from "@/lib/prayer-times/prayer-times.types";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface PrayerTimesHeaderProps {
  title: string;
  description?: string;
  breadcrumbs: BreadcrumbItem[];
}

export interface TodayPrayerTimesProps {
  location: CityLocation;
  hijriDate: string;
  times: Record<PrayerName, string>;
}

export interface CityLinksProps {
  title?: string;
  cities: City[];
}

export interface MonthlyTimetableProps {
  city: City;
  year: number;
  month: number;
  today: number;
}

export interface CityPrayerTimesProps {
  city: City;
}

export interface CountryPrayerTimesProps {
  country: string;
}
