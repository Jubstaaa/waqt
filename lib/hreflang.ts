import { routing } from "@/i18n/routing";

const baseUrl = "https://waqt.haccoo.dev"; // Kendi domainin

export function generateHreflangAlternates(path: string) {
  const languages: Record<string, string> = {};

  // Path zaten '/' ile başlıyorsa çift slash olmasın diye temizliyoruz
  const cleanPath = path.startsWith("/") ? path : `/${path}`;

  routing.locales.forEach((locale) => {
    // Default locale için path'e locale ekleme
    if (locale === routing.defaultLocale) {
      languages[locale] = `${baseUrl}${cleanPath === "/" ? "" : cleanPath}`;
    } else {
      languages[locale] = `${baseUrl}/${locale}${
        cleanPath === "/" ? "" : cleanPath
      }`;
    }
  });

  // x-default genelde İngilizce veya dil seçimi olmayan ana sayfa olur
  languages["x-default"] = `${baseUrl}${cleanPath === "/" ? "" : cleanPath}`;

  return languages;
}
