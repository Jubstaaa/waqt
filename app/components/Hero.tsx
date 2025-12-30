"use client";

import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";
import AnimatedBackground from "./ui/AnimatedBackground";
import DownloadButtons from "./ui/DownloadButtons";
import AppScreenshot from "./ui/AppScreenshot";
import StatsGrid from "./ui/StatsGrid";

const stats = [
  { value: "24", label: "Languages" },
  { value: "13", label: "Methods" },
  { value: "100%", label: "Free" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      <AnimatedBackground variant="primary" />

      {/* Content */}
      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              className="text-center lg:text-left space-y-8"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              {/* Badge */}
              <motion.div
                className="inline-flex items-center gap-2 px-4 py-2 bg-waqt-primary/10 rounded-full text-waqt-primary font-semibold text-sm mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <FaStar className="w-4 h-4" />
                <span>Your Trusted Prayer Companion</span>
              </motion.div>

              {/* Main Headline */}
              <motion.h1
                className="text-5xl md:text-6xl lg:text-7xl font-black text-foreground leading-tight"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                Never Miss a <span className="text-waqt-primary">Prayer</span>
                <br />
                Again
              </motion.h1>

              {/* Subheadline */}
              <motion.p
                className="text-xl md:text-2xl text-foreground-secondary leading-relaxed max-w-xl mx-auto lg:mx-0"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Accurate prayer times, Qibla direction, and Islamic guidance all
                in one beautiful, free app.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                <DownloadButtons
                  variant="primary"
                  size="medium"
                  layout="simple"
                  className="pt-4 justify-center lg:justify-start"
                />
              </motion.div>

              {/* Trust Indicators */}
              <StatsGrid
                stats={stats}
                isInView={true}
                columns={3}
                variant="primary"
                className="pt-8 max-w-md mx-auto lg:mx-0 text-center lg:text-left"
              />
            </motion.div>

            {/* Right Content - App Screenshot */}
            <motion.div
              className="relative flex items-center justify-center"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <AppScreenshot
                src="/images/1.png"
                alt="WAQT Prayer Times App"
                glowColor="bg-waqt-primary/20"
                priority
              />

              {/* Floating Elements */}
              <motion.div
                className="absolute -top-8 -right-8 w-20 h-20 bg-waqt-primary/20 rounded-2xl backdrop-blur-sm flex items-center justify-center"
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 5, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <FaStar className="w-10 h-10 text-waqt-primary" />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
