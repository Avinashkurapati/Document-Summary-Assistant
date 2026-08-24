"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FileText,
  Sparkles,
  Upload,
  History,
  Command,
  Menu,
  X,
} from "lucide-react";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { GlassBadge } from "@/components/ui/glass-badge";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/upload", label: "Upload & OCR", icon: Upload },
  { href: "/summary", label: "Summary", icon: FileText },
  { href: "/suggestions", label: "Suggestions", icon: Sparkles },
  { href: "/history", label: "History", icon: History },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-4 inset-x-0 z-40 max-w-6xl mx-auto px-4 pointer-events-none">
      <nav
        className="pointer-events-auto relative flex items-center justify-between px-5 py-3 rounded-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl border border-white/70 dark:border-white/15 shadow-[0_12px_40px_0_rgba(0,0,0,0.1)] dark:shadow-[0_20px_50px_0_rgba(0,0,0,0.55)] transition-all"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Specular highlight border reflection */}
        <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/70 dark:via-white/25 to-transparent pointer-events-none" />

        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group" style={{ transform: "translateZ(10px)" }}>
          <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-500 to-purple-500 flex items-center justify-center text-white shadow-md shadow-blue-500/25 group-hover:scale-105 transition-transform">
            <Sparkles className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-tight bg-gradient-to-r from-foreground via-foreground/90 to-foreground/70 bg-clip-text">
              AuraDoc
            </span>
            <span className="text-[10px] -mt-1 font-medium text-muted-foreground">
              AI Summary Studio
            </span>
          </div>
          <GlassBadge variant="primary" size="sm" className="hidden sm:inline-flex ml-1">
            v2.0
          </GlassBadge>
        </Link>

        {/* Desktop Links */}
        <div
          className="hidden md:flex items-center gap-1 bg-black/5 dark:bg-white/5 p-1 rounded-full border border-black/5 dark:border-white/10"
          style={{ transform: "translateZ(8px)" }}
        >
          {NAV_LINKS.map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "relative px-4 py-1.5 text-xs font-semibold rounded-full transition-all flex items-center gap-1.5",
                  isActive
                    ? "text-white font-bold"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 shadow-md shadow-blue-500/30"
                    transition={{ type: "spring", stiffness: 450, damping: 32 }}
                  />
                )}
                <Icon className="w-3.5 h-3.5 relative z-10" />
                <span className="relative z-10">{label}</span>
              </Link>
            );
          })}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5" style={{ transform: "translateZ(10px)" }}>
          {/* Command trigger */}
          <button
            onClick={() => {
              window.dispatchEvent(
                new KeyboardEvent("keydown", {
                  key: "k",
                  metaKey: true,
                  bubbles: true,
                })
              );
            }}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-full bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/15 text-muted-foreground hover:text-foreground transition-all border border-black/5 dark:border-white/10 shadow-sm hover:scale-105"
            title="Open Command Palette"
          >
            <Command className="w-3.5 h-3.5" />
            <span className="font-mono text-[10px]">K</span>
          </button>

          {/* Theme switcher */}
          <ThemeToggle />

          {/* Mobile menu hamburger */}
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 text-foreground transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            className="pointer-events-auto md:hidden mt-2 p-4 rounded-3xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-3xl border border-white/60 dark:border-white/10 shadow-2xl space-y-1"
          >
            {NAV_LINKS.map(({ href, label, icon: Icon }) => {
              const isActive = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-colors",
                    isActive
                      ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold shadow-md shadow-blue-500/25"
                      : "hover:bg-black/5 dark:hover:bg-white/10 text-muted-foreground hover:text-foreground"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  <span>{label}</span>
                </Link>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
