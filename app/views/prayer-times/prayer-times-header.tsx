import { getLocale } from "next-intl/server";

import { localePath } from "@/lib/hreflang";

import type { PrayerTimesHeaderProps } from "./prayer-times.types";

export default async function PrayerTimesHeader({ title, description, breadcrumbs }: PrayerTimesHeaderProps) {
  const locale = await getLocale();

  return (
    <header className="container mx-auto px-4 md:px-6 pt-20 md:pt-24 pb-8">
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex flex-wrap items-center gap-2 text-sm text-foreground-secondary">
          {breadcrumbs.map((item, index) => (
            <li key={item.label} className="flex items-center gap-2">
              {index > 0 && <span aria-hidden="true">/</span>}
              {item.href ? (
                <a href={localePath(locale, item.href)} className="hover:text-waqt-primary transition-colors">
                  {item.label}
                </a>
              ) : (
                <span aria-current="page" className="text-foreground">
                  {item.label}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <h1 className="text-3xl md:text-5xl font-black text-foreground">{title}</h1>
      {description && <p className="mt-4 max-w-2xl text-lg text-foreground-secondary">{description}</p>}
    </header>
  );
}
