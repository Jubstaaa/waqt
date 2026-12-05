# Waqt

Marketing website for Waqt, a free prayer times app for iOS, Android and Huawei AppGallery. It is a statically exported Next.js site with a landing page (features, app screenshots, store download links) plus privacy, terms and support pages, translated into 34 locales.

## Getting started

```sh
bun install
bun run dev
```

No environment variables are needed to build the site.

## Development

Built with:

- Next.js 16 (App Router, `output: "export"`)
- React 19, TypeScript
- next-intl for localized routes and messages (`messages/*.json`)
- Tailwind CSS 4
- marked and yaml render the markdown in `content/` (guides in `content/guides/<slug>/<locale>.md` with YAML frontmatter `title` and `description`, quote values that contain a colon; the privacy and terms text in `content/legal/<page>/en.md`)
- Vitest for the shared helpers and content loaders
- Bun as package manager

```sh
bun run build    # static export to out/
bun run lint
bun run test
```

Layout:

- `app/components/` kebab-case components (`ui/` holds the small shared ones), `app/[locale]/guides/_components/` the guide views
- `lib/` helpers by responsibility: `cn.ts`, `cdn.ts` (CDN URL and localized screenshots), `site.ts` (origins and contact email), `hreflang.ts`, `guides/`
- `i18n/` routing and navigation

## Deployment

The site is served by Cloudflare Workers static assets (`wrangler.jsonc`) on the `waqt.haccoo.dev` custom domain. `worker/index.ts` only handles the locale redirect at `/` and the legacy `/support`, `/privacy` and `/terms` redirects; everything else is a file from `out/`, with headers from `public/_headers`.

A push to `main` runs
[`Jubstaaa/deploy-actions/cloudflare`](https://github.com/Jubstaaa/deploy-actions):
it installs, builds the static export, runs `verify:export` and hands the result
to `wrangler deploy`. Until this existed the deploy ran from a laptop, so
nothing recorded which commit was live.

`verify:export` is a script rather than a block of shell inside the workflow
because the thing it guards against is real: a half-written export replaces the
live site exactly as happily as a whole one. Being a script, it also runs
locally before you push.

Pull requests run the quality gate (with `verify:export`) and Lighthouse CI. Lighthouse CI (`bun run lighthouse` after a build; `lighthouserc.json`) audits the English and Arabic home pages, the guides index, a guide, the support page and the privacy page from `out/`, and fails below 0.9 for performance, 0.95 for accessibility and best practices, and 1 for SEO. CI runs it through the shared `lighthouse` workflow of deploy-actions, one parallel job per page.

As a fallback, deploy by hand with:

```sh
CLOUDFLARE_ACCOUNT_ID=3f3477575d9d049c84f20acfccb9a89a bun run deploy
```

### App links

`app-links/` is a separate Worker, `waqtapp`, on the `waqtapp.haccoo.dev` custom domain. It serves the iOS Universal Links and Android App Links documents for `com.haccoo.waqt` from `app-links/public/.well-known/` (`apple-app-site-association` with `Content-Type: application/json` set in `app-links/public/_headers`, and `assetlinks.json`), and answers every other path with a 307 to `https://waqt.haccoo.dev/`. Apple requires the association file to be served with a 200 and no redirect. Deploy it by hand with:

```sh
CLOUDFLARE_ACCOUNT_ID=3f3477575d9d049c84f20acfccb9a89a bun run deploy:app-links
```

## License

MIT
