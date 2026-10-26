import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import GuideArticle from "@/app/views/guides/guide-article";
import { GUIDE_SLUGS, getGuide } from "@/lib/guides/guides";
import { getGuideAlternates } from "@/lib/guides/guides.metadata";

interface GuidePageParams {
  params: Promise<{ locale: string; slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: GuidePageParams): Promise<Metadata> {
  const { locale, slug } = await params;
  const guide = getGuide(slug, locale);

  return {
    title: `${guide.title} | WAQT`,
    description: guide.description,
    ...getGuideAlternates(locale, `/guides/${slug}`),
    openGraph: { title: guide.title, description: guide.description, type: "article", siteName: "WAQT" },
  };
}

export default async function GuidePage({ params }: GuidePageParams) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  return <GuideArticle guide={getGuide(slug, locale)} />;
}
