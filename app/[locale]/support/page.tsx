import type { Metadata } from "next";
import { getTranslations, getLocale } from "next-intl/server";
import LegalPageHeader from "../../components/LegalPageHeader";
import SupportContent from "../../components/SupportContent";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: "support.metadata" });

  return {
    title: t("title"),
    description: t("description"),
  };
}

export default async function SupportPage() {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: "support" });

  // FAQ verilerini JSON-LD için hazırla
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

      <LegalPageHeader title={t("title")} namespace="support" />

      <SupportContent />
    </div>
  );
}
