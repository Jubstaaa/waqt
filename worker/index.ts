import { match } from '@formatjs/intl-localematcher'
import { parseCookie } from 'cookie'
import Negotiator from 'negotiator'

import { routing } from '../i18n/routing'

interface Env {
    ASSETS: Fetcher
}

const LOCALES = new Set<string>(routing.locales)
const LEGACY_PAGE = /^\/(support|privacy|terms)\/?$/

function preferredLocale(request: Request): string {
    const cookie = parseCookie(request.headers.get('Cookie') ?? '').NEXT_LOCALE
    if (cookie && LOCALES.has(cookie)) return cookie

    const languages = new Negotiator({
        headers: {
            'accept-language': request.headers.get('Accept-Language') ?? '',
        },
    })
        .languages()
        .filter(tag => tag !== '*')
    try {
        return match(languages, routing.locales, routing.defaultLocale)
    } catch {
        return routing.defaultLocale
    }
}

export default {
    async fetch(request, env) {
        const url = new URL(request.url)

        if (url.pathname === '/') {
            return new Response(null, {
                headers: {
                    'Cache-Control': 'no-store',
                    'Location': `/${preferredLocale(request)}/`,
                    'Vary': 'Accept-Language, Cookie',
                },
                status: 302,
            })
        }

        const legacy = LEGACY_PAGE.exec(url.pathname)
        if (legacy)
            return Response.redirect(
                new URL(`/en/${legacy[1]}/`, url).href,
                301
            )

        return env.ASSETS.fetch(request)
    },
} satisfies ExportedHandler<Env>
