import type { Metadata } from 'next'

import { setRequestLocale } from 'next-intl/server'

import GuideArticle from '@/app/[locale]/guides/_components/guide-article'
import { getGuide, GUIDE_LOCALES, GUIDE_SLUGS } from '@/lib/guides/guides'
import { pageAlternates } from '@/lib/hreflang'

interface GuidePageParams {
    params: Promise<{ locale: string; slug: string }>
}

export const dynamicParams = false

export async function generateMetadata({
    params,
}: GuidePageParams): Promise<Metadata> {
    const { locale, slug } = await params
    const guide = getGuide(slug, locale)

    return {
        description: guide.description,
        title: `${guide.title} | WAQT`,
        ...pageAlternates(locale, `/guides/${slug}`, GUIDE_LOCALES),
        openGraph: {
            description: guide.description,
            siteName: 'WAQT',
            title: guide.title,
            type: 'article',
        },
    }
}

export function generateStaticParams() {
    return GUIDE_SLUGS.map(slug => ({ slug }))
}

export default async function GuidePage({ params }: GuidePageParams) {
    const { locale, slug } = await params

    // eslint-disable-next-line @typescript-eslint/no-deprecated -- next-intl points at next/root-params, which is a routing change and belongs in its own PR
    setRequestLocale(locale)

    return <GuideArticle guide={getGuide(slug, locale)} />
}
