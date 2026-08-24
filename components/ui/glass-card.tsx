"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: "default" | "subtle" | "glow" | "interactive";
  glowColor?: "blue" | "purple" | "cyan" | "emerald" | "amber";
  enable3DTilt?: boolean;
  className?: string;
}

export function GlassCard({
  children,
  variant = "default",
  glowColor = "blue",
  enable3DTilt = false,
  className,
  style,
  ...props
}: GlassCardProps) {
  const glowStyles = {
    blue: "hover:shadow-glow-blue hover:border-blue-500/40",
    purple: "hover:shadow-glow-purple hover:border-purple-500/40",
    cyan: "hover:shadow-glow-cyan hover:border-cyan-500/40",
    emerald: "hover:shadow-[0_0_30px_-4px_rgba(16,185,129,0.4)] hover:border-emerald-500/40",
    amber: "hover:shadow-glow-amber hover:border-amber-500/40",
  };

  const baseStyles =
    "relative rounded-3xl backdrop-blur-xl transition-all duration-200 overflow-hidden text-foreground";

  const variantStyles = {
    default:
      "bg-white/85 dark:bg-slate-900/80 border border-white/70 dark:border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.06)] dark:shadow-[0_16px_40px_0_rgba(0,0,0,0.45)]",
    subtle:
      "bg-white/50 dark:bg-slate-950/50 border border-white/50 dark:border-white/10 backdrop-blur-lg",
    glow: cn(
      "bg-white/90 dark:bg-slate-900/80 border border-white/70 dark:border-white/15",
      glowStyles[glowColor]
    ),
    interactive: cn(
      "bg-white/85 dark:bg-slate-900/80 border border-white/70 dark:border-white/10 hover:bg-white/95 dark:hover:bg-slate-900/90 cursor-pointer hover:shadow-xl hover:border-primary/40 hover:-translate-y-0.5",
      glowStyles[glowColor]
    ),
  };

  return (
    <div
      className={cn(baseStyles, variantStyles[variant], className)}
      style={{
        transform: "translateZ(0)",
        WebkitFontSmoothing: "antialiased",
        MozOsxFontSmoothing: "grayscale",
        textRendering: "optimizeLegibility",
        ...style,
      }}
      {...props}
    >
      {/* Specular highlight top-edge reflection */}
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/60 dark:via-white/20 to-transparent pointer-events-none z-10" />

      {/* Inner Content - 100% Crisp & High-Contrast Typography */}
      <div className="relative z-10 text-foreground">
        {children}
      </div>
    </div>
  );
}
