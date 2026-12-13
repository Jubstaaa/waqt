import type { Metadata } from 'next'

import { getTranslations } from 'next-intl/server'

import GuidesList from '@/app/[locale]/guides/_components/guides-list'
import { GUIDE_LOCALES } from '@/lib/guides/guides'
import { pageAlternates } from '@/lib/hreflang'

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    const { locale } = await params
    const t = await getTranslations({ locale, namespace: 'guides' })

    return {
        description: t('metaDescription'),
        title: t('metaTitle'),
        ...pageAlternates(locale, '/guides', GUIDE_LOCALES),
    }
}

export default function GuidesPage() {
    return <GuidesList />
}
