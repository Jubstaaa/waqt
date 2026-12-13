import type { Metadata } from 'next'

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

export default function Home() {
    return (
        <main className="min-h-screen">
            <Hero />
            <Features />
            <AdditionalFeatures />
            <CTA />
        </main>
    )
}
