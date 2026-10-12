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

`.github/workflows/deploy.yml` builds the export on every push to `main`, sanity-checks the output, and rsyncs `out/` to a server over SSH. The workflow reads the `DO_SSH_KEY`, `DO_HOST` and `DO_USER` repository secrets.
