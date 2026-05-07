import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import LegalPageHeader from "../../components/LegalPageHeader";
import SupportContent from "../../components/SupportContent";
import { Suspense } from "react";
import { generateCanonicalUrl, generateHreflangAlternates } from "@/lib/hreflang";
import { routing } from "@/i18n/routing";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "support.metadata" });

  const hreflangAlternates = generateHreflangAlternates("/support");

  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: generateCanonicalUrl(locale, "/support"),
      languages: {
        ...hreflangAlternates,
        "x-default": generateCanonicalUrl(routing.defaultLocale, "/support"),
      },
    },
  };
}

export default async function SupportPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "support" });

  const faqItems = [];
  for (let i = 0; i < 7; i++) {
    faqItems.push({
      "@type": "Question",
      name: t(`faq.items.${i}.question`),
      acceptedAnswer: {
        "@type": "Answer",
        text: t(`faq.items.${i}.answer`),
      },
    });
  }

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems,
  };

  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

<Suspense >
      <LegalPageHeader title={t("title")} namespace="support" />
</Suspense>


      <SupportContent />
    </div>
  );
}
