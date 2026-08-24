"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, Shield, Cpu, Zap } from "lucide-react";
import { GlassBadge } from "@/components/ui/glass-badge";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-black/5 dark:border-white/10 bg-white/30 dark:bg-slate-950/40 backdrop-blur-2xl">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-3 md:col-span-2">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center text-white shadow-md">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="text-base font-bold tracking-tight text-foreground">
                AuraDoc AI Assistant
              </span>
              <GlassBadge variant="cyan" size="sm">
                VisionOS Edition
              </GlassBadge>
            </div>
            <p className="text-xs text-muted-foreground max-w-md leading-relaxed">
              Engineered with precision for executive synthesis, OCR scanning, and editorial critique powered by Advanced AI Intelligence.
            </p>
            <div className="flex items-center gap-4 text-xs text-muted-foreground pt-1">
              <span className="flex items-center gap-1.5 font-medium text-foreground">
                <Cpu className="w-3.5 h-3.5 text-blue-500" /> AI Core
              </span>
              <span className="flex items-center gap-1.5 font-medium text-foreground">
                <Zap className="w-3.5 h-3.5 text-amber-500" /> Tesseract OCR
              </span>
              <span className="flex items-center gap-1.5 font-medium text-foreground">
                <Shield className="w-3.5 h-3.5 text-emerald-500" /> Zero-Data Retention
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-2">
            <div className="text-xs font-semibold uppercase tracking-wider text-foreground">
              Workspaces
            </div>
            <ul className="space-y-1.5 text-xs text-muted-foreground">
              <li>
                <Link href="/upload" className="hover:text-foreground transition-colors">
                  Upload & OCR
                </Link>
              </li>
              <li>
                <Link href="/summary" className="hover:text-foreground transition-colors">
                  Summary Studio
                </Link>
              </li>
              <li>
                <Link href="/suggestions" className="hover:text-foreground transition-colors">
                  AI Critique & Score
                </Link>
              </li>
              <li>
                <Link href="/history" className="hover:text-foreground transition-colors">
                  Document Vault
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-black/5 dark:border-white/5 flex flex-col sm:flex-row items-center justify-between text-xs text-muted-foreground gap-4">
          <p>© {new Date().getFullYear()} AuraDoc AI. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Privacy First</span>
            <span>Local OCR Execution</span>
            <span>Apple-Inspired Aesthetics</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
