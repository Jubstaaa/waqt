import { getLocale, getTranslations } from 'next-intl/server'

import { Link } from '@/i18n/navigation'
import { getGuides } from '@/lib/guides/guides'

import GuidesHeader from './guides-header'

export default async function GuidesList() {
    const locale = await getLocale()
    const t = await getTranslations('guides')

    const guides = getGuides(locale)

    return (
        <main className="min-h-screen bg-background">
            <GuidesHeader description={t('description')} title={t('title')} />
            <ul className="container mx-auto max-w-3xl px-4 md:px-6 pb-20 flex flex-col gap-4">
                {guides.map(guide => (
                    <li key={guide.slug}>
                        <Link
                            className="block rounded-3xl border border-border-light bg-surface p-6 md:p-8 hover:border-waqt-primary transition-colors"
                            href={`/guides/${guide.slug}`}
                            lang={guide.locale}>
                            <h2 className="text-xl md:text-2xl font-bold text-foreground">
                                {guide.title}
                            </h2>
                            <p className="mt-2 text-foreground-secondary">
                                {guide.description}
                            </p>
                            <p className="mt-4 text-sm text-waqt-primary">
                                {t('readingTime', {
                                    minutes: guide.readingMinutes,
                                })}
                            </p>
                        </Link>
                    </li>
                ))}
            </ul>
        </main>
    )
}
