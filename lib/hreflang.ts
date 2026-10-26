import { routing } from "@/i18n/routing";

const baseUrl = "https://waqt.haccoo.dev";

// Every URL carries a locale prefix and a trailing slash, matching
// `localePrefix: 'always'` and `trailingSlash: true`.
function localeUrl(locale: string, path: string) {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  const suffix = cleanPath === "/" ? "/" : `${cleanPath}/`;

  return `${baseUrl}/${locale}${suffix}`;
}

export function generateHreflangAlternates(
  path: string,
  locales: readonly string[] = routing.locales
) {
  const languages: Record<string, string> = {};

  locales.forEach((locale) => {
    languages[locale] = localeUrl(locale, path);
  });

  languages["x-default"] = localeUrl(routing.defaultLocale, path);

  return languages;
}

export function generateCanonicalUrl(locale: string, path: string) {
  return localeUrl(locale, path);
}
