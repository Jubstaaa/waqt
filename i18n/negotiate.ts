import { match } from '@formatjs/intl-localematcher'
import { parseCookie } from 'cookie'
import Negotiator from 'negotiator'

import { routing } from './routing'

const LOCALES = new Set<string>(routing.locales)

export function negotiateLocale(
    cookieHeader: null | string,
    acceptLanguage: null | string
): string {
    const cookie = parseCookie(cookieHeader ?? '').NEXT_LOCALE

    if (cookie && LOCALES.has(cookie)) {
        return cookie
    }

    return preferredLocale(acceptLanguage)
}

export function preferredLocale(acceptLanguage: null | string): string {
    const languages = new Negotiator({
        headers: { 'accept-language': acceptLanguage ?? '' },
    })
        .languages()
        .filter(tag => tag !== '*')

    try {
        return match(languages, routing.locales, routing.defaultLocale)
    } catch {
        return routing.defaultLocale
    }
}
