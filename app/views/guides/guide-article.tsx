import { getTranslations } from "next-intl/server";

import DownloadButtons from "@/app/components/ui/DownloadButtons";
import { rtlLocales } from "@/i18n/routing";
import { generateCanonicalUrl } from "@/lib/hreflang";

import GuidesHeader from "./guides-header";
import type { GuideArticleProps } from "./guides.types";

export default async function GuideArticle({ guide }: GuideArticleProps) {
  const t = await getTranslations("guides");

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    inLanguage: guide.locale,
    mainEntityOfPage: generateCanonicalUrl(guide.locale, `/guides/${guide.slug}`),
    author: { "@type": "Organization", name: "Haccoo", url: "https://haccoo.dev" },
    publisher: { "@type": "Organization", name: "Haccoo", url: "https://haccoo.dev" },
  };

  return (
    <main className="min-h-screen bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <GuidesHeader title={guide.title} description={guide.description} current={guide.title} />
      <div className="container mx-auto max-w-3xl px-4 md:px-6 pb-20">
        <article
          lang={guide.locale}
          dir={rtlLocales.includes(guide.locale) ? "rtl" : "ltr"}
          className="prose max-w-none"
          dangerouslySetInnerHTML={{ __html: guide.html }}
        />
        <section className="mt-16 rounded-3xl bg-waqt-primary/10 border border-waqt-primary/30 p-6 md:p-10 text-center">
          <h2 className="mb-3 text-2xl md:text-3xl font-black text-foreground">{t("ctaTitle")}</h2>
          <p className="mx-auto mb-8 max-w-xl text-foreground-secondary">{t("ctaDescription")}</p>
          <DownloadButtons size="medium" />
        </section>
      </div>
    </main>
  );
}
