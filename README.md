# Waqt

Marketing website for Waqt, a free prayer times app for iOS, Android and Huawei AppGallery: a landing page, guides, and privacy, terms and support pages in 34 locales.

## Architecture

```mermaid
flowchart LR
    content[content/ markdown, messages/*.json] --> build[next build, output export]
    build --> assets[Static assets]
    visitor[Visitor] --> worker[Cloudflare Worker, waqt.haccoo.dev]
    worker -->|/ and legacy paths| redirect[Locale and legacy redirects]
    worker --> assets
    phone[iOS and Android] --> links[app-links Worker, waqtapp.haccoo.dev]
    links --> wellknown[.well-known association files]
```

A Next.js static export with next-intl, served by Workers static assets. `worker/index.ts` handles only the locale redirect at `/` and the legacy `/support`, `/privacy` and `/terms` redirects; headers come from `public/_headers`. Guides and legal text are markdown in `content/`, rendered at build time with marked and yaml.

- `app-links/` is a separate Worker that serves the Universal Links and App Links documents for `com.haccoo.waqt` and answers every other path with a 307 to the site. It is separate because Apple requires the association file with a 200 and no redirect.
- Guide frontmatter (`title`, `description`) is YAML: quote values that contain a colon.

## Getting started

```sh
bun install
bun run dev
```

No environment variables are needed to build the site.

## Development

```sh
bun run lint
bun run typecheck
bun run test
bun run build && bun run verify:export && bun run lighthouse
```

`verify:export` is a script, not workflow shell, because a half-written export replaces the live site as happily as a whole one, and a script also runs locally.

## Deployment

A push to `main` runs `deploy.yml`: it builds, runs `verify:export` and deploys both Workers through the `cloudflare` action of [deploy-actions](https://github.com/Jubstaaa/deploy-actions). Pull requests run the quality gate and Lighthouse CI. To roll back, run `rollback.yml`.

As a fallback, deploy by hand with `CLOUDFLARE_ACCOUNT_ID` set: `bun run deploy` for the site and `bun run deploy:app-links` for the app-links Worker.

## License

[MIT](LICENSE)
