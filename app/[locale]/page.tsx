import Hero from "../components/Hero";
import Features from "../components/Features";
import AdditionalFeatures from "../components/AdditionalFeatures";
import CTA from "../components/CTA";
import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { generateCanonicalUrl, generateHreflangAlternates } from "@/lib/hreflang";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return {
    alternates: {
      canonical: generateCanonicalUrl(locale, "/"),
      languages: generateHreflangAlternates("/"),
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
