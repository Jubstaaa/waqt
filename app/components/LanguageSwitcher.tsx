"use client";

import * as React from "react";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { rtlLocales } from "@/i18n/routing";
import { useSearchParams } from "next/navigation";
import { FaGlobe } from "react-icons/fa";

const languages = [
  { code: "ar", name: "العربية" },
  { code: "az", name: "Azərbaycan" },
  { code: "bn", name: "বাংলা" },
  { code: "bs", name: "Bosanski" },
  { code: "zh", name: "中文" },
  { code: "en", name: "English" },
  { code: "fr", name: "Français" },
  { code: "de", name: "Deutsch" },
  { code: "es", name: "Español" },
  { code: "fa", name: "فارسی" },
  { code: "hi", name: "हिन्दी" },
  { code: "id", name: "Bahasa Indonesia" },
  { code: "ckb", name: "کوردی" },
  { code: "ml", name: "മലയാളം" },
  { code: "ms", name: "Bahasa Melayu" },
  { code: "nl", name: "Nederlands" },
  { code: "pt", name: "Português" },
  { code: "ru", name: "Русский" },
  { code: "sq", name: "Shqip" },
  { code: "sw", name: "Kiswahili" },
  { code: "ta", name: "தமிழ்" },
  { code: "tr", name: "Türkçe" },
  { code: "ur", name: "اردو" },
  { code: "uz", name: "Oʻzbek" },
  { code: "it", name: "Italiano" },
  { code: "am", name: "አማርኛ" },
  { code: "ha", name: "Hausa" },
  { code: "so", name: "Soomaali" },
  { code: "ko", name: "한국어" },
  { code: "ja", name: "日本語" },
  { code: "nb", name: "Norsk bokmål" },
  { code: "ps", name: "پښتو" },
  { code: "sv", name: "Svenska" },
  { code: "th", name: "ไทย" },
];

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isOpen, setIsOpen] = React.useState(false);

  // Embedded modda language selector'ı gizle
  const isEmbedded = searchParams.has("embedded");

  const currentLanguage = languages.find((lang) => lang.code === locale);

  // Embedded modda component'i render etme
  if (isEmbedded) {
    return null;
  }

  const isRTL = rtlLocales.includes(locale);

  const switchLanguage = (newLocale: string) => {
    if (newLocale === locale) {
      setIsOpen(false);
      return;
    }

    // Country and city prayer pages exist only in some locales and ship without
    // RSC payloads, so they switch with a full load to the page's own hreflang
    // alternate, or to that locale's prayer times directory when there is none.
    if (pathname.startsWith("/prayer-times/")) {
      const alternate = document.querySelector<HTMLLinkElement>(
        `link[rel="alternate"][hreflang="${newLocale}"]`
      );
      window.location.assign(
        alternate ? new URL(alternate.href).pathname : `/${newLocale}/prayer-times/`
      );
      return;
    }

    // Use next-intl's router which handles locale switching automatically
    router.push(pathname, { locale: newLocale });
    setIsOpen(false);
  };

  return (
    <div className="relative">
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label={`Change language (Current: ${currentLanguage?.name})`}
        aria-expanded={isOpen}
        aria-haspopup="true"
        className="absolute top-6 right-6 z-50 flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl text-white hover:bg-white/20 transition-all"
      >
        <FaGlobe className="w-4 h-4" aria-hidden="true" />
        <span className="hidden sm:inline font-semibold">
          {currentLanguage?.name}
        </span>
      </button>

      {/* Dropdown */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />

          {/* Menu */}
          <div
            role="menu"
            aria-label="Language selection"
            className={`absolute top-full mt-2 bg-white rounded-xl shadow-xl border border-neutral-200 z-50 min-w-[160px] max-h-[400px] overflow-y-auto ${
              isRTL ? "left-0" : "right-0"
            }`}
          >
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => switchLanguage(lang.code)}
                role="menuitem"
                aria-label={`Switch to ${lang.name}`}
                aria-current={locale === lang.code ? "true" : "false"}
                className={`w-full px-4 py-3 flex items-center gap-3 transition-colors ${
                  locale === lang.code
                    ? "bg-waqt-primary text-white"
                    : "hover:bg-neutral-100 text-neutral-800"
                } ${isRTL ? "text-right" : "text-left"}`}
              >
                <span className="font-semibold">{lang.name}</span>
                {locale === lang.code && (
                  <span
                    className={`text-sm ${isRTL ? "mr-auto" : "ml-auto"}`}
                    aria-hidden="true"
                  >
                    ✓
                  </span>
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
