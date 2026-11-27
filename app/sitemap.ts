import type { MetadataRoute } from 'next'

import { routing } from '@/i18n/routing'
import { GUIDE_LOCALES, GUIDE_SLUGS } from '@/lib/guides/guides'
import { generateCanonicalUrl } from '@/lib/hreflang'

const lastModifiedDate = new Date('2025-05-01')
const guidesModifiedDate = new Date('2026-10-26')

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
    const sitemapEntries: MetadataRoute.Sitemap = []

    routing.locales.forEach(locale => {
        sitemapEntries.push({
            changeFrequency: 'daily',
            lastModified: lastModifiedDate,
            priority: 1.0,
            url: generateCanonicalUrl(locale, '/'),
        })
    })

    const legalPages = ['/privacy', '/terms', '/support']
    routing.locales.forEach(locale => {
        legalPages.forEach(route => {
            sitemapEntries.push({
                changeFrequency: 'monthly',
                lastModified: guidesModifiedDate,
                priority: 0.8,
                url: generateCanonicalUrl(locale, route),
            })
        })
    })

    GUIDE_LOCALES.forEach(locale => {
        ;['/guides', ...GUIDE_SLUGS.map(slug => `/guides/${slug}`)].forEach(
            route => {
                sitemapEntries.push({
                    changeFrequency: 'monthly',
                    lastModified: guidesModifiedDate,
                    priority: 0.8,
                    url: generateCanonicalUrl(locale, route),
                })
            }
        )
    })

    return sitemapEntries
}
