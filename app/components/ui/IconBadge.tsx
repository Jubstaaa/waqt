"use client";

import { motion } from "framer-motion";
import { IconType } from "react-icons";
import { cn } from "@/lib/utils";

interface IconBadgeProps {
  icon: IconType;
  gradientColor: string;
  size?: "small" | "medium" | "large";
  className?: string;
}

export default function IconBadge({
  icon: Icon,
  gradientColor,
  size = "medium",
  className,
}: IconBadgeProps) {
  const sizes = {
    small: { container: "w-12 h-12", icon: "w-6 h-6" },
    medium: { container: "w-16 h-16", icon: "w-8 h-8" },
    large: { container: "w-20 h-20", icon: "w-10 h-10" },
  };

  return (
    <motion.div
      className={cn(
        "inline-flex items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg",
        gradientColor,
        sizes[size].container,
        className
      )}
      whileHover={{ scale: 1.1, rotate: 5 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <Icon className={sizes[size].icon} />
    </motion.div>
  );
}
