import type { HighLatitudeRule, Madhab, Rounding } from "adhan";

export type PrayerName = "fajr" | "sunrise" | "dhuhr" | "asr" | "maghrib" | "isha";

export type MethodName =
  | "algeria"
  | "bahrain"
  | "dubai"
  | "egyptian"
  | "franceUOIF"
  | "indonesia"
  | "jordan"
  | "karachi"
  | "kuwait"
  | "malaysia"
  | "morocco"
  | "muslimWorldLeague"
  | "northAmerica"
  | "portugal"
  | "qatar"
  | "russia"
  | "singapore"
  | "tehran"
  | "tunisia"
  | "turkiye"
  | "ummAlQura";

export interface MethodSettings {
  fajrAngle: number;
  ishaAngle: number;
  ishaInterval?: number;
  maghribAngle?: number;
  madhab?: (typeof Madhab)[keyof typeof Madhab];
  highLatitudeRule?: (typeof HighLatitudeRule)["MiddleOfTheNight" | "SeventhOfTheNight" | "TwilightAngle"];
  rounding?: (typeof Rounding)[keyof typeof Rounding];
  methodAdjustments?: Partial<Record<PrayerName, number>>;
}

export interface CityLocation {
  cc: string;
  lat: number;
  lng: number;
  tz: string;
}

export interface City extends CityLocation {
  id: string;
  slug: string;
  country: string;
  admin1: string;
  population: number;
  names: Record<string, string>;
}

export interface DayPrayerTimes {
  date: Date;
  times: Record<PrayerName, Date>;
}
