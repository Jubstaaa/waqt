import { getLocale } from "next-intl/server";

import { getCityHref, getCityName } from "@/lib/prayer-times/cities";

import type { CityLinksProps } from "./prayer-times.types";

export default async function CityLinks({ title, cities }: CityLinksProps) {
  const locale = await getLocale();

  return (
    <section>
      {title && <h2 className="mb-4 text-2xl font-bold text-foreground">{title}</h2>}
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {cities.map((city) => (
          <li key={city.id}>
            <a
              href={getCityHref(city, locale)}
              className="block rounded-xl border border-border-light bg-surface px-4 py-3 text-foreground hover:border-waqt-primary hover:text-waqt-primary transition-colors"
            >
              {getCityName(city, locale)}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
