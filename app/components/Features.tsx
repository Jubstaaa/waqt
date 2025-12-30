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

const features: Feature[] = [
  {
    id: 1,
    title: "Prayer Times & Calendar",
    description:
      "Get precise prayer times with countdown timers and a comprehensive calendar view. Track both Gregorian and Hijri dates with integrated prayer schedules.",
    image: "/images/1.png",
    icon: FaClock,
    color: "from-gradient-emerald-from to-gradient-emerald-to",
    highlights: [
      "Real-time countdown",
      "13 calculation methods",
      "Dual calendar view",
      "Location-based times",
    ],
  },
  {
    id: 2,
    title: "Qibla Finder & More",
    description:
      "Find the direction to Mecca instantly with our advanced compass. Access prayer times, missed prayers tracker, and all features in one place.",
    image: "/images/2.png",
    icon: FaCompass,
    color: "from-gradient-blue-from to-gradient-blue-to",
    highlights: [
      "Real-time compass",
      "Distance to Mecca",
      "Prayer times dashboard",
      "Missed prayers tracker",
    ],
  },
  {
    id: 3,
    title: "Complete Quran",
    description:
      "Read the Holy Quran with beautiful typography, translations, and verse markers. Navigate easily through Juz and Surahs.",
    image: "/images/3.png",
    icon: FaBook,
    color: "from-gradient-purple-from to-gradient-purple-to",
    highlights: [
      "Full Quran text",
      "Verse markers",
      "Juz navigation",
      "Beautiful design",
    ],
  },
  {
    id: 4,
    title: "Prayer Tracker",
    description:
      "Track your missed prayers (Qada) with an intuitive interface. Keep track of Fajr, Dhuhr, Asr, Maghrib, Isha, and Witr prayers.",
    image: "/images/4.png",
    icon: FaChartBar,
    color: "from-gradient-orange-from to-gradient-orange-to",
    highlights: [
      "All prayer types",
      "Easy increment/decrement",
      "Visual tracking",
      "Stay consistent",
    ],
  },
  {
    id: 5,
    title: "Share & Inspire",
    description:
      "Create beautiful Islamic stories and posts with Quranic verses. Share your faith with customizable backgrounds and designs.",
    image: "/images/5.png",
    icon: FaShareAlt,
    color: "from-gradient-indigo-from to-gradient-indigo-to",
    highlights: [
      "Story creator",
      "Quranic verses",
      "Beautiful backgrounds",
      "Easy sharing",
    ],
  },
];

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
        <IconBadge icon={feature.icon} gradientColor={feature.color} size="medium" />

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

  return (
    <section ref={ref} className="relative py-32 bg-background">
      <SectionHeader
        title="Everything You Need"
        description="A comprehensive Islamic companion designed for modern Muslims"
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
