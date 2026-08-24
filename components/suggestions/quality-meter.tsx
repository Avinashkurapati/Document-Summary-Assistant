"use client";

import React from "react";
import { GlassCard } from "@/components/ui/glass-card";
import { CircularScore } from "@/components/ui/circular-score";
import { ProgressBar } from "@/components/ui/progress-bar";
import { QualityScore } from "@/types/document";
import { Sparkles, CheckCircle2 } from "lucide-react";

interface QualityMeterProps {
  score: QualityScore;
}

export function QualityMeter({ score }: QualityMeterProps) {
  const metrics = [
    { label: "Clarity & Readability", value: score.clarity, color: "blue" as const },
    { label: "Conciseness & Brevity", value: score.conciseness, color: "purple" as const },
    { label: "Grammar & Syntax", value: score.grammarScore, color: "emerald" as const },
    { label: "Document Structure", value: score.structure, color: "gradient" as const },
    { label: "Tone & Formality", value: score.toneAlignment, color: "blue" as const },
  ];

  return (
    <GlassCard className="p-6 md:p-8 space-y-8">
      <div className="flex flex-col lg:flex-row items-center gap-8 justify-between">
        {/* Main Overall Circle Score */}
        <div className="flex flex-col items-center text-center">
          <CircularScore
            score={score.overallScore}
            size={160}
            strokeWidth={12}
            label="Overall Score"
            sublabel="Document Quality"
          />
          <span className="text-xs font-medium text-muted-foreground mt-3">
            {score.overallScore >= 90
              ? "Exceptional Executive Standard"
              : score.overallScore >= 75
              ? "Good Quality with Minor Polish Needed"
              : "Substantial Revision Recommended"}
          </span>
        </div>

        {/* Subscore Bars */}
        <div className="w-full max-w-lg space-y-3.5 flex-1">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
            Quality Attribute Breakdown
          </h4>
          {metrics.map((m, idx) => (
            <div key={idx} className="space-y-1">
              <div className="flex justify-between text-xs font-medium">
                <span className="text-foreground">{m.label}</span>
                <span className="font-mono text-muted-foreground">{m.value}/100</span>
              </div>
              <ProgressBar value={m.value} size="sm" color={m.color} />
            </div>
          ))}
        </div>
      </div>

      {/* Editorial Insights */}
      {score.insights && score.insights.length > 0 && (
        <div className="pt-4 border-t border-black/5 dark:border-white/10 space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-foreground uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span>AI Editorial Assessment</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {score.insights.map((insight, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 text-xs text-foreground/90 flex items-start gap-2.5"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span className="leading-relaxed">{insight}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </GlassCard>
  );
}
