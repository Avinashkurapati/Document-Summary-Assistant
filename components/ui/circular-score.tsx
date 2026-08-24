"use client";

import React from "react";
import { motion } from "framer-motion";

interface CircularScoreProps {
  score: number; // 0 to 100
  size?: number;
  strokeWidth?: number;
  label?: string;
  sublabel?: string;
  color?: "blue" | "purple" | "emerald" | "amber" | "rose" | "auto";
  showPercent?: boolean;
}

export function CircularScore({
  score,
  size = 140,
  strokeWidth = 10,
  label = "Quality Score",
  sublabel,
  color = "auto",
  showPercent = false,
}: CircularScoreProps) {
  const center = size / 2;
  const radius = center - strokeWidth;
  const circumference = 2 * Math.PI * radius;
  const clampedScore = Math.max(0, Math.min(100, score));
  const strokeDashoffset = circumference - (circumference * clampedScore) / 100;

  // Determine color theme
  let gradientFrom = "#60a5fa";
  let gradientTo = "#3b82f6";
  let glowColor = "rgba(59, 130, 246, 0.4)";

  if (color === "auto") {
    if (clampedScore >= 90) {
      gradientFrom = "#34d399";
      gradientTo = "#059669";
      glowColor = "rgba(16, 185, 129, 0.4)";
    } else if (clampedScore >= 75) {
      gradientFrom = "#60a5fa";
      gradientTo = "#2563eb";
      glowColor = "rgba(59, 130, 246, 0.4)";
    } else if (clampedScore >= 60) {
      gradientFrom = "#fbbf24";
      gradientTo = "#d97706";
      glowColor = "rgba(245, 158, 11, 0.4)";
    } else {
      gradientFrom = "#fb7185";
      gradientTo = "#e11d48";
      glowColor = "rgba(244, 63, 94, 0.4)";
    }
  } else if (color === "purple") {
    gradientFrom = "#c084fc";
    gradientTo = "#7c3aed";
    glowColor = "rgba(168, 85, 247, 0.4)";
  } else if (color === "emerald") {
    gradientFrom = "#34d399";
    gradientTo = "#059669";
    glowColor = "rgba(16, 185, 129, 0.4)";
  } else if (color === "amber") {
    gradientFrom = "#fbbf24";
    gradientTo = "#d97706";
    glowColor = "rgba(245, 158, 11, 0.4)";
  }

  const gradientId = `score-grad-${Math.random().toString(36).slice(2, 8)}`;

  return (
    <div
      className="relative inline-flex flex-col items-center justify-center group transition-transform duration-300 hover:scale-105"
      style={{ transformStyle: "preserve-3d", perspective: "800px" }}
    >
      {/* 3D Soft Ambient Backglow */}
      <div
        className="absolute inset-2 rounded-full blur-xl opacity-30 group-hover:opacity-60 transition-opacity"
        style={{ background: glowColor }}
      />

      <svg
        width={size}
        height={size}
        className="transform -rotate-90 relative z-10"
        style={{ filter: `drop-shadow(0 6px 16px ${glowColor})` }}
      >
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={gradientFrom} />
            <stop offset="100%" stopColor={gradientTo} />
          </linearGradient>
        </defs>

        {/* 3D Depth Track */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="transparent"
          className="text-black/5 dark:text-white/10"
        />

        {/* Animated Progress Ring */}
        <motion.circle
          cx={center}
          cy={center}
          r={radius}
          stroke={`url(#${gradientId})`}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          strokeLinecap="round"
          fill="transparent"
        />
      </svg>

      {/* Center numerical label with 3D Depth Elevation */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center text-center z-20 pointer-events-none"
        style={{ transform: "translateZ(14px)" }}
      >
        <motion.span
          className="text-3xl font-extrabold tracking-tight text-foreground"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          {Math.round(clampedScore)}
          {showPercent && <span className="text-sm font-medium">%</span>}
        </motion.span>
        {label && (
          <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider mt-0.5">
            {label}
          </span>
        )}
        {sublabel && (
          <span className="text-[10px] text-muted-foreground font-medium">{sublabel}</span>
        )}
      </div>
    </div>
  );
}
