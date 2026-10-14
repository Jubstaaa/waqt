import { routing } from "../i18n/routing";

interface Env {
  ASSETS: Fetcher;
}

const LOCALES = new Set<string>(routing.locales);
const LEGACY_PAGE = /^\/(support|privacy|terms)\/?$/;

function preferredLocale(request: Request): string {
  const cookie = request.headers.get("Cookie")?.match(/(?:^|;\s*)NEXT_LOCALE=([a-z]+)/)?.[1];
  if (cookie && LOCALES.has(cookie)) return cookie;

  const language = request.headers.get("Accept-Language")?.match(/^([a-z]+)/i)?.[1]?.toLowerCase();
  if (language && LOCALES.has(language)) return language;

  return routing.defaultLocale;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/") {
      return new Response(null, {
        status: 302,
        headers: {
          "Cache-Control": "no-store",
          Location: `/${preferredLocale(request)}/`,
          Vary: "Accept-Language, Cookie",
        },
      });
    }

    const legacy = url.pathname.match(LEGACY_PAGE);
    if (legacy) return Response.redirect(new URL(`/en/${legacy[1]}/`, url).href, 301);

    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;
