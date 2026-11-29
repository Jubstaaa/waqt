import { describe, expect, it } from 'vitest'

import { negotiateLocale, preferredLocale } from '../i18n/negotiate'

describe('preferredLocale', () => {
    it.each([
        [null, 'en'],
        ['', 'en'],
        ['*', 'en'],
        ['tr', 'tr'],
        ['TR-tr', 'tr'],
        ['tr-TR,tr;q=0.9,en;q=0.8', 'tr'],
        ['en-US,en;q=0.9,tr;q=0.8', 'en'],
        ['de,tr;q=0.5', 'de'],
        ['fr-FR', 'fr'],
        ['pt-BR', 'pt'],
        ['zh-Hans-CN', 'zh'],
        ['xx', 'en'],
        ['not a language!!', 'en'],
    ])('%s -> %s', (header, expected) => {
        expect(preferredLocale(header)).toBe(expected)
    })
})

describe('negotiateLocale', () => {
    it('lets a valid NEXT_LOCALE cookie win over Accept-Language', () => {
        expect(negotiateLocale('a=1; NEXT_LOCALE=tr', 'de')).toBe('tr')
    })

    it('ignores an unsupported cookie value', () => {
        expect(negotiateLocale('NEXT_LOCALE=xx', 'de')).toBe('de')
    })

    it('falls back to Accept-Language without a cookie', () => {
        expect(negotiateLocale(null, 'fr-FR')).toBe('fr')
    })

    it('falls back to the default for nothing usable', () => {
        expect(negotiateLocale(null, null)).toBe('en')
    })
})
