import { getLocale, getTranslations } from "next-intl/server";

import { getCityName } from "@/lib/prayer-times/cities";
import { PRAYERS } from "@/lib/prayer-times/prayer-times.constants";
import { formatPrayerTime, getMonthPrayerTimes } from "@/lib/prayer-times/prayer-times.utils";
import { cn } from "@/lib/utils";

import type { MonthlyTimetableProps } from "./prayer-times.types";

export default async function MonthlyTimetable({ city, year, month, today }: MonthlyTimetableProps) {
  const locale = await getLocale();
  const t = await getTranslations("prayerTimes");

  const days = getMonthPrayerTimes(city, year, month);
  const monthLabel = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric", timeZone: "UTC" }).format(
    days[0].date
  );
  const dayFormat = new Intl.DateTimeFormat(locale, { day: "numeric", weekday: "short", timeZone: "UTC" });

  return (
    <section>
      <h2 className="mb-4 text-2xl font-bold text-foreground">
        {t("city.monthlyTitle", { month: monthLabel, city: getCityName(city, locale) })}
      </h2>
      <div className="overflow-x-auto rounded-2xl border border-border-light">
        <table className="w-full min-w-[36rem] text-center text-sm tabular-nums">
          <thead className="bg-surface text-foreground-secondary">
            <tr>
              <th scope="col" className="px-3 py-3 text-start font-semibold">
                {t("city.date")}
              </th>
              {PRAYERS.map((prayer) => (
                <th key={prayer} scope="col" className="px-3 py-3 font-semibold">
                  {t(`prayers.${prayer}`)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {days.map((day, index) => (
              <tr
                key={index}
                className={cn(
                  "border-t border-border-light text-foreground",
                  index + 1 === today && "bg-waqt-primary/10 font-bold"
                )}
              >
                <th scope="row" className="px-3 py-2 text-start font-medium">
                  {dayFormat.format(day.date)}
                </th>
                {PRAYERS.map((prayer) => (
                  <td key={prayer} className="px-3 py-2">
                    {formatPrayerTime(day.times[prayer], locale, city.tz)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
