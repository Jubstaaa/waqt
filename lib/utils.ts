import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

import { routing } from '@/i18n/routing'

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

export const CDN_BASE_URL = 'https://cdn.haccoo.dev'

const SCREENSHOT_LOCALES: string[] = [
    'ar',
    'az',
    'bn',
    'bs',
    'en',
    'zh',
    'fr',
    'de',
    'es',
    'fa',
    'hi',
    'id',
    'ckb',
    'ml',
    'ms',
    'nl',
    'pt',
    'ru',
    'sq',
    'sw',
    'ta',
    'tr',
    'ur',
    'uz',
    'it',
    'am',
    'ha',
    'so',
]

export function getLocalizedImagePath(
    locale: string,
    filename: string
): string {
    const imageLocale = SCREENSHOT_LOCALES.includes(locale)
        ? locale
        : routing.defaultLocale

    return `${CDN_BASE_URL}/images/${imageLocale}/${filename}`
}
