import type { MetadataRoute } from 'next'

import { routing } from '@/i18n/routing'
import { GUIDE_LOCALES, GUIDE_SLUGS } from '@/lib/guides/guides'
import { localeUrl } from '@/lib/hreflang'

export const dynamic = 'force-static'

type Entry = MetadataRoute.Sitemap[number]

// Privacy and terms are English only (lib/legal.ts); other locales are noindex.
const LEGAL_PAGES = ['/privacy', '/terms']
const GUIDE_PAGES = ['/guides', ...GUIDE_SLUGS.map(slug => `/guides/${slug}`)]

export default function sitemap(): MetadataRoute.Sitemap {
    const lastModified = new Date()
    const entry = (
        locale: string,
        route: string,
        rest: Pick<Entry, 'changeFrequency' | 'priority'>
    ): Entry => ({
        lastModified,
        url: localeUrl(locale, route),
        ...rest,
    })

    return [
        ...routing.locales.map(locale =>
            entry(locale, '/', { changeFrequency: 'daily', priority: 1 })
        ),
        ...routing.locales.map(locale =>
            entry(locale, '/support', {
                changeFrequency: 'monthly',
                priority: 0.8,
            })
        ),
        ...LEGAL_PAGES.map(route =>
            entry(routing.defaultLocale, route, {
                changeFrequency: 'monthly',
                priority: 0.8,
            })
        ),
        ...GUIDE_LOCALES.flatMap(locale =>
            GUIDE_PAGES.map(route =>
                entry(locale, route, {
                    changeFrequency: 'monthly',
                    priority: 0.8,
                })
            )
        ),
    ]
}
