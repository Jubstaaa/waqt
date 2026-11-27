import { routing } from '@/i18n/routing'

const baseUrl = 'https://waqt.haccoo.dev'

export function generateCanonicalUrl(locale: string, path: string) {
    return localeUrl(locale, path)
}

export function generateHreflangAlternates(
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

export function localePath(locale: string, path: string) {
    const cleanPath = path.startsWith('/') ? path : `/${path}`
    const suffix = cleanPath === '/' ? '/' : `${cleanPath}/`

    return `/${locale}${suffix}`
}

function localeUrl(locale: string, path: string) {
    return `${baseUrl}${localePath(locale, path)}`
}
