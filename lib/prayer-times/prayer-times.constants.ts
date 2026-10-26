import { HighLatitudeRule, Madhab, Rounding } from "adhan";

import type { MethodName, MethodSettings, PrayerName } from "./prayer-times.types";

export const PRAYERS: PrayerName[] = ["fajr", "sunrise", "dhuhr", "asr", "maghrib", "isha"];

export const KAABA = { lat: 21.4225, lng: 39.8262 };

// Mirrors CalculationMethodX.settings in the app so the site shows the same
// times a new user sees right after picking that city.
export const METHODS: Record<MethodName, MethodSettings> = {
  algeria: { fajrAngle: 18, ishaAngle: 17 },
  bahrain: { fajrAngle: 18, ishaAngle: 18, methodAdjustments: { dhuhr: 1 } },
  dubai: { fajrAngle: 18.2, ishaAngle: 18.2, methodAdjustments: { sunrise: -3, dhuhr: 3, asr: 3, maghrib: 3 } },
  egyptian: { fajrAngle: 19.5, ishaAngle: 17.5, methodAdjustments: { dhuhr: 1 } },
  franceUOIF: { fajrAngle: 12, ishaAngle: 12 },
  indonesia: {
    fajrAngle: 20,
    ishaAngle: 18,
    methodAdjustments: { fajr: 2, sunrise: 2, dhuhr: 2, asr: 2, maghrib: 2, isha: 2 },
  },
  jordan: { fajrAngle: 18, ishaAngle: 18, methodAdjustments: { maghrib: 5 } },
  karachi: { fajrAngle: 18, ishaAngle: 18, madhab: Madhab.Hanafi, methodAdjustments: { dhuhr: 1 } },
  kuwait: { fajrAngle: 18, ishaAngle: 17.5 },
  malaysia: {
    fajrAngle: 20,
    ishaAngle: 18,
    methodAdjustments: { fajr: 3, sunrise: 3, dhuhr: 3, asr: 3, maghrib: 3, isha: 3 },
  },
  morocco: { fajrAngle: 19, ishaAngle: 17, methodAdjustments: { sunrise: -3, dhuhr: 5, maghrib: 5 } },
  muslimWorldLeague: { fajrAngle: 18, ishaAngle: 17, methodAdjustments: { dhuhr: 1 } },
  northAmerica: { fajrAngle: 15, ishaAngle: 15, methodAdjustments: { dhuhr: 1 } },
  portugal: { fajrAngle: 18, ishaAngle: 0, ishaInterval: 77, methodAdjustments: { maghrib: 3 } },
  qatar: { fajrAngle: 18, ishaAngle: 0, ishaInterval: 90 },
  russia: {
    fajrAngle: 18,
    ishaAngle: 17,
    madhab: Madhab.Hanafi,
    highLatitudeRule: HighLatitudeRule.SeventhOfTheNight,
    methodAdjustments: { dhuhr: 1 },
  },
  singapore: { fajrAngle: 20, ishaAngle: 18, rounding: Rounding.Up, methodAdjustments: { dhuhr: 1 } },
  tehran: { fajrAngle: 17.7, ishaAngle: 14, maghribAngle: 4.5 },
  tunisia: { fajrAngle: 18, ishaAngle: 18 },
  turkiye: { fajrAngle: 18, ishaAngle: 17, methodAdjustments: { sunrise: -7, dhuhr: 5, asr: 4, maghrib: 7 } },
  ummAlQura: { fajrAngle: 18.5, ishaAngle: 0, ishaInterval: 90 },
};

export const METHOD_LABELS: Record<MethodName, string> = {
  algeria: "Algeria",
  bahrain: "Bahrain",
  dubai: "Dubai",
  egyptian: "Egyptian General Authority of Survey",
  franceUOIF: "UOIF (France)",
  indonesia: "Kemenag (Indonesia)",
  jordan: "Jordan",
  karachi: "University of Islamic Sciences, Karachi",
  kuwait: "Kuwait",
  malaysia: "JAKIM (Malaysia)",
  morocco: "Morocco",
  muslimWorldLeague: "Muslim World League",
  northAmerica: "ISNA (North America)",
  portugal: "Portugal",
  qatar: "Qatar",
  russia: "Spiritual Administration of Muslims of Russia",
  singapore: "MUIS (Singapore)",
  tehran: "Institute of Geophysics, University of Tehran",
  tunisia: "Tunisia",
  turkiye: "Diyanet (Türkiye)",
  ummAlQura: "Umm al-Qura, Makkah",
};

