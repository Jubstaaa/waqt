import { routing } from '@/i18n/routing'

export const CDN_BASE_URL = 'https://cdn.haccoo.dev'

const NO_SCREENSHOTS = new Set<string>(['ja', 'ko', 'nb', 'ps', 'sv', 'th'])

const SCREENSHOT_LOCALES = new Set<string>(
    routing.locales.filter(locale => !NO_SCREENSHOTS.has(locale))
)

export function getLocalizedImagePath(
    locale: string,
    filename: string
): string {
    const imageLocale = SCREENSHOT_LOCALES.has(locale)
        ? locale
        : routing.defaultLocale

    return `${CDN_BASE_URL}/images/${imageLocale}/${filename}`
}
