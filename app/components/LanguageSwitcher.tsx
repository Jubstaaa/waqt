"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { motion } from "framer-motion";
import { FaGlobe } from "react-icons/fa";
import { useState } from "react";

const languages = [
  { code: "ar", name: "العربية", flag: "🇸🇦" },
  { code: "az", name: "Azərbaycan", flag: "🇦🇿" },
  { code: "bn", name: "বাংলা", flag: "🇧🇩" },
  { code: "bs", name: "Bosanski", flag: "🇧🇦" },
  { code: "zh", name: "中文", flag: "🇨🇳" },
  { code: "en", name: "English", flag: "🇬🇧" },
  { code: "fr", name: "Français", flag: "🇫🇷" },
  { code: "de", name: "Deutsch", flag: "🇩🇪" },
  { code: "es", name: "Español", flag: "🇪🇸" },
  { code: "fa", name: "فارسی", flag: "🇮🇷" },
  { code: "hi", name: "हिन्दी", flag: "🇮🇳" },
  { code: "id", name: "Bahasa Indonesia", flag: "🇮🇩" },
  { code: "ku", name: "کوردی", flag: "🇮🇶" },
  { code: "ml", name: "മലയാളം", flag: "🇮🇳" },
  { code: "ms", name: "Bahasa Melayu", flag: "🇲🇾" },
  { code: "nl", name: "Nederlands", flag: "🇳🇱" },
  { code: "pt", name: "Português", flag: "🇵🇹" },
  { code: "ru", name: "Русский", flag: "🇷🇺" },
  { code: "sq", name: "Shqip", flag: "🇦🇱" },
  { code: "sw", name: "Kiswahili", flag: "🇰🇪" },
  { code: "ta", name: "தமிழ்", flag: "🇮🇳" },
  { code: "tr", name: "Türkçe", flag: "🇹🇷" },
  { code: "ur", name: "اردو", flag: "🇵🇰" },
  { code: "uz", name: "Oʻzbek", flag: "🇺🇿" },
];

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const currentLanguage = languages.find((lang) => lang.code === locale);

  // RTL languages
  const rtlLocales = ["ar", "fa", "ur", "ku"];
  const isRTL = rtlLocales.includes(locale);

  const switchLanguage = (newLocale: string) => {
    if (newLocale === locale) {
      setIsOpen(false);
      return;
    }

    // Use next-intl's router which handles locale switching automatically
    router.push(pathname, { locale: newLocale });
    setIsOpen(false);
  };

  return (
    <div className="relative">
      {/* Trigger Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl text-white hover:bg-white/20 transition-all"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <FaGlobe className="w-4 h-4" />
        <span className="hidden sm:inline font-semibold">
          {currentLanguage?.flag} {currentLanguage?.name}
        </span>
        <span className="sm:hidden font-semibold">{currentLanguage?.flag}</span>
      </motion.button>

      {/* Dropdown */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />

          {/* Menu */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`absolute top-full mt-2 bg-white rounded-xl shadow-xl border border-neutral-200 z-50 min-w-[160px] max-h-[400px] overflow-y-auto ${
              isRTL ? "left-0" : "right-0"
            }`}
          >
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => switchLanguage(lang.code)}
                className={`w-full px-4 py-3 flex items-center gap-3 transition-colors ${
                  locale === lang.code
                    ? "bg-waqt-primary text-white"
                    : "hover:bg-neutral-100 text-neutral-800"
                } ${isRTL ? "text-right" : "text-left"}`}
              >
                <span className="text-xl">{lang.flag}</span>
                <span className="font-semibold">{lang.name}</span>
                {locale === lang.code && (
                  <span className={`text-sm ${isRTL ? "mr-auto" : "ml-auto"}`}>
                    ✓
                  </span>
                )}
              </button>
            ))}
          </motion.div>
        </>
      )}
    </div>
  );
}
