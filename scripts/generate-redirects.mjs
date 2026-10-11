// A static export has no middleware, so unprefixed URLs (/, /support, /privacy,
// /terms) would 404. Emit small redirect pages for them: the locale is picked
// from the browser language, falling back to the default.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { routing } from "../i18n/routing.ts";

const paths = ["", "support", "privacy", "terms"];
const { locales, defaultLocale } = routing;

const page = (path) => {
  const suffix = path ? `${path}/` : "";
  const fallback = `/${defaultLocale}/${suffix}`;
  return `<!doctype html>
<html><head><meta charset="utf-8"><title>Redirecting…</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="https://waqt.haccoo.dev${fallback}">
<meta http-equiv="refresh" content="0;url=${fallback}">
<script>
var l=${JSON.stringify(locales)},d=${JSON.stringify(defaultLocale)},c=d;
for(var i=0;i<(navigator.languages||[]).length;i++){var s=navigator.languages[i].toLowerCase();if(l.indexOf(s)>-1){c=s;break}s=s.split("-")[0];if(l.indexOf(s)>-1){c=s;break}}
location.replace("/"+c+"/${suffix}"+location.search+location.hash);
</script></head>
<body><a href="${fallback}">Continue</a></body></html>`;
};

for (const path of paths) {
  const dir = join("out", path);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), page(path));
}
