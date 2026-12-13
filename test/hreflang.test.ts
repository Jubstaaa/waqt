import { describe, expect, it } from 'vitest'

import { pageAlternates } from '../lib/hreflang'

describe('pageAlternates', () => {
    it('makes a page with its own copy self-canonical and indexable', () => {
        const meta = pageAlternates('tr', '/support')

        expect(meta.alternates?.canonical).toBe(
            'https://waqt.haccoo.dev/tr/support/'
        )
        expect(meta.robots).toBeUndefined()
    })

    it('points a fallback copy at the default locale and keeps it out of the index', () => {
        const meta = pageAlternates('tr', '/privacy', ['en'])

        expect(meta.alternates?.canonical).toBe(
            'https://waqt.haccoo.dev/en/privacy/'
        )
        expect(meta.alternates?.languages).toEqual({
            'en': 'https://waqt.haccoo.dev/en/privacy/',
            'x-default': 'https://waqt.haccoo.dev/en/privacy/',
        })
        expect(meta.robots).toEqual({ follow: true, index: false })
    })
})
