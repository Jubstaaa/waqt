import type { Metadata } from 'next'

import { routing } from '@/i18n/routing'

import { SITE_URL } from './site'

export function localeUrl(locale: string, path: string) {
    return `${SITE_URL}${localePath(locale, path)}`
}

/**
 * Canonical and hreflang links of a page that has its own copy only in
 * `locales`. Other locales serve the default-locale copy, so they point their
 * canonical at it and stay out of the index.
 */
export function pageAlternates(
    locale: string,
    path: string,
    locales: readonly string[] = routing.locales
): Pick<Metadata, 'alternates' | 'robots'> {
    const hasOwnCopy = locales.includes(locale)

    return {
        alternates: {
            canonical: localeUrl(
                hasOwnCopy ? locale : routing.defaultLocale,
                path
            ),
            languages: hreflangAlternates(path, locales),
        },
        ...(hasOwnCopy ? {} : { robots: { follow: true, index: false } }),
    }
}

function hreflangAlternates(
    path: string,
    locales: readonly string[] = routing.locales
) {
    const languages: Record<string, string> = {}

    locales.forEach(locale => {
        languages[locale] = localeUrl(locale, path)
    })

    languages['x-default'] = localeUrl(routing.defaultLocale, path)

    return languages
}

function localePath(locale: string, path: string) {
    const cleanPath = path.startsWith('/') ? path : `/${path}`
    const suffix = cleanPath === '/' ? '/' : `${cleanPath}/`

    return `/${locale}${suffix}`
}
