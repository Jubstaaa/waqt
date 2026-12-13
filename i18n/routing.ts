import { defineRouting } from 'next-intl/routing'

import { languageValues } from './waqt-api'

export const routing = defineRouting({
    defaultLocale: 'en',

    localeCookie: {
        maxAge: 60 * 60 * 24 * 365,
    },

    localePrefix: 'always',

    locales: languageValues,
})
