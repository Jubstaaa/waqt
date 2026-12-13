import { describe, expect, it } from 'vitest'

import { getDirection } from '../i18n/direction'
import { languageNames } from '../i18n/language-names'
import { routing } from '../i18n/routing'

const RTL = new Set(['ar', 'ckb', 'fa', 'ps', 'ur'])

describe('getDirection', () => {
    it.each(routing.locales)(
        '%s has the direction the site always used',
        locale => {
            expect(getDirection(locale)).toBe(RTL.has(locale) ? 'rtl' : 'ltr')
        }
    )
})

describe('languageNames', () => {
    it('has a name for every routing locale', () => {
        expect(Object.keys(languageNames)).toEqual([...routing.locales])

        for (const name of Object.values(languageNames)) {
            expect(name.length).toBeGreaterThan(1)
        }
    })

    it.each([
        ['en', 'English'],
        ['tr', 'Türkçe'],
        ['fr', 'Français'],
        ['es', 'Español'],
        ['ar', 'العربية'],
        ['zh', '中文'],
    ])('names %s in its own language', (code, expected) => {
        expect(languageNames[code]).toBe(expected)
    })
})
