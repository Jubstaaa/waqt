import type { Metadata } from 'next'

import { getTranslations } from 'next-intl/server'
import { Suspense } from 'react'

import {
    generateCanonicalUrl,
    generateHreflangAlternates,
} from '@/lib/hreflang'
import { jsonLdScript } from '@/lib/site'
import { FAQ_INDEXES } from '@/lib/support'

import LegalPageHeader from '../../components/legal-page-header'
import SupportContent from '../../components/support-content'

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    const { locale } = await params
    const t = await getTranslations({ locale, namespace: 'support.metadata' })

    return {
        alternates: {
            canonical: generateCanonicalUrl(locale, '/support'),
            languages: generateHreflangAlternates('/support'),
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

    const faqItems = FAQ_INDEXES.map(index => ({
        '@type': 'Question',
        'acceptedAnswer': {
            '@type': 'Answer',
            'text': t(`faq.items.${index}.answer`),
        },
        'name': t(`faq.items.${index}.question`),
    }))

    const faqJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': faqItems,
    }

    return (
        <div className="min-h-screen bg-background">
            <script
                dangerouslySetInnerHTML={{ __html: jsonLdScript(faqJsonLd) }}
                type="application/ld+json"
            />

            <Suspense>
                <LegalPageHeader namespace="support" title={t('title')} />
            </Suspense>

            <SupportContent />
        </div>
    )
}
