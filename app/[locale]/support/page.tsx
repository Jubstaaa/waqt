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

  return (
    <div className="min-h-screen bg-background">
      <LegalPageHeader
        title={t("title")}
        namespace="support"
      />

      <SupportContent />
    </div>
  );
}

