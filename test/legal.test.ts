import { describe, expect, it } from 'vitest'

import { getLegalHtml } from '../lib/legal'

describe('getLegalHtml', () => {
    it('renders the privacy policy with its sections and contact links', () => {
        const html = getLegalHtml('privacy')

        expect(html).toMatch(/^<p>This privacy policy applies to the WAQT app/)
        expect(html.match(/<h2>/g)).toHaveLength(9)
        expect(html.match(/href="mailto:info@haccoo\.dev"/g)).toHaveLength(3)
        expect(html).not.toContain('<h1>')
    })

    it('renders the terms with the lifetime access box', () => {
        const html = getLegalHtml('terms')

        expect(html).toContain('<h1>END USER LICENSE AGREEMENT')
        expect(html.match(/<h2>/g)).toHaveLength(11)
        expect(html).toContain('href="https://waqt.haccoo.dev"')
        expect(html).toContain('<ol class="list-decimal pl-4 space-y-2">')
        expect(html.match(/<li><strong>Definition of Lifetime/g)).toHaveLength(
            1
        )
    })
})
