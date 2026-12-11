import type { Metadata } from 'next'

import { setRequestLocale } from 'next-intl/server'

import { pageAlternates } from '@/lib/hreflang'

import AdditionalFeatures from '../components/additional-features'
import CTA from '../components/cta'
import Features from '../components/features'
import Hero from '../components/hero'

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    const { locale } = await params

    return pageAlternates(locale, '/')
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
