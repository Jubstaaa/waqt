import { describe, expect, it } from 'vitest'

import { jsonLdScript } from '../lib/site'

describe('jsonLdScript', () => {
    it('escapes angle brackets so data cannot close the script tag', () => {
        const output = jsonLdScript({ name: '</script><b>', note: '<!--' })

        expect(output).not.toContain('<')
        expect(JSON.parse(output)).toEqual({
            name: '</script><b>',
            note: '<!--',
        })
    })
})
