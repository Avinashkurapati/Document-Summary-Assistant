"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ProgressBarProps {
  value: number; // 0 to 100
  statusText?: string;
  size?: "sm" | "md" | "lg";
  color?: "blue" | "purple" | "emerald" | "gradient";
  className?: string;
}

export function ProgressBar({
  value,
  statusText,
  size = "md",
  color = "gradient",
  className,
}: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, value));

  const heightClasses = {
    sm: "h-1.5",
    md: "h-2.5",
    lg: "h-4",
  };

  const colorGradients = {
    blue: "bg-gradient-to-r from-blue-600 to-cyan-500",
    purple: "bg-gradient-to-r from-purple-600 to-indigo-500",
    emerald: "bg-gradient-to-r from-emerald-600 to-teal-500",
    gradient: "bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500",
  };

  return (
    <div className={cn("w-full space-y-1.5", className)}>
      {statusText && (
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>{statusText}</span>
          <span className="font-mono font-medium">{Math.round(clamped)}%</span>
        </div>
      )}
      <div
        className={cn(
          "w-full rounded-full bg-black/5 dark:bg-white/10 overflow-hidden p-0.5 backdrop-blur-md border border-black/5 dark:border-white/10",
          heightClasses[size]
        )}
      >
        <motion.div
          className={cn("h-full rounded-full relative", colorGradients[color])}
          initial={{ width: 0 }}
          animate={{ width: `${clamped}%` }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          {/* Shimmer light bar */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
        </motion.div>
      </div>
    </div>
  );
}
