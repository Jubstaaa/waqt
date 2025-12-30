"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  title: string | ReactNode;
  description?: string;
  isInView: boolean;
  centered?: boolean;
  className?: string;
}

export default function SectionHeader({
  title,
  description,
  isInView,
  centered = true,
  className,
}: SectionHeaderProps) {
  return (
    <motion.div
      className={cn(
        "container mx-auto px-6 mb-16 md:mb-20",
        centered && "text-center",
        className
      )}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="text-5xl md:text-6xl font-black text-foreground mb-6">
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "text-xl md:text-2xl text-foreground-secondary",
            centered && "max-w-3xl mx-auto"
          )}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
