"use client";

import React from "react";
import { BookOpen, BarChart3, Clock, HelpCircle, Info } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { GlassBadge } from "@/components/ui/glass-badge";
import { ReadabilityMetrics } from "@/types/document";

interface ReadabilityCardProps {
  metrics: ReadabilityMetrics;
}

export function ReadabilityCard({ metrics }: ReadabilityCardProps) {
  return (
    <GlassCard className="p-6 md:p-8 space-y-6">
      {/* Header with Aligned Badge */}
      <div className="flex items-center justify-between pb-3 border-b border-black/5 dark:border-white/10">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
            <BookOpen className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-tight text-foreground">
              Readability & Complexity Analysis
            </h3>
            <span className="text-[11px] text-muted-foreground">
              Flesch-Kincaid & Quantitative Complexity Benchmark
            </span>
          </div>
        </div>
        <GlassBadge variant="cyan" size="sm">
          {metrics.complexityRating || "Standard"}
        </GlassBadge>
      </div>

      {/* 3 Balanced Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Flesch Reading Ease */}
        <div className="p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 flex flex-col justify-between space-y-2">
          <div className="text-xs font-medium text-muted-foreground flex items-center justify-between">
            <span>Reading Ease</span>
            <BarChart3 className="w-3.5 h-3.5 text-blue-500" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
            {metrics.readingEaseScore}/100
          </div>
          <p className="text-[11px] text-muted-foreground leading-snug">
            Higher score indicates easier scanning
          </p>
        </div>

        {/* Flesch-Kincaid Grade Level */}
        <div className="p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 flex flex-col justify-between space-y-2">
          <div className="text-xs font-medium text-muted-foreground flex items-center justify-between">
            <span>Grade Level</span>
            <HelpCircle className="w-3.5 h-3.5 text-purple-500" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
            Grade {metrics.fleschKincaidGrade}
          </div>
          <p className="text-[11px] text-muted-foreground leading-snug">
            Target education level for comprehension
          </p>
        </div>

        {/* Avg Sentence Length */}
        <div className="p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 flex flex-col justify-between space-y-2">
          <div className="text-xs font-medium text-muted-foreground flex items-center justify-between">
            <span>Avg Sentence Length</span>
            <Clock className="w-3.5 h-3.5 text-amber-500" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
            {metrics.averageSentenceLength} words
          </div>
          <p className="text-[11px] text-muted-foreground leading-snug">
            Ideal: 14 - 20 words per sentence
          </p>
        </div>
      </div>

      {/* Symmetrically Aligned Assessment Callout Banner with Generous Space from the Upper Side */}
      <div className="pt-3">
        <div className="p-4 sm:p-5 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-xs text-foreground/90 flex items-center gap-3.5 shadow-sm">
          <div className="w-8 h-8 rounded-xl bg-blue-500/15 text-blue-500 flex items-center justify-center shrink-0">
            <Info className="w-4 h-4" />
          </div>
          <div className="flex flex-wrap items-center gap-1.5 leading-relaxed">
            <span className="font-semibold text-blue-600 dark:text-blue-400">
              Assessment:
            </span>
            <span className="text-slate-800 dark:text-slate-200">
              {metrics.levelDescription}
            </span>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}
