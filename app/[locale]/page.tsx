import type { Metadata } from 'next'

import { setRequestLocale } from 'next-intl/server'

import { routing } from '@/i18n/routing'
import {
    generateCanonicalUrl,
    generateHreflangAlternates,
} from '@/lib/hreflang'

import AdditionalFeatures from '../components/AdditionalFeatures'
import CTA from '../components/CTA'
import Features from '../components/Features'
import Hero from '../components/Hero'

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    const { locale } = await params

    const hreflangAlternates = generateHreflangAlternates('/')

    return {
        alternates: {
            canonical: generateCanonicalUrl(locale, '/'),
            languages: {
                ...hreflangAlternates,
                'x-default': generateCanonicalUrl(routing.defaultLocale, '/'),
            },
        },
    }
}

export default async function Home({
    params,
}: {
    params: Promise<{ locale: string }>
}) {
    const { locale } = await params

    // eslint-disable-next-line @typescript-eslint/no-deprecated -- next-intl points at next/root-params, which is a routing change and belongs in its own PR
    setRequestLocale(locale)

    return (
        <main className="min-h-screen">
            <Hero />
            <Features />
            <AdditionalFeatures />
            <CTA />
        </main>
    )
}