// PrayerTimeHelper.getSettingsByCountry in the app. Countries missing here fall
// back to the Muslim World League, as they do in the app.
export const COUNTRY_METHODS: Record<string, MethodName> = {
  TR: "turkiye", CY: "turkiye", AZ: "turkiye", BA: "turkiye", MK: "turkiye",
  XK: "turkiye", AL: "turkiye", BG: "turkiye", GR: "turkiye",
  SA: "ummAlQura", YE: "ummAlQura", OM: "ummAlQura",
  BH: "bahrain", AE: "dubai", QA: "qatar", KW: "kuwait", JO: "jordan",
  EG: "egyptian", SD: "egyptian", LY: "egyptian", LB: "egyptian", SY: "egyptian",
  PS: "egyptian", IQ: "egyptian", NG: "egyptian", SN: "egyptian", ML: "egyptian",
  NE: "egyptian", SO: "egyptian", ET: "egyptian", KE: "egyptian", TZ: "egyptian",
  DJ: "egyptian", ER: "egyptian",
  PK: "karachi", BD: "karachi", AF: "karachi", IN: "karachi", LK: "karachi", MV: "karachi",
  MY: "malaysia", BN: "malaysia", ID: "indonesia",
  SG: "singapore", TH: "singapore", PH: "singapore",
  MA: "morocco", TN: "tunisia", DZ: "algeria", IR: "tehran",
  US: "northAmerica", CA: "northAmerica", FR: "franceUOIF",
  RU: "russia", CN: "russia", UZ: "russia", KZ: "russia", KG: "russia", TJ: "russia", TM: "russia",
  PT: "portugal",
};

export const TWILIGHT_ANGLE_COUNTRIES = new Set([
  "GB", "DE", "NL", "BE", "AT", "CH", "SE", "NO", "DK", "FI", "ES", "IT",
]);

// Which site locales a city page is published in, besides English. A Berlin
// page in Hausa would be thin, duplicate content; a Berlin page in Turkish is
// what the large Turkish community there actually searches for.
export const COUNTRY_LOCALES: Record<string, string[]> = {
  TR: ["tr"], CY: ["tr"], AZ: ["az"],
  SA: ["ar"], AE: ["ar"], QA: ["ar"], KW: ["ar"], BH: ["ar"], OM: ["ar"], YE: ["ar"],
  JO: ["ar"], EG: ["ar"], SD: ["ar"], LY: ["ar"], LB: ["ar"], SY: ["ar"], PS: ["ar"],
  MA: ["ar", "fr"], TN: ["ar", "fr"], DZ: ["ar", "fr"], MR: ["ar", "fr"], IQ: ["ar", "ckb"],
  IR: ["fa"], AF: ["fa", "ps"], PK: ["ur"], IN: ["hi"], BD: ["bn"],
  ID: ["id"], MY: ["ms"], BN: ["ms"], SG: ["ms", "zh"],
  BA: ["bs"], AL: ["sq"], XK: ["sq"], MK: ["sq"],
  UZ: ["uz"], RU: ["ru"], KZ: ["ru"], KG: ["ru"], TJ: ["ru"], TM: ["ru"], BY: ["ru"],
  DE: ["de", "tr"], AT: ["de", "tr"], CH: ["de", "fr", "it", "tr"],
  FR: ["fr", "tr"], BE: ["fr", "nl", "tr"], NL: ["nl", "tr"],
  ES: ["es"], MX: ["es"], AR: ["es"], CO: ["es"], PE: ["es"], CL: ["es"], VE: ["es"],
  EC: ["es"], GT: ["es"], CU: ["es"], BO: ["es"], DO: ["es"], HN: ["es"], PY: ["es"],
  SV: ["es"], NI: ["es"], CR: ["es"], PA: ["es"], UY: ["es"],
  PT: ["pt"], BR: ["pt"], AO: ["pt"], MZ: ["pt"],
  IT: ["it"], ET: ["am"], NG: ["ha"], NE: ["ha", "fr"], SO: ["so"], DJ: ["so", "fr"],
  KE: ["sw"], TZ: ["sw"], CN: ["zh"], TW: ["zh"], HK: ["zh"], JP: ["ja"], KR: ["ko"],
  NO: ["nb"], SE: ["sv"], TH: ["th"],
  SN: ["fr"], ML: ["fr"], CI: ["fr"], BF: ["fr"], GN: ["fr"], TD: ["fr"], CM: ["fr"],
  CD: ["fr"], CG: ["fr"], GA: ["fr"], BJ: ["fr"], TG: ["fr"],
};

// Admin-1 codes (GeoNames) for Indian states whose own language the site has.
export const INDIA_STATE_LOCALES: Record<string, string> = { "13": "ml", "25": "ta" };
