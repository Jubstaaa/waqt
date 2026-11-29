import { getTranslations } from 'next-intl/server'

import type { GuidesHeaderProps } from '@/lib/guides/guides.types'

import { Link } from '@/i18n/navigation'

export default async function GuidesHeader({
    current,
    description,
    title,
}: GuidesHeaderProps) {
    const t = await getTranslations('guides')

    return (
        <header className="container mx-auto max-w-3xl px-4 md:px-6 pt-20 md:pt-24 pb-8">
            <nav aria-label="Breadcrumb" className="mb-6">
                <ol className="flex flex-wrap items-center gap-2 text-sm text-foreground-secondary">
                    <li>
                        <Link
                            className="hover:text-waqt-primary transition-colors"
                            href="/">
                            {t('home')}
                        </Link>
                    </li>
                    <li aria-hidden="true">/</li>
                    <li>
                        {current ? (
                            <Link
                                className="hover:text-waqt-primary transition-colors"
                                href="/guides">
                                {t('nav')}
                            </Link>
                        ) : (
                            <span
                                aria-current="page"
                                className="text-foreground">
                                {t('nav')}
                            </span>
                        )}
                    </li>
                    {current && (
                        <>
                            <li aria-hidden="true">/</li>
                            <li
                                aria-current="page"
                                className="text-foreground line-clamp-1">
                                {current}
                            </li>
                        </>
                    )}
                </ol>
            </nav>
            <h1 className="text-3xl md:text-5xl font-black text-foreground leading-tight">
                {title}
            </h1>
            {description && (
                <p className="mt-4 text-lg text-foreground-secondary">
                    {description}
                </p>
            )}
        </header>
    )
}
