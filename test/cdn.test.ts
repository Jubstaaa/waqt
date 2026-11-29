import { describe, expect, it } from 'vitest'

import { routing } from '../i18n/routing'
import { getLocalizedImagePath } from '../lib/cdn'

const WITHOUT_SCREENSHOTS = new Set(['ja', 'ko', 'nb', 'ps', 'sv', 'th'])

describe('getLocalizedImagePath', () => {
    it.each(routing.locales.filter(l => !WITHOUT_SCREENSHOTS.has(l)))(
        'serves %s screenshots in its own language',
        locale => {
            expect(getLocalizedImagePath(locale, 'a.webp')).toBe(
                `https://cdn.haccoo.dev/images/${locale}/a.webp`
            )
        }
    )

    it.each([...WITHOUT_SCREENSHOTS, 'xx'])(
        'falls back to English for %s',
        locale => {
            expect(getLocalizedImagePath(locale, 'a.webp')).toBe(
                'https://cdn.haccoo.dev/images/en/a.webp'
            )
        }
    )
})
