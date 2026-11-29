import type { Metadata } from 'next'

import { getTranslations, setRequestLocale } from 'next-intl/server'

import GuidesList from '@/app/[locale]/guides/_components/guides-list'
import { getGuideAlternates } from '@/lib/guides/guides.metadata'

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
        ...getGuideAlternates(locale, '/guides'),
    }
}

export default async function GuidesPage({
    params,
}: {
    params: Promise<{ locale: string }>
}) {
    const { locale } = await params
    // eslint-disable-next-line @typescript-eslint/no-deprecated -- next-intl points at next/root-params, which is a routing change and belongs in its own PR
    setRequestLocale(locale)

    return <GuidesList />
}
