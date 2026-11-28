import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

import { routing } from '@/i18n/routing'

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

export const CDN_BASE_URL = 'https://cdn.haccoo.dev'

const SCREENSHOT_LOCALES = new Set<string>([
    'am',
    'ar',
    'az',
    'bn',
    'bs',
    'ckb',
    'de',
    'en',
    'es',
    'fa',
    'fr',
    'ha',
    'hi',
    'id',
    'it',
    'ml',
    'ms',
    'nl',
    'pt',
    'ru',
    'so',
    'sq',
    'sw',
    'ta',
    'tr',
    'ur',
    'uz',
    'zh',
])

export function getLocalizedImagePath(
    locale: string,
    filename: string
): string {
    const imageLocale = SCREENSHOT_LOCALES.has(locale)
        ? locale
        : routing.defaultLocale

    return `${CDN_BASE_URL}/images/${imageLocale}/${filename}`
}
