"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface Stat {
  value: string;
  label: string;
}

interface StatsGridProps {
  stats: Stat[];
  isInView: boolean;
  columns?: 2 | 3 | 4;
  variant?: "primary" | "white";
  className?: string;
}

export default function StatsGrid({
  stats,
  isInView,
  columns = 3,
  variant = "primary",
  className,
}: StatsGridProps) {
  const gridCols = {
    2: "grid-cols-2",
    3: "grid-cols-3",
    4: "grid-cols-2 md:grid-cols-4",
  };

  const textColor =
    variant === "white"
      ? { value: "text-white", label: "text-white/80" }
      : { value: "text-waqt-primary", label: "text-foreground-secondary" };

  return (
    <motion.div
      className={cn(
        "grid gap-6 md:gap-8",
        gridCols[columns],
        variant === "white" && "pt-12 border-t border-white/20",
        className
      )}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, delay: 0.6 }}
    >
      {stats.map((stat, idx) => (
        <motion.div
          key={idx}
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.7 + idx * 0.1 }}
          whileHover={{ scale: 1.1 }}
        >
          <div className={cn("text-3xl md:text-4xl font-black mb-2", textColor.value)}>
            {stat.value}
          </div>
          <div className={cn("text-sm font-medium", textColor.label)}>
            {stat.label}
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}
