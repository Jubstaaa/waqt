import { describe, expect, it } from 'vitest'

import worker from './index'

const ASSETS = {
    fetch: () => Promise.resolve(new Response('asset')),
} as unknown as Fetcher

function run(url: string, headers: Record<string, string> = {}) {
    return worker.fetch(new Request(url, { headers }), { ASSETS })
}

describe('worker', () => {
    it('redirects / to the negotiated locale without caching', async () => {
        const res = await run('https://waqt.haccoo.dev/', {
            'Accept-Language': 'tr',
        })

        expect(res.status).toBe(302)
        expect(res.headers.get('Location')).toBe('/tr/')
        expect(res.headers.get('Cache-Control')).toBe('no-store')
        expect(res.headers.get('Vary')).toBe('Accept-Language, Cookie')
    })

    it('prefers the locale cookie', async () => {
        const res = await run('https://waqt.haccoo.dev/', {
            'Accept-Language': 'tr',
            'Cookie': 'NEXT_LOCALE=de',
        })

        expect(res.headers.get('Location')).toBe('/de/')
    })

    it.each(['support', 'privacy', 'terms'])(
        'redirects legacy /%s permanently to /en/%s/',
        async page => {
            const res = await run(`https://waqt.haccoo.dev/${page}`)

            expect(res.status).toBe(301)
            expect(res.headers.get('Location')).toBe(
                `https://waqt.haccoo.dev/en/${page}/`
            )
        }
    )

    it('passes everything else to the assets', async () => {
        const res = await run('https://waqt.haccoo.dev/en/')

        expect(await res.text()).toBe('asset')
    })
})
