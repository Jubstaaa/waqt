import { describe, expect, it } from 'vitest'

import {
    getGuide,
    getGuideLocale,
    getGuides,
    GUIDE_LOCALES,
    GUIDE_SLUGS,
    parseGuideSource,
} from '../lib/guides/guides'

const context = { locale: 'en', origin: 'guide.md', slug: 'guide' }

describe('parseGuideSource', () => {
    it('reads quoted values that contain a colon without keeping the quotes', () => {
        const guide = parseGuideSource(
            '---\ntitle: "Qibla: a guide"\ndescription: \'Find it: fast\'\n---\nBody',
            context
        )

        expect(guide.title).toBe('Qibla: a guide')
        expect(guide.description).toBe('Find it: fast')
    })

    it('reads multi-line values', () => {
        const guide = parseGuideSource(
            '---\ntitle: T\ndescription: >-\n  first line\n  second line\n---\nBody',
            context
        )

        expect(guide.description).toBe('first line second line')
    })

    it('renders the body as html', () => {
        const guide = parseGuideSource(
            '---\ntitle: T\ndescription: D\n---\n## Heading\n\ntext',
            context
        )

        expect(guide.html).toContain('<h2>Heading</h2>')
    })

    it('reads frontmatter with CRLF line endings', () => {
        const guide = parseGuideSource(
            '---\r\ntitle: T\r\ndescription: D\r\n---\r\nBody',
            context
        )

        expect(guide.title).toBe('T')
        expect(guide.html).toBe('<p>Body</p>\n')
    })

    it('rejects a file without frontmatter', () => {
        expect(() => parseGuideSource('Body only', context)).toThrow(
            'guide.md has invalid frontmatter'
        )
    })

    it.each(['title', 'description'])('rejects a missing %s', field => {
        const other = field === 'title' ? 'description' : 'title'

        expect(() =>
            parseGuideSource(`---\n${other}: x\n---\nBody`, context)
        ).toThrow(new RegExp(`guide.md has invalid frontmatter[^]*${field}`))
    })

    it('counts at least one minute and about 200 words per minute', () => {
        const minutes = (count: number) =>
            parseGuideSource(
                `---\ntitle: T\ndescription: D\n---\n${'word '.repeat(count)}`,
                context
            ).readingMinutes

        expect(minutes(3)).toBe(1)
        expect(minutes(1000)).toBe(5)
    })
})

describe('guides on disk', () => {
    it('lists the locales that every guide is translated into', () => {
        expect([...GUIDE_LOCALES].toSorted()).toEqual(['ar', 'en', 'id', 'tr'])
    })

    it('falls back to the default locale for untranslated locales', () => {
        expect(getGuideLocale('ja')).toBe('en')
        expect(getGuideLocale('tr')).toBe('tr')
    })

    it.each(GUIDE_SLUGS)('loads %s in every guide locale', slug => {
        for (const locale of GUIDE_LOCALES) {
            const guide = getGuide(slug, locale)

            expect(guide.locale).toBe(locale)
            expect(guide.title).not.toBe('')
            expect(guide.html).toContain('<h2')
        }
    })

    it('keeps titles that contain a colon intact', () => {
        expect(getGuide('prayer-times-in-europe', 'en').title).toBe(
            'Prayer Times in Europe: Fajr and Isha at High Latitudes'
        )
    })

    it('keeps the reading times the word-split counter produced', () => {
        expect(getGuides('en').map(guide => guide.readingMinutes)).toEqual([
            7, 7, 6, 7,
        ])
    })
})
