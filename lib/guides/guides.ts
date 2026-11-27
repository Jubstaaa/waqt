import { marked } from 'marked'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

import { routing } from '@/i18n/routing'

import type { Guide, GuideMeta } from './guides.types'

const CONTENT_DIR = join(process.cwd(), 'content', 'guides')

export const GUIDE_LOCALES = ['en', 'tr', 'ar', 'id']

export const GUIDE_SLUGS = [
    'why-prayer-times-differ',
    'how-to-find-qibla',
    'prayer-times-in-europe',
    'imsak-suhoor-iftar-times',
]

const WORDS_PER_MINUTE = 200

export function getGuide(slug: string, locale: string) {
    return parseGuide(slug, getGuideLocale(locale))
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

function parseGuide(slug: string, locale: string): Guide {
    const source = readFileSync(join(CONTENT_DIR, slug, `${locale}.md`), 'utf8')
    const [, frontmatter, body] =
        /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(source) ?? []
    if (!frontmatter || body === undefined)
        throw new Error(
            `content/guides/${slug}/${locale}.md has no frontmatter`
        )

    const fields = Object.fromEntries(
        frontmatter.split('\n').map(line => {
            const index = line.indexOf(':')
            return [line.slice(0, index).trim(), line.slice(index + 1).trim()]
        })
    )

    const required = (name: string): string => {
        const value = fields[name]
        if (value === undefined)
            throw new Error(
                `content/guides/${slug}/${locale}.md has no ${name}`
            )

        return value
    }

    return {
        description: required('description'),
        html: marked.parse(body, { async: false }),
        locale,
        readingMinutes: Math.max(
            1,
            Math.round(body.split(/\s+/).length / WORDS_PER_MINUTE)
        ),
        slug,
        title: required('title'),
    }
}
