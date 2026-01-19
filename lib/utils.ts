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
 * Gets the localized image path for a given locale and filename.
 * Falls back to default locale (en) if the locale doesn't have images.
 *
 * @param locale - The current locale
 * @param filename - The image filename (e.g., "1.webp", "2.webp")
 * @returns The image path (e.g., "/images/en/1.webp" or "/images/tr/1.webp")
 */
export function getLocalizedImagePath(
  locale: string,
  filename: string
): string {
  // Check if locale has images, otherwise use default
  const imageLocale = routing.locales.includes(
    locale as (typeof routing.locales)[number]
  )
    ? locale
    : routing.defaultLocale;

  return `/images/${imageLocale}/${filename}`;
}
