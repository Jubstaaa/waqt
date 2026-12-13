import { describe, expect, it } from 'vitest'

import sitemap from '../app/sitemap'
import { routing } from '../i18n/routing'
import { GUIDE_LOCALES, GUIDE_SLUGS } from '../lib/guides/guides'

describe('sitemap', () => {
    const entries = sitemap()

    it('lists home, legal and guide pages with canonical urls', () => {
        const guidePages = GUIDE_LOCALES.length * (1 + GUIDE_SLUGS.length)

        expect(entries).toHaveLength(
            routing.locales.length * 2 + 2 + guidePages
        )
        expect(new Set(entries.map(entry => entry.url)).size).toBe(
            entries.length
        )
        expect(entries.map(entry => entry.url)).toContain(
            'https://waqt.haccoo.dev/en/'
        )
        expect(entries.map(entry => entry.url)).toContain(
            'https://waqt.haccoo.dev/tr/guides/how-to-find-qibla/'
        )
    })

    it('lists the English-only legal pages once, under the default locale', () => {
        const urls = entries.map(entry => entry.url)

        expect(urls).toContain('https://waqt.haccoo.dev/en/privacy/')
        expect(urls).not.toContain('https://waqt.haccoo.dev/tr/privacy/')
        expect(urls).toContain('https://waqt.haccoo.dev/tr/support/')
    })

    it('keeps the priorities and change frequencies per page type', () => {
        const home = entries.find(
            entry => entry.url === 'https://waqt.haccoo.dev/en/'
        )
        const privacy = entries.find(
            entry => entry.url === 'https://waqt.haccoo.dev/en/privacy/'
        )

        expect(home).toMatchObject({ changeFrequency: 'daily', priority: 1 })
        expect(privacy).toMatchObject({
            changeFrequency: 'monthly',
            priority: 0.8,
        })
    })

    it('stamps entries with the build date instead of a fixed one', () => {
        const stamped = entries[0]?.lastModified

        expect(stamped).toBeInstanceOf(Date)
        expect(Date.now() - (stamped as Date).getTime()).toBeLessThan(60_000)
    })
})
