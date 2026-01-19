"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  FaClock,
  FaCompass,
  FaBook,
  FaCheckCircle,
  FaChartBar,
  FaShareAlt,
} from "react-icons/fa";
import { IconType } from "react-icons";
import { useTranslations, useLocale } from "next-intl";
import { getLocalizedImagePath } from "@/lib/utils";
import SectionHeader from "./ui/SectionHeader";
import IconBadge from "./ui/IconBadge";
import AppScreenshot from "./ui/AppScreenshot";

interface Feature {
  id: number;
  title: string;
  description: string;
  image: string;
  icon: IconType;
  color: string;
  highlights: string[];
}

interface FeatureCardProps {
  feature: Feature;
  index: number;
}

function FeatureCard({ feature, index }: FeatureCardProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const isEven = index % 2 === 1;

  return (
    <motion.div
      ref={ref}
      className={`grid lg:grid-cols-2 gap-12 items-center mb-32 ${
        isEven ? "lg:flex-row-reverse" : ""
      }`}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
    >
      {/* Content */}
      <motion.div
        className={`${isEven ? "lg:order-2" : ""} space-y-6`}
        initial={{ opacity: 0, x: isEven ? 50 : -50 }}
        animate={
          isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: isEven ? 50 : -50 }
        }
        transition={{ duration: 0.6, delay: index * 0.2 + 0.2 }}
      >
        <IconBadge
          icon={feature.icon}
          gradientColor={feature.color}
          size="medium"
        />

        <h3 className="text-4xl md:text-5xl font-black text-foreground">
          {feature.title}
        </h3>

        <p className="text-lg md:text-xl text-foreground-secondary leading-relaxed">
          {feature.description}
        </p>

        {/* Highlights */}
        <ul className="grid sm:grid-cols-2 gap-4">
          {feature.highlights.map((highlight, idx) => (
            <motion.li
              key={idx}
              className="flex items-center gap-3 text-foreground"
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{
                duration: 0.4,
                delay: index * 0.2 + 0.4 + idx * 0.1,
              }}
            >
              <FaCheckCircle className="w-6 h-6 text-waqt-primary shrink-0" />
              <span className="font-semibold">{highlight}</span>
            </motion.li>
          ))}
        </ul>
      </motion.div>

      {/* Image - Direct Screenshot */}
      <motion.div
        className={`${isEven ? "lg:order-1" : ""}`}
        initial={{ opacity: 0, x: isEven ? -50 : 50 }}
        animate={
          isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: isEven ? -50 : 50 }
        }
        transition={{ duration: 0.6, delay: index * 0.2 + 0.2 }}
      >
        <AppScreenshot
          src={feature.image}
          alt={feature.title}
          glowColor={`bg-gradient-to-br ${feature.color} opacity-20`}
        />
      </motion.div>
    </motion.div>
  );
}

export default function Features() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const t = useTranslations("features");
  const locale = useLocale();

  const features: Feature[] = [
    {
      id: 1,
      title: t("items.prayerTimes.title"),
      description: t("items.prayerTimes.description"),
      image: getLocalizedImagePath(locale, "in-app-image-2.webp"),
      icon: FaClock,
      color: "from-gradient-emerald-from to-gradient-emerald-to",
      highlights: [
        t("items.prayerTimes.highlights.0"),
        t("items.prayerTimes.highlights.1"),
        t("items.prayerTimes.highlights.2"),
        t("items.prayerTimes.highlights.3"),
      ],
    },
    {
      id: 2,
      title: t("items.qibla.title"),
      description: t("items.qibla.description"),
      image: getLocalizedImagePath(locale, "in-app-image-3.webp"),
      icon: FaCompass,
      color: "from-gradient-blue-from to-gradient-blue-to",
      highlights: [
        t("items.qibla.highlights.0"),
        t("items.qibla.highlights.1"),
        t("items.qibla.highlights.2"),
        t("items.qibla.highlights.3"),
      ],
    },
    {
      id: 3,
      title: t("items.quran.title"),
      description: t("items.quran.description"),
      image: getLocalizedImagePath(locale, "in-app-image-4.webp"),
      icon: FaBook,
      color: "from-gradient-purple-from to-gradient-purple-to",
      highlights: [
        t("items.quran.highlights.0"),
        t("items.quran.highlights.1"),
        t("items.quran.highlights.2"),
        t("items.quran.highlights.3"),
      ],
    },
    {
      id: 4,
      title: t("items.tracker.title"),
      description: t("items.tracker.description"),
      image: getLocalizedImagePath(locale, "in-app-image-5.webp"),
      icon: FaChartBar,
      color: "from-gradient-orange-from to-gradient-orange-to",
      highlights: [
        t("items.tracker.highlights.0"),
        t("items.tracker.highlights.1"),
        t("items.tracker.highlights.2"),
        t("items.tracker.highlights.3"),
      ],
    },
    {
      id: 5,
      title: t("items.share.title"),
      description: t("items.share.description"),
      image: getLocalizedImagePath(locale, "in-app-image-6.webp"),
      icon: FaShareAlt,
      color: "from-gradient-indigo-from to-gradient-indigo-to",
      highlights: [
        t("items.share.highlights.0"),
        t("items.share.highlights.1"),
        t("items.share.highlights.2"),
        t("items.share.highlights.3"),
      ],
    },
  ];

  return (
    <section ref={ref} className="relative py-32 bg-background">
      <SectionHeader
        title={t("title")}
        description={t("description")}
        isInView={isInView}
      />

      <div className="container mx-auto px-6">
        {features.map((feature, index) => (
          <FeatureCard key={feature.id} feature={feature} index={index} />
        ))}
      </div>
    </section>
  );
}
