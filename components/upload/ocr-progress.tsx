"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, Cpu, Loader2 } from "lucide-react";
import { ProgressBar } from "@/components/ui/progress-bar";
import { GlassCard } from "@/components/ui/glass-card";

interface OCRProgressProps {
  progress: number; // 0 to 1
  statusText: string;
}

export function OCRProgress({ progress, statusText }: OCRProgressProps) {
  const percent = Math.round(progress * 100);

  const steps = [
    { label: "File Validation & Ingestion", target: 20 },
    { label: "OCR & Stream Layer Extraction", target: 60 },
    { label: "Formatting & Structure Parsing", target: 90 },
    { label: "Text Extraction Complete", target: 100 },
  ];

  return (
    <GlassCard className="p-6 md:p-8 space-y-6">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
          {percent >= 100 ? (
            <Check className="w-6 h-6 text-emerald-500" />
          ) : (
            <Loader2 className="w-6 h-6 animate-spin text-primary" />
          )}
        </div>
        <div>
          <h4 className="text-base font-semibold text-foreground">
            {percent >= 100 ? "Document Extracted Successfully" : "Extracting Document Text"}
          </h4>
          <p className="text-xs text-muted-foreground mt-0.5">
            {statusText || "Processing text layers and running OCR..."}
          </p>
        </div>
      </div>

      <ProgressBar value={percent} size="md" color="gradient" />

      {/* Steps List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 pt-2">
        {steps.map((step, idx) => {
          const isDone = percent >= step.target;
          const isCurrent = percent < step.target && (idx === 0 || percent >= steps[idx - 1].target);

          return (
            <div
              key={idx}
              className={`p-3 rounded-2xl border text-xs transition-colors flex items-center gap-2.5 ${
                isDone
                  ? "bg-emerald-500/10 border-emerald-500/20 text-foreground"
                  : isCurrent
                  ? "bg-primary/10 border-primary/30 text-foreground font-medium"
                  : "bg-black/5 dark:bg-white/5 border-transparent text-muted-foreground opacity-60"
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] shrink-0 ${
                  isDone
                    ? "bg-emerald-500 text-white"
                    : isCurrent
                    ? "bg-primary text-white animate-pulse"
                    : "bg-black/10 dark:bg-white/10"
                }`}
              >
                {isDone ? <Check className="w-3 h-3" /> : idx + 1}
              </div>
              <span className="truncate">{step.label}</span>
            </div>
          );
        })}
      </div>
    </GlassCard>
  );
}
