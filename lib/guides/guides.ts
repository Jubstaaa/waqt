import { marked } from 'marked'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { VFile } from 'vfile'
import { matter } from 'vfile-matter'
import { z } from 'zod'

import { routing } from '@/i18n/routing'

import type { Guide, GuideMeta } from './guides.types'

const CONTENT_DIR = join(process.cwd(), 'content', 'guides')
const WORDS_PER_MINUTE = 200

const Frontmatter = z.object({ description: z.string(), title: z.string() })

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
    const file = new VFile(source)

    matter(file, { strip: true })
    const fields = Frontmatter.safeParse(file.data.matter)

    if (!fields.success) {
        throw new Error(
            `${origin} has invalid frontmatter: ${z.prettifyError(fields.error)}`
        )
    }

    const body = String(file)

    return {
        description: fields.data.description,
        html: marked.parse(body, { async: false }),
        locale,
        readingMinutes: Math.max(
            1,
            Math.round(countWords(body, locale) / WORDS_PER_MINUTE)
        ),
        slug,
        title: fields.data.title,
    }
}

function countWords(text: string, locale: string) {
    let count = 0

    for (const { isWordLike } of new Intl.Segmenter(locale, {
        granularity: 'word',
    }).segment(text)) {
        if (isWordLike) {
            count++
        }
    }

    return count
}
