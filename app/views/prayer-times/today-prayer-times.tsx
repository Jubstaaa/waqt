"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";

import { PRAYERS } from "@/lib/prayer-times/prayer-times.constants";
import type { PrayerName } from "@/lib/prayer-times/prayer-times.types";
import {
  formatHijriDate,
  formatPrayerTime,
  getCityDate,
  getDayPrayerTimes,
  getNextPrayer,
} from "@/lib/prayer-times/prayer-times.utils";
import { cn } from "@/lib/utils";

import type { TodayPrayerTimesProps } from "./prayer-times.types";

interface NextPrayerState {
  prayer: PrayerName;
  hours: number;
  minutes: number;
}

// The page is a static file rebuilt once a day, so the times it was built with
// can be a day old. On load the card recalculates for the visitor's actual now.
export default function TodayPrayerTimes({ location, hijriDate, times }: TodayPrayerTimesProps) {
  const locale = useLocale();
  const t = useTranslations("prayerTimes");

  const [current, setCurrent] = useState({ hijriDate, times });
  const [next, setNext] = useState<NextPrayerState | null>(null);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const { year, month, day } = getCityDate(location, now);
      const today = getDayPrayerTimes(location, year, month, day);
      const upcoming = getNextPrayer(location, now);
      const minutesLeft = Math.max(0, Math.ceil((upcoming.time.getTime() - now.getTime()) / 60000));

      setCurrent({
        hijriDate: formatHijriDate(now, locale, location.tz),
        times: Object.fromEntries(
          PRAYERS.map((prayer) => [prayer, formatPrayerTime(today.times[prayer], locale, location.tz)])
        ) as Record<PrayerName, string>,
      });
      setNext({ prayer: upcoming.prayer, hours: Math.floor(minutesLeft / 60), minutes: minutesLeft % 60 });
    };

    update();
    const interval = setInterval(update, 30_000);

    return () => clearInterval(interval);
  }, [location, locale]);

  return (
    <section className="rounded-3xl border border-border-light bg-surface p-6 md:p-8">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-2xl font-bold text-foreground">{t("city.today")}</h2>
        <p className="text-foreground-secondary">
          {t("city.hijriDate")}: {current.hijriDate}
        </p>
      </div>
      <p className="mb-6 min-h-7 text-lg font-semibold text-waqt-primary" aria-live="polite">
        {next &&
          `${t("city.nextPrayer", { prayer: t(`prayers.${next.prayer}`) })} · ${t("city.remaining", {
            hours: next.hours,
            minutes: next.minutes,
          })}`}
      </p>
      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {PRAYERS.map((prayer) => (
          <div
            key={prayer}
            className={cn(
              "rounded-2xl border px-4 py-4 text-center",
              next?.prayer === prayer ? "border-waqt-primary bg-waqt-primary/10" : "border-border-light"
            )}
          >
            <dt className="text-sm text-foreground-secondary">{t(`prayers.${prayer}`)}</dt>
            <dd className="mt-1 text-2xl font-black text-foreground tabular-nums">{current.times[prayer]}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
