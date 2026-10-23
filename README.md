# Waqt

Marketing website for Waqt, a free prayer times app for iOS, Android and Huawei AppGallery. It is a statically exported Next.js site with a landing page (features, app screenshots, store download links) plus privacy, terms and support pages, translated into 34 locales.

## Stack

- Next.js 16 (App Router, `output: "export"`)
- React 19, TypeScript
- next-intl for localized routes and messages (`messages/*.json`)
- Tailwind CSS 4
- Bun as package manager

## Running it

```sh
bun install
bun run dev
bun run build    # static export to out/
bun run lint
```

No environment variables are needed to build the site.

## Deployment

The site is served by Cloudflare Workers static assets (`wrangler.jsonc`) on the `waqt.haccoo.dev` custom domain. `worker/index.ts` only handles the locale redirect at `/` and the legacy `/support`, `/privacy` and `/terms` redirects; everything else is a file from `out/`, with headers from `public/_headers`.

Deploy with `bun run deploy` (builds, then `wrangler deploy`). `.github/workflows/ci.yml` builds and sanity-checks the export on every push and pull request, but does not deploy: that needs a `CLOUDFLARE_API_TOKEN` repository secret.
