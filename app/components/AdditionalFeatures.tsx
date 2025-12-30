"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  FaBook,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaBell,
  FaChartBar,
  FaMoon,
} from "react-icons/fa";
import { IconType } from "react-icons";
import { useTranslations } from "next-intl";
import SectionHeader from "./ui/SectionHeader";
import IconBadge from "./ui/IconBadge";

interface AdditionalFeature {
  icon: IconType;
  title: string;
  description: string;
  color: string;
}

export default function AdditionalFeatures() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const t = useTranslations("additionalFeatures");

  const additionalFeatures: AdditionalFeature[] = [
    {
      icon: FaBook,
      title: t("items.quran.title"),
      description: t("items.quran.description"),
      color: "from-gradient-green-from to-gradient-green-to",
    },
    {
      icon: FaCalendarAlt,
      title: t("items.calendar.title"),
      description: t("items.calendar.description"),
      color: "from-gradient-yellow-from to-gradient-yellow-to",
    },
    {
      icon: FaMapMarkerAlt,
      title: t("items.mosques.title"),
      description: t("items.mosques.description"),
      color: "from-gradient-teal-from to-gradient-teal-to",
    },
    {
      icon: FaBell,
      title: t("items.notifications.title"),
      description: t("items.notifications.description"),
      color: "from-gradient-orange-from to-gradient-orange-to",
    },
    {
      icon: FaChartBar,
      title: t("items.tracker.title"),
      description: t("items.tracker.description"),
      color: "from-gradient-blue-from to-gradient-blue-to",
    },
    {
      icon: FaMoon,
      title: t("items.ramadan.title"),
      description: t("items.ramadan.description"),
      color: "from-gradient-purple-from to-gradient-purple-to",
    },
  ];

  return (
    <section ref={ref} className="relative py-32 bg-background">
      <div className="container mx-auto px-6">
        <SectionHeader
          title={
            <>
              {t("titlePart1")} <span className="text-waqt-primary">{t("titleHighlight")}</span>
            </>
          }
          description={t("description")}
          isInView={isInView}
        />

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {additionalFeatures.map((feature, index) => (
            <motion.div
              key={index}
              className="relative bg-surface rounded-3xl p-8 border border-border overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              {/* Gradient Background on Hover */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0`}
                whileHover={{ opacity: 0.05 }}
                transition={{ duration: 0.3 }}
              />

              {/* Gradient Accent Top */}
              <motion.div
                className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${feature.color}`}
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.3 }}
              />

              {/* Content */}
              <div className="relative z-10">
                <IconBadge
                  icon={feature.icon}
                  gradientColor={feature.color}
                  size="medium"
                  className="mb-6"
                />

                <h3 className="text-2xl font-black text-foreground mb-3">
                  {feature.title}
                </h3>

                <p className="text-foreground-secondary leading-relaxed">
                  {feature.description}
                </p>
              </div>

              {/* Shadow Effect */}
              <motion.div
                className="absolute inset-0 rounded-3xl shadow-none"
                whileHover={{
                  boxShadow:
                    "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
                }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
