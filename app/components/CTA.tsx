"use client";

import * as React from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import AnimatedBackground from "./ui/AnimatedBackground";
import DownloadButtons from "./ui/DownloadButtons";
import StatsGrid from "./ui/StatsGrid";
import { CDN_BASE_URL } from "@/lib/utils";

export default function CTA() {
  const t = useTranslations("cta");

  const stats = [
    { value: t("stats.languages.value"), label: t("stats.languages.label") },
    { value: t("stats.free.value"), label: t("stats.free.label") },
    { value: t("stats.offline.value"), label: t("stats.offline.label") },
  ];

  return (
    <section className="relative py-32 bg-gradient-to-br from-waqt-primary via-gradient-emerald-from to-gradient-teal-to overflow-hidden">
      <AnimatedBackground variant="white" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Logo */}
          <div className="inline-flex items-center justify-center w-32 h-32 bg-white rounded-3xl shadow-2xl mb-8 p-6">
            <Image
              src={`${CDN_BASE_URL}/logo.png`}
              alt="WAQT"
              width={96}
              height={96}
              className="w-full h-full object-contain"
            />
          </div>

          {/* Heading */}
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight">
            {t("title")}
          </h2>

          {/* Description */}
          <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto">
            {t("description")}
          </p>

          {/* Download Buttons */}
          <div>
            <DownloadButtons
              variant="white"
              size="large"
              layout="detailed"
              className="mb-12"
            />
          </div>

          {/* Trust Indicators */}
          <StatsGrid
            stats={stats}
            isInView={true}
            columns={3}
            variant="white"
          />
        </div>
      </div>
    </section>
  );
}
