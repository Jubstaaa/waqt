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

Requires Docker only.

```sh
docker compose up --watch
```

This installs the dependencies inside the container and serves the site on http://localhost:3000/en/ with hot reload; changing `package.json` or `bun.lock` restarts it. The locale redirect on `/` lives in the Worker, so the dev server starts at a locale path. The first run also installs the lefthook `pre-push` hook, which runs `bun run verify` in the container before every push; if the hook is missing, write it with `docker compose run --rm dev bunx lefthook install`.

No environment variables are needed to build the site.

## Development

```sh
docker compose run --rm dev bun run verify
```

`verify` runs format check, lint, typecheck, test, knip, jscpd, depcruise, build and `verify:export`, in the order of the CI quality gate. Each step is also its own script, for example `docker compose run --rm dev bun run lint`. Lighthouse needs a browser and runs in CI on pull requests.

`verify:export` is a script, not workflow shell, because a half-written export replaces the live site as happily as a whole one, and a script also runs locally.

## Deployment

A push to `main` runs `deploy.yml`: it builds, runs `verify:export` and deploys both Workers through the `cloudflare` action of [deploy-actions](https://github.com/Jubstaaa/deploy-actions). Pull requests run the quality gate and Lighthouse CI. To roll back, run `rollback.yml`.

As a fallback, put `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` in `.env` and deploy by hand: `docker compose run --rm dev bun run deploy` for the site and `docker compose run --rm dev bun run deploy:app-links` for the app-links Worker. Wrangler cannot log in from the container.

## License

[MIT](LICENSE)
