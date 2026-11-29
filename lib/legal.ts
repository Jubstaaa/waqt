import { marked } from 'marked'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

const CONTENT_DIR = join(process.cwd(), 'content', 'legal')

export type LegalPage = 'privacy' | 'terms'

export function getLegalHtml(page: LegalPage) {
    return marked.parse(
        readFileSync(join(CONTENT_DIR, page, 'en.md'), 'utf8'),
        { async: false }
    )
}
