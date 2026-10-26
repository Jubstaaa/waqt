import type { Metadata } from "next";

import { generateCanonicalUrl, generateHreflangAlternates } from "@/lib/hreflang";

import { GUIDE_LOCALES, getGuideLocale } from "./guides";

// A locale without its own copy renders the English text, so it points its
// canonical at the English page and stays out of the index.
export function getGuideAlternates(locale: string, path: string): Pick<Metadata, "alternates" | "robots"> {
  const hasOwnCopy = GUIDE_LOCALES.includes(locale);

  return {
    alternates: {
      canonical: generateCanonicalUrl(getGuideLocale(locale), path),
      languages: generateHreflangAlternates(path, GUIDE_LOCALES),
    },
    ...(hasOwnCopy ? {} : { robots: { index: false, follow: true } }),
  };
}
