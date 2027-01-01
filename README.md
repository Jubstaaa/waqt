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
    browser[Visitor's browser] --> sentry[Sentry EU]
```

A Next.js static export with next-intl, served by Workers static assets. The locales come from the `Language` schema of the [Waqt API](https://github.com/Jubstaaa/waqt-api) OpenAPI document: `bun run generate` writes them to `i18n/waqt-api.ts` with openapi-typescript, and `dev`, `lint`, `typecheck` and `build` run it first, so they need network access, and every locale needs a `messages/<locale>.json`. `worker/index.ts` handles only the locale redirect at `/` and the legacy `/support`, `/privacy` and `/terms` redirects; headers come from `public/_headers`. Browser errors go to Sentry (EU region, project `waqt`) through `@sentry/nextjs` with the shared privacy options of `@jubstaa/config/sentry`, extended in `lib/sentry.ts`; the CSP in `public/_headers` allows the Sentry EU ingest origin for them. Guides and legal text are markdown in `content/`, rendered at build time with marked; guide frontmatter is read with vfile-matter and checked with zod.

- `app-links/` is a separate Worker that serves the Universal Links and App Links documents for `com.haccoo.waqt` and answers every other path with a 307 to the site. It is separate because Apple requires the association file with a 200 and no redirect.
- Guide frontmatter (`title`, `description`) is YAML: quote values that contain a colon.

## Getting started

Requires Docker only.

```sh
docker compose up --watch
```

This installs the dependencies inside the container and serves the site on http://localhost:3000/en/ with hot reload; changing `package.json` or `bun.lock` restarts it. The locale redirect on `/` lives in the Worker, so the dev server starts at a locale path. The first run also installs the lefthook hooks of [configs](https://github.com/Jubstaaa/configs), which run in the container: `generate`, ESLint and Prettier on the staged files before each commit, and `verify`, `audit` and alint before each push. If the hooks are missing, write them with `docker compose run --rm dev bunx lefthook install`.

### Environment

The site builds without any variable; the deploy sets them.

| Name                     | Purpose                                                                                                                                      | Example                                  |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| `NEXT_PUBLIC_SENTRY_DSN` | Sentry DSN for browser errors; empty turns reporting off. The deploy reads it from the folder `/waqt` of the Infisical project `public-env`. | `https://<key>@o0.ingest.de.sentry.io/0` |
| `NEXT_PUBLIC_RELEASE_ID` | Release the errors are tagged with; the deploy passes the commit SHA.                                                                        | `c33825b`                                |

Run the same checks as the CI quality gate (format check, lint, typecheck, test, knip, jscpd, depcruise, build and `verify:export`) with:

```sh
docker compose run --rm dev bun run verify
```

Each step is also its own script, for example `docker compose run --rm dev bun run lint`. Lighthouse audits the live site every Monday with the shared score assertions and opens an issue when it fails (`lighthouse.yml`).

## Deployment

A push to `main` that changes the site runs `ci.yml`: after `check` passes on that commit, the `cloudflare-deploy` workflow of [deploy-actions](https://github.com/Jubstaaa/deploy-actions) builds, runs `verify:export` and deploys both Workers in the `Production` environment, with the `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` secrets. After a successful deploy, the same Playwright smoke test checks the live site on Desktop Chrome and iPhone 15. Pull requests run the quality gate and a Playwright smoke test of the local build on the same devices.

To roll back the site, run the `rollback.yml` workflow; an empty version goes back one step. As a fallback, put `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` in `.env` and deploy by hand: `docker compose run --rm dev bun run deploy` for the site and `docker compose run --rm dev bun run deploy:app-links` for the app-links Worker. Wrangler cannot log in from the container.

## License

[MIT](LICENSE)
