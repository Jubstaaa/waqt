import { negotiateLocale } from '../i18n/negotiate'

interface Env {
    ASSETS: Fetcher
}

const LEGACY_PAGE = /^\/(support|privacy|terms)\/?$/

export default {
    async fetch(request, env) {
        const url = new URL(request.url)

        if (url.pathname === '/') {
            return new Response(null, {
                headers: {
                    'Cache-Control': 'no-store',
                    'Location': `/${negotiateLocale(request.headers.get('Cookie'), request.headers.get('Accept-Language'))}/`,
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
