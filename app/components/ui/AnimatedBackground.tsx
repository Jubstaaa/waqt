"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedBackgroundProps {
  variant?: "primary" | "white";
  className?: string;
}

export default function AnimatedBackground({
  variant = "primary",
  className,
}: AnimatedBackgroundProps) {
  const colors =
    variant === "primary"
      ? {
          blob1: "bg-waqt-primary/10",
          blob2: "bg-qibla-primary/10",
        }
      : {
          blob1: "bg-white/10",
          blob2: "bg-white/10",
        };

  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      <motion.div
        className={cn(
          "absolute rounded-full blur-3xl",
          variant === "primary"
            ? "top-0 right-0 w-[600px] h-[600px]"
            : "top-1/4 left-1/4 w-96 h-96",
          colors.blob1
        )}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
          ...(variant === "primary" && { x: [0, 50, 0], y: [0, -50, 0] }),
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className={cn(
          "absolute rounded-full blur-3xl",
          variant === "primary"
            ? "bottom-0 left-0 w-[500px] h-[500px]"
            : "bottom-1/4 right-1/4 w-96 h-96",
          colors.blob2
        )}
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2],
          ...(variant === "primary" && { x: [0, -30, 0], y: [0, 30, 0] }),
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />
    </div>
  );
}
