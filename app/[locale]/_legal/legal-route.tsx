import type { Metadata } from 'next'

import { getTranslations } from 'next-intl/server'
import { Suspense } from 'react'

import LegalPageHeader from '@/app/components/legal-page-header'
import {
    generateCanonicalUrl,
    generateHreflangAlternates,
} from '@/lib/hreflang'
import { getLegalHtml, type LegalPage } from '@/lib/legal'

interface Props {
    params: Promise<{ locale: string }>
}

export function createLegalRoute(page: LegalPage) {
    const path = `/${page}`

    return {
        generateMetadata: async ({ params }: Props): Promise<Metadata> => {
            const { locale } = await params
            const t = await getTranslations({
                locale,
                namespace: `${page}.metadata`,
            })

            return {
                alternates: {
                    canonical: generateCanonicalUrl(locale, path),
                    languages: generateHreflangAlternates(path),
                },
                description: t('description'),
                title: t('title'),
            }
        },
        Page: async ({ params }: Props) => {
            const { locale } = await params
            const t = await getTranslations({ locale, namespace: page })

            return (
                <div className="min-h-screen bg-background">
                    <Suspense>
                        <LegalPageHeader namespace={page} title={t('title')} />
                    </Suspense>

                    <div className="container mx-auto px-4 md:px-6 py-8 md:py-16">
                        <div className="max-w-4xl mx-auto">
                            <article
                                className="prose prose-sm md:prose-lg prose-gray max-w-none"
                                dangerouslySetInnerHTML={{
                                    __html: getLegalHtml(page),
                                }}
                            />
                        </div>
                    </div>
                </div>
            )
        },
    }
}
