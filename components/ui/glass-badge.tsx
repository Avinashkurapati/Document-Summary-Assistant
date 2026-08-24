"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface GlassBadgeProps {
  children: React.ReactNode;
  variant?: "default" | "primary" | "success" | "warning" | "danger" | "purple" | "cyan";
  size?: "sm" | "md";
  className?: string;
  icon?: React.ReactNode;
}

export function GlassBadge({
  children,
  variant = "default",
  size = "md",
  className,
  icon,
}: GlassBadgeProps) {
  const sizeStyles = {
    sm: "px-2.5 py-0.5 text-[11px] font-medium rounded-full gap-1",
    md: "px-3 py-1 text-xs font-medium rounded-full gap-1.5",
  };

  const variantStyles = {
    default:
      "bg-black/5 dark:bg-white/10 text-foreground border border-black/5 dark:border-white/10 backdrop-blur-md",
    primary:
      "bg-blue-500/15 text-blue-600 dark:text-blue-400 border border-blue-500/25",
    success:
      "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25",
    warning:
      "bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/25",
    danger:
      "bg-rose-500/15 text-rose-600 dark:text-rose-400 border border-rose-500/25",
    purple:
      "bg-purple-500/15 text-purple-600 dark:text-purple-400 border border-purple-500/25",
    cyan:
      "bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 border border-cyan-500/25",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center select-none backdrop-blur-md shadow-sm transition-all",
        sizeStyles[size],
        variantStyles[variant],
        className
      )}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </span>
  );
}
