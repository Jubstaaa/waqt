import { readFileSync } from "node:fs";
import { join } from "node:path";
import { marked } from "marked";

import { routing } from "@/i18n/routing";

import type { Guide, GuideMeta } from "./guides.types";

const CONTENT_DIR = join(process.cwd(), "content", "guides");

// Guides are written by hand, so only these locales have their own copy. Every
// other locale shows the English text with a canonical to the English page.
export const GUIDE_LOCALES = ["en", "tr", "ar", "id"];

export const GUIDE_SLUGS = [
  "why-prayer-times-differ",
  "how-to-find-qibla",
  "prayer-times-in-europe",
  "imsak-suhoor-iftar-times",
];

const WORDS_PER_MINUTE = 200;

export function getGuideLocale(locale: string) {
  return GUIDE_LOCALES.includes(locale) ? locale : routing.defaultLocale;
}

function parseGuide(slug: string, locale: string): Guide {
  const source = readFileSync(join(CONTENT_DIR, slug, `${locale}.md`), "utf8");
  const [, frontmatter, body] = source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) ?? [];
  if (!frontmatter) throw new Error(`content/guides/${slug}/${locale}.md has no frontmatter`);

  const fields = Object.fromEntries(
    frontmatter.split("\n").map((line) => {
      const index = line.indexOf(":");
      return [line.slice(0, index).trim(), line.slice(index + 1).trim()];
    })
  );

  return {
    slug,
    locale,
    title: fields.title,
    description: fields.description,
    readingMinutes: Math.max(1, Math.round(body.split(/\s+/).length / WORDS_PER_MINUTE)),
    html: marked.parse(body, { async: false }),
  };
}

export function getGuide(slug: string, locale: string) {
  return parseGuide(slug, getGuideLocale(locale));
}

export function getGuides(locale: string): GuideMeta[] {
  return GUIDE_SLUGS.map((slug) => {
    const { title, description, readingMinutes, locale: guideLocale } = getGuide(slug, locale);
    return { slug, locale: guideLocale, title, description, readingMinutes };
  });
}
