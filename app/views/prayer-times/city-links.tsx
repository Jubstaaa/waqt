import { getLocale } from "next-intl/server";

import { Link } from "@/i18n/navigation";
import { getCityName, getCityPath } from "@/lib/prayer-times/cities";

import type { CityLinksProps } from "./prayer-times.types";

export default async function CityLinks({ title, cities }: CityLinksProps) {
  const locale = await getLocale();

  return (
    <section>
      {title && <h2 className="mb-4 text-2xl font-bold text-foreground">{title}</h2>}
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {cities.map((city) => {
          const { locale: pageLocale, path } = getCityPath(city, locale);

          return (
            <li key={city.id}>
              <Link
                href={path}
                locale={pageLocale}
                className="block rounded-xl border border-border-light bg-surface px-4 py-3 text-foreground hover:border-waqt-primary hover:text-waqt-primary transition-colors"
              >
                {getCityName(city, locale)}
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
