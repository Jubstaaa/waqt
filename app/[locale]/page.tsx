import Hero from "../components/Hero";
import Features from "../components/Features";
import AdditionalFeatures from "../components/AdditionalFeatures";
import CTA from "../components/CTA";
import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { generateCanonicalUrl, generateHreflangAlternates } from "@/lib/hreflang";
import { routing } from "@/i18n/routing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  const hreflangAlternates = generateHreflangAlternates("/");

  return {
    alternates: {
      canonical: generateCanonicalUrl(locale, "/"),
      languages: {
        ...hreflangAlternates,
        "x-default": generateCanonicalUrl(routing.defaultLocale, "/"),
      },
    },
  };
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  // Enable static rendering
  setRequestLocale(locale);

  return (
    <main className="min-h-screen">
      <Hero />
      <Features />
      <AdditionalFeatures />
      <CTA />
    </main>
  );
}
