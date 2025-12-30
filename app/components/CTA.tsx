"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useTranslations } from "next-intl";
import AnimatedBackground from "./ui/AnimatedBackground";
import DownloadButtons from "./ui/DownloadButtons";
import StatsGrid from "./ui/StatsGrid";

export default function CTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const t = useTranslations("cta");

  const stats = [
    { value: t("stats.languages.value"), label: t("stats.languages.label") },
    { value: t("stats.free.value"), label: t("stats.free.label") },
    { value: t("stats.offline.value"), label: t("stats.offline.label") },
    { value: t("stats.noAds.value"), label: t("stats.noAds.label") },
  ];

  return (
    <section
      ref={ref}
      className="relative py-32 bg-gradient-to-br from-waqt-primary via-gradient-emerald-from to-gradient-teal-to overflow-hidden"
    >
      <AnimatedBackground variant="white" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          className="max-w-5xl mx-auto text-center"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
        >
          {/* Logo */}
          <motion.div
            className="inline-flex items-center justify-center w-32 h-32 bg-white rounded-3xl shadow-2xl mb-8 p-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ scale: 1.1, rotate: 5 }}
          >
            <Image
              src="/logo.png"
              alt="WAQT"
              width={96}
              height={96}
              className="w-full h-full object-contain"
            />
          </motion.div>

          {/* Heading */}
          <motion.h2
            className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {t("title")}
          </motion.h2>

          {/* Description */}
          <motion.p
            className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {t("description")}
          </motion.p>

          {/* Download Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <DownloadButtons
              variant="white"
              size="large"
              layout="detailed"
              className="mb-12"
            />
          </motion.div>

          {/* Coming Soon Badge */}
          <motion.div
            className="inline-block mb-12"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <motion.span
              className="px-8 py-3 bg-white/20 backdrop-blur-md text-white rounded-full text-lg font-semibold border border-white/30"
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.3)" }}
            >
              {t("comingSoon")}
            </motion.span>
          </motion.div>

          {/* Trust Indicators */}
          <StatsGrid stats={stats} isInView={isInView} columns={4} variant="white" />
        </motion.div>
      </div>
    </section>
  );
}
