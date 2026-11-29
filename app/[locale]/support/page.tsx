import type { Metadata } from 'next'

import { getTranslations } from 'next-intl/server'
import { Suspense } from 'react'

import { routing } from '@/i18n/routing'
import {
    generateCanonicalUrl,
    generateHreflangAlternates,
} from '@/lib/hreflang'

import LegalPageHeader from '../../components/legal-page-header'
import SupportContent from '../../components/support-content'

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    const { locale } = await params
    const t = await getTranslations({ locale, namespace: 'support.metadata' })

    const hreflangAlternates = generateHreflangAlternates('/support')

    return {
        alternates: {
            canonical: generateCanonicalUrl(locale, '/support'),
            languages: {
                ...hreflangAlternates,
                'x-default': generateCanonicalUrl(
                    routing.defaultLocale,
                    '/support'
                ),
            },
        },
        description: t('description'),
        title: t('title'),
    }
}

export default async function SupportPage({
    params,
}: {
    params: Promise<{ locale: string }>
}) {
    const { locale } = await params
    const t = await getTranslations({ locale, namespace: 'support' })

    const faqItems = []
    for (let i = 0; i < 7; i++) {
        faqItems.push({
            '@type': 'Question',
            'acceptedAnswer': {
                '@type': 'Answer',
                'text': t(`faq.items.${i}.answer`),
            },
            'name': t(`faq.items.${i}.question`),
        })
    }

    const faqJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': faqItems,
    }

    return (
        <div className="min-h-screen bg-background">
            <script
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
                type="application/ld+json"
            />

            <Suspense>
                <LegalPageHeader namespace="support" title={t('title')} />
            </Suspense>

            <SupportContent />
        </div>
    )
}
