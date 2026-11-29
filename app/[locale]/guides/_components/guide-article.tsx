import { getTranslations } from 'next-intl/server'

import type { GuideArticleProps } from '@/lib/guides/guides.types'

import DownloadButtons from '@/app/components/ui/download-buttons'
import { rtlLocales } from '@/i18n/routing'
import { generateCanonicalUrl } from '@/lib/hreflang'
import { HACCOO_URL } from '@/lib/site'

import GuidesHeader from './guides-header'

export default async function GuideArticle({ guide }: GuideArticleProps) {
    const t = await getTranslations('guides')

    const articleJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        'author': {
            '@type': 'Organization',
            'name': 'Haccoo',
            'url': HACCOO_URL,
        },
        'description': guide.description,
        'headline': guide.title,
        'inLanguage': guide.locale,
        'mainEntityOfPage': generateCanonicalUrl(
            guide.locale,
            `/guides/${guide.slug}`
        ),
        'publisher': {
            '@type': 'Organization',
            'name': 'Haccoo',
            'url': HACCOO_URL,
        },
    }

    return (
        <main className="min-h-screen bg-background">
            <script
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(articleJsonLd),
                }}
                type="application/ld+json"
            />
            <GuidesHeader
                current={guide.title}
                description={guide.description}
                title={guide.title}
            />
            <div className="container mx-auto max-w-3xl px-4 md:px-6 pb-20">
                <article
                    className="prose max-w-none"
                    dangerouslySetInnerHTML={{ __html: guide.html }}
                    dir={rtlLocales.includes(guide.locale) ? 'rtl' : 'ltr'}
                    lang={guide.locale}
                />
                <section className="mt-16 rounded-3xl bg-waqt-primary/10 border border-waqt-primary/30 p-6 md:p-10 text-center">
                    <h2 className="mb-3 text-2xl md:text-3xl font-black text-foreground">
                        {t('ctaTitle')}
                    </h2>
                    <p className="mx-auto mb-8 max-w-xl text-foreground-secondary">
                        {t('ctaDescription')}
                    </p>
                    <DownloadButtons size="medium" />
                </section>
            </div>
        </main>
    )
}
