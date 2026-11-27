import type { Metadata } from 'next'

import {
    generateCanonicalUrl,
    generateHreflangAlternates,
} from '@/lib/hreflang'

import { getGuideLocale, GUIDE_LOCALES } from './guides'

export function getGuideAlternates(
    locale: string,
    path: string
): Pick<Metadata, 'alternates' | 'robots'> {
    const hasOwnCopy = GUIDE_LOCALES.includes(locale)

    return {
        alternates: {
            canonical: generateCanonicalUrl(getGuideLocale(locale), path),
            languages: generateHreflangAlternates(path, GUIDE_LOCALES),
        },
        ...(hasOwnCopy ? {} : { robots: { follow: true, index: false } }),
    }
}
