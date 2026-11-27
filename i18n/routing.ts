import { defineRouting } from 'next-intl/routing'

export const routing = defineRouting({
    defaultLocale: 'en',

    localeCookie: {
        maxAge: 60 * 60 * 24 * 365,
    },

    localePrefix: 'always',

    locales: [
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
        'ko',
        'ja',
        'nb',
        'ps',
        'sv',
        'th',
    ],
})

export const rtlLocales: string[] = ['ar', 'fa', 'ur', 'ckb', 'ps']
