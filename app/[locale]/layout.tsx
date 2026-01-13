import * as React from "react";
import { NextIntlClientProvider } from "next-intl";
import {
  getMessages,
  setRequestLocale,
  getTranslations,
} from "next-intl/server";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import Footer from "../components/Footer";
import { Nunito } from "next/font/google";
import type { Metadata } from "next";
import "../globals.css";
import LanguageSwitcher from "../components/LanguageSwitcher";
import { generateHreflangAlternates } from "@/lib/hreflang";
import { headers } from "next/headers";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  const headersList = await headers();
  const headerPathname = headersList.get("x-pathname");
  const fullPathname = headerPathname || "/";

  const cleanPath = fullPathname.replace(new RegExp(`^/${locale}`), "") || "/";

  // Default locale için path'e locale ekleme
  const canonicalPath =
    locale === routing.defaultLocale
      ? `${cleanPath === "/" ? "" : cleanPath}`
      : `/${locale}${cleanPath === "/" ? "" : cleanPath}`;

  return {
    title: t("title"),
    description: t("description"),
    keywords: t.raw("keywords") as string[],
    authors: [{ name: "Haccoo", url: "https://haccoo.dev" }],
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    alternates: {
      canonical: `https://waqt.haccoo.dev${canonicalPath}`,
      languages: generateHreflangAlternates(cleanPath),
    },
    openGraph: {
      title: t("openGraph.title"),
      description: t("openGraph.description"),
      type: t("openGraph.type") as "website",
      locale: t("openGraph.locale"),
      url: `https://waqt.haccoo.dev${canonicalPath}`,
      siteName: "WAQT",
    },
    twitter: {
      card: t("twitter.card") as "summary_large_image",
      title: t("twitter.title"),
      description: t("twitter.description"),
    },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  // Ensure that the incoming `locale` is valid
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  // Enable static rendering
  setRequestLocale(locale);

  const messages = await getMessages();

  // RTL languages
  const rtlLocales = ["ar", "fa", "ur", "ckb"];
  const dir = rtlLocales.includes(locale) ? "rtl" : "ltr";

  return (
    <html lang={locale} dir={dir}>
      <body className={`${nunito.variable} antialiased`}>
        <NextIntlClientProvider messages={messages}>
          {/* Language Switcher - Fixed Position */}
          <React.Suspense fallback={null}>
            <LanguageSwitcher />
          </React.Suspense>
          {children}
          <React.Suspense fallback={null}>
            <Footer />
          </React.Suspense>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
