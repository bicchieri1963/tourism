"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type GlassCardProps = {
  children: React.ReactNode;
  className?: string;
  strong?: boolean;
  hover?: boolean;
};

export function GlassCard({
  children,
  className,
  strong = false,
  hover = true,
}: GlassCardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -4, scale: 1.01 } : undefined}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className={cn(
        "rounded-2xl p-6",
        strong ? "glass-strong" : "glass",
        className,
      )}
    >
      {children}
    </motion.div>
  );
}
