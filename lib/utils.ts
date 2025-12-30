import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merges Tailwind CSS classes with proper conflict resolution
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Available image locales (languages that have image folders)
 */
const AVAILABLE_IMAGE_LOCALES = [
  "az",
  "de",
  "en",
  "es",
  "fr",
  "hr",
  "id",
  "kk",
  "ms",
  "nl",
  "pt",
  "ru",
  "sq",
  "sw",
  "tr",
  "zh",
] as const;

const DEFAULT_IMAGE_LOCALE = "en";

/**
 * Gets the localized image path for a given locale and filename.
 * Falls back to default locale (en) if the locale doesn't have images.
 *
 * @param locale - The current locale
 * @param filename - The image filename (e.g., "1.png", "2.png")
 * @returns The image path (e.g., "/images/en/1.png" or "/images/tr/1.png")
 */
export function getLocalizedImagePath(
  locale: string,
  filename: string
): string {
  // Check if locale has images, otherwise use default
  const imageLocale = AVAILABLE_IMAGE_LOCALES.includes(
    locale as (typeof AVAILABLE_IMAGE_LOCALES)[number]
  )
    ? locale
    : DEFAULT_IMAGE_LOCALE;

  return `/images/${imageLocale}/${filename}`;
}
