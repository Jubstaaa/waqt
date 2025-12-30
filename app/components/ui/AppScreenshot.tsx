"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface AppScreenshotProps {
  src: string;
  alt: string;
  glowColor?: string;
  priority?: boolean;
  className?: string;
}

export default function AppScreenshot({
  src,
  alt,
  glowColor = "bg-waqt-primary/20",
  priority = false,
  className,
}: AppScreenshotProps) {
  return (
    <div className={cn("relative w-full max-w-sm md:max-w-md mx-auto", className)}>
      {/* Glowing Effect */}
      <motion.div
        className={cn("absolute inset-0 rounded-[40px] blur-3xl", glowColor)}
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.2, 0.3, 0.2],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* App Screenshot */}
      <motion.div
        className="relative rounded-[40px] overflow-hidden shadow-2xl"
        whileHover={{ scale: 1.02, y: -10 }}
        transition={{ duration: 0.3 }}
      >
        <div className="relative aspect-[9/19.5]">
          <Image src={src} alt={alt} fill className="object-cover" priority={priority} />
        </div>
      </motion.div>
    </div>
  );
}
