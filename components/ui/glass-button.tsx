"use client";

import React, { useRef, useState } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface GlassButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "subtle" | "outline" | "danger" | "ghost";
  size?: "sm" | "md" | "lg" | "icon";
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  className?: string;
  disabled?: boolean;
}

export function GlassButton({
  children,
  variant = "primary",
  size = "md",
  isLoading = false,
  leftIcon,
  rightIcon,
  className,
  disabled,
  onMouseMove,
  onMouseLeave,
  style,
  ...props
}: GlassButtonProps) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setGlarePos({ x, y, opacity: 0.25 });
    if (onMouseMove) onMouseMove(e);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    setGlarePos((prev) => ({ ...prev, opacity: 0 }));
    if (onMouseLeave) onMouseLeave(e);
  };

  const sizeStyles = {
    sm: "h-9 px-3.5 text-xs rounded-xl gap-1.5",
    md: "h-11 px-5 text-sm rounded-2xl gap-2 font-medium",
    lg: "h-13 px-7 text-base rounded-2xl gap-2.5 font-medium",
    icon: "h-10 w-10 p-0 rounded-2xl justify-center items-center",
  };

  const variantStyles = {
    primary:
      "bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500 hover:from-blue-500 hover:to-indigo-500 text-white shadow-[0_6px_20px_0_rgba(59,130,246,0.35)] border border-white/25 active:shadow-inner",
    secondary:
      "bg-white/85 dark:bg-slate-800/85 text-foreground hover:bg-white dark:hover:bg-slate-750 border border-black/10 dark:border-white/15 shadow-[0_4px_16px_0_rgba(0,0,0,0.06)] backdrop-blur-lg",
    subtle:
      "bg-black/5 dark:bg-white/5 text-foreground hover:bg-black/10 dark:hover:bg-white/10 border border-black/5 dark:border-white/10 backdrop-blur-md",
    outline:
      "bg-transparent text-foreground hover:bg-black/5 dark:hover:bg-white/5 border border-black/15 dark:border-white/20",
    danger:
      "bg-rose-500/15 hover:bg-rose-500/25 text-rose-600 dark:text-rose-400 border border-rose-500/30",
    ghost:
      "bg-transparent text-muted-foreground hover:text-foreground hover:bg-black/5 dark:hover:bg-white/5 border-transparent",
  };

  return (
    <button
      ref={btnRef}
      disabled={disabled || isLoading}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "relative inline-flex items-center justify-center select-none font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 disabled:opacity-50 disabled:pointer-events-none overflow-hidden cursor-pointer hover:-translate-y-1 hover:shadow-xl active:translate-y-0.5 active:scale-[0.98]",
        sizeStyles[size],
        variantStyles[variant],
        className
      )}
      style={{
        transformStyle: "preserve-3d",
        ...style,
      }}
      {...props}
    >
      {/* Dynamic 3D Glare Light Follower */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-200"
        style={{
          opacity: glarePos.opacity,
          background: `radial-gradient(circle 120px at ${glarePos.x}% ${glarePos.y}%, rgba(255, 255, 255, 0.4), transparent 80%)`,
        }}
      />

      {/* Specular Top Edge Light Streak */}
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/40 to-transparent pointer-events-none" />

      {isLoading ? (
        <div className="flex items-center gap-2 relative z-10" style={{ transform: "translateZ(8px)" }}>
          <Loader2 className="h-4 w-4 animate-spin text-current" />
          <span>Processing...</span>
        </div>
      ) : (
        <div className="flex items-center gap-2 relative z-10" style={{ transform: "translateZ(8px)" }}>
          {leftIcon && <span className="shrink-0">{leftIcon}</span>}
          <span>{children}</span>
          {rightIcon && <span className="shrink-0">{rightIcon}</span>}
        </div>
      )}
    </button>
  );
}
