import { marked } from 'marked'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { parse } from 'yaml'

import { routing } from '@/i18n/routing'

import type { Guide, GuideMeta } from './guides.types'

const CONTENT_DIR = join(process.cwd(), 'content', 'guides')
const FENCE = '---\n'
const WORDS_PER_MINUTE = 200

export const GUIDE_SLUGS = [
    'why-prayer-times-differ',
    'how-to-find-qibla',
    'prayer-times-in-europe',
    'imsak-suhoor-iftar-times',
]

export const GUIDE_LOCALES: string[] = routing.locales.filter(locale =>
    GUIDE_SLUGS.every(slug =>
        existsSync(join(CONTENT_DIR, slug, `${locale}.md`))
    )
)

export function getGuide(slug: string, locale: string) {
    const guideLocale = getGuideLocale(locale)
    return parseGuideSource(
        readFileSync(join(CONTENT_DIR, slug, `${guideLocale}.md`), 'utf8'),
        {
            locale: guideLocale,
            origin: `content/guides/${slug}/${guideLocale}.md`,
            slug,
        }
    )
}

export function getGuideLocale(locale: string) {
    return GUIDE_LOCALES.includes(locale) ? locale : routing.defaultLocale
}

export function getGuides(locale: string): GuideMeta[] {
    return GUIDE_SLUGS.map(slug => {
        const {
            description,
            locale: guideLocale,
            readingMinutes,
            title,
        } = getGuide(slug, locale)
        return { description, locale: guideLocale, readingMinutes, slug, title }
    })
}

export function parseGuideSource(
    source: string,
    { locale, origin, slug }: { locale: string; origin: string; slug: string }
): Guide {
    const end = source.indexOf(`\n${FENCE}`)
    if (!source.startsWith(FENCE) || end === -1)
        throw new Error(`${origin} has no frontmatter`)

    const body = source.slice(end + FENCE.length + 1)
    const fields: unknown = parse(source.slice(FENCE.length, end))

    const required = (name: string): string => {
        const value: unknown =
            typeof fields === 'object' && fields !== null
                ? Reflect.get(fields, name)
                : undefined
        if (typeof value !== 'string')
            throw new TypeError(`${origin} has no ${name}`)

        return value
    }

    return {
        description: required('description'),
        html: marked.parse(body, { async: false }),
        locale,
        readingMinutes: Math.max(
            1,
            Math.round(countWords(body, locale) / WORDS_PER_MINUTE)
        ),
        slug,
        title: required('title'),
    }
}

function countWords(text: string, locale: string) {
    let count = 0
    for (const { isWordLike } of new Intl.Segmenter(locale, {
        granularity: 'word',
    }).segment(text))
        if (isWordLike) count++

    return count
}
