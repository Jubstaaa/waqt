import { match } from "@formatjs/intl-localematcher";
import { routing } from "../i18n/routing";

interface Env {
  ASSETS: Fetcher;
}

const LOCALES = new Set<string>(routing.locales);
const LEGACY_PAGE = /^\/(support|privacy|terms)\/?$/;

function preferredLocale(request: Request): string {
  const cookie = request.headers.get("Cookie")?.match(/(?:^|;\s*)NEXT_LOCALE=([a-z]+)(?:;|$)/)?.[1];
  if (cookie && LOCALES.has(cookie)) return cookie;

  const languages = acceptedLanguages(request.headers.get("Accept-Language") ?? "");
  try {
    return match(languages, routing.locales, routing.defaultLocale);
  } catch {
    return routing.defaultLocale;
  }
}

function acceptedLanguages(header: string): string[] {
  return header
    .split(",")
    .map((entry) => {
      const [tag, ...params] = entry.split(";").map((part) => part.trim());
      const q = params.find((param) => param.startsWith("q="));
      return { tag, q: q ? Number(q.slice(2)) : 1 };
    })
    .filter(({ tag, q }) => tag && tag !== "*" && q > 0)
    .sort((a, b) => b.q - a.q)
    .map(({ tag }) => tag);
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
