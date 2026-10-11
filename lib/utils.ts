import { routing } from "@/i18n/routing";
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merges Tailwind CSS classes with proper conflict resolution
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * The screenshots live in the waqt Space rather than public/, the same way the
 * other migrated sites hold their media. They are ~21MB across 34 locales, which
 * is most of what a deploy would otherwise rsync to the droplet on every push.
 *
 * Hardcoded rather than read from an env var on purpose: NEXT_PUBLIC_* values are
 * baked in at build time, so a wrong one only shows up after a deploy. As a
 * constant it lands in the bundle where CI can grep for it before shipping.
 */
export const CDN_BASE_URL = "https://waqt.fra1.cdn.digitaloceanspaces.com";

// ko, ja, nb, ps, sv and th have translations but no screenshots yet.
const SCREENSHOT_LOCALES: string[] = [
  "ar",
  "az",
  "bn",
  "bs",
  "en",
  "zh",
  "fr",
  "de",
  "es",
  "fa",
  "hi",
  "id",
  "ckb",
  "ml",
  "ms",
  "nl",
  "pt",
  "ru",
  "sq",
  "sw",
  "ta",
  "tr",
  "ur",
  "uz",
  "it",
  "am",
  "ha",
  "so",
];

/**
 * Gets the localized image URL for a given locale and filename.
 * Falls back to default locale (en) if the locale doesn't have images.
 *
 * @param locale - The current locale
 * @param filename - The image filename (e.g., "1.webp", "2.webp")
 * @returns The absolute CDN URL for the image
 */
export function getLocalizedImagePath(
  locale: string,
  filename: string
): string {
  const imageLocale = SCREENSHOT_LOCALES.includes(locale)
    ? locale
    : routing.defaultLocale;

  return `${CDN_BASE_URL}/images/${imageLocale}/${filename}`;
}
