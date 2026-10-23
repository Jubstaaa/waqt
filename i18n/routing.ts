import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  // A list of all locales that are supported
  locales: [
    "ar", // Arabic (SA)
    "az", // Azerbaijani (AZ)
    "bn", // Bengali (BD)
    "bs", // Bosnian (BA)
    "en", // English (US) - default
    "zh", // Chinese (CN)
    "fr", // French (FR)
    "de", // German (DE)
    "es", // Spanish (ES)
    "fa", // Persian (IR)
    "hi", // Hindi (IN)
    "id", // Indonesian (ID)
    "ckb", // Kurdish
    "ml", // Malayalam (IN)
    "ms", // Malay (MY)
    "nl", // Dutch (NL)
    "pt", // Portuguese (PT)
    "ru", // Russian (RU)
    "sq", // Albanian (AL)
    "sw", // Swahili (KE)
    "ta", // Tamil (IN)
    "tr", // Turkish (TR)
    "ur", // Urdu (PK)
    "uz", // Uzbek (UZ)
    "it", // Italian (IT)
    "am", // Amharic (ET)
    "ha", // Hausa (NG)
    "so", // Somali (SO)
    "ko", // Korean (KR)
    "ja", // Japanese (JP)
    "nb", // Norwegian Bokmål (NO)
    "ps", // Pashto (AF)
    "sv", // Swedish (SE)
    "th", // Thai (TH)
  ],

  // Used when no locale matches
  defaultLocale: "en",

  // Static export has no middleware, so every locale needs an explicit prefix.
  localePrefix: "always",

  // The Worker reads this on / to send a returning visitor back to their language;
  // next-intl's default is a session cookie, which forgets it on restart.
  localeCookie: {
    maxAge: 60 * 60 * 24 * 365,
  },
});

export const rtlLocales: string[] = ["ar", "fa", "ur", "ckb", "ps"];
