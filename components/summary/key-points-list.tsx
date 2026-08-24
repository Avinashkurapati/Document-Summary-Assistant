"use client";

import React from "react";
import { Lightbulb } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";

interface KeyPointsListProps {
  keyPoints: string[];
  mainIdeas: string[];
}

export function KeyPointsList({ keyPoints, mainIdeas }: KeyPointsListProps) {
  return (
    <div className="space-y-6">
      {/* Main Ideas / Core Themes */}
      {mainIdeas && mainIdeas.length > 0 && (
        <GlassCard className="p-6">
          <div className="flex items-center gap-2 mb-4 pb-2 border-b border-black/5 dark:border-white/10">
            <Lightbulb className="w-4 h-4 text-amber-500" />
            <h3 className="text-sm font-semibold tracking-tight text-foreground">
              Core Strategic Ideas
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {mainIdeas.map((idea, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 flex items-start gap-3"
              >
                <span className="w-6 h-6 rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400 text-xs font-bold flex items-center justify-center shrink-0">
                  0{idx + 1}
                </span>
                <p className="text-xs text-foreground/90 leading-relaxed font-medium">
                  {idea}
                </p>
              </div>
            ))}
          </div>
        </GlassCard>
      )}

      {/* Key Takeaways */}
      {keyPoints && keyPoints.length > 0 && (
        <GlassCard className="p-6">
          <div className="flex items-center gap-2 mb-4 pb-2 border-b border-black/5 dark:border-white/10">
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            <h3 className="text-sm font-semibold tracking-tight text-foreground">
              Key Insights & Takeaways
            </h3>
          </div>
          <ul className="space-y-3">
            {keyPoints.map((point, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-xs md:text-sm text-foreground/90 leading-relaxed p-2.5 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
              >
                <div className="w-5 h-5 rounded-lg bg-blue-500/15 text-blue-600 dark:text-blue-400 text-[11px] font-semibold flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </div>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </GlassCard>
      )}
    </div>
  );
}
