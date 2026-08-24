"use client";

import React from "react";
import { MessageSquare, Sparkles, ArrowRight } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { GlassBadge } from "@/components/ui/glass-badge";
import { ToneSuggestion } from "@/types/document";

interface ToneAnalysisProps {
  suggestions: ToneSuggestion[];
  formattingSuggestions?: any[];
}

export function ToneAnalysis({
  suggestions,
  formattingSuggestions,
}: ToneAnalysisProps) {
  const getFormattingText = (fmt: any): string => {
    if (typeof fmt === "string") return fmt;
    if (typeof fmt === "object" && fmt !== null) {
      if (fmt.element && fmt.recommendation) {
        return `${fmt.element}: ${fmt.recommendation}`;
      }
      return (
        fmt.recommendation ||
        fmt.observation ||
        fmt.suggestion ||
        fmt.text ||
        Object.values(fmt).map(String).join(" — ")
      );
    }
    return String(fmt || "");
  };

  return (
    <div className="space-y-6">
      {/* Tone Suggestions */}
      {suggestions && suggestions.length > 0 && (
        <GlassCard className="p-6 md:p-8 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-black/5 dark:border-white/10">
            <MessageSquare className="w-4 h-4 text-purple-500" />
            <h3 className="text-sm font-semibold tracking-tight text-foreground">
              Professional Tone Alignment
            </h3>
          </div>

          <div className="space-y-4">
            {suggestions.map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 space-y-3"
              >
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-muted-foreground">Current:</span>
                  <GlassBadge variant="default" size="sm">
                    {item.currentTone}
                  </GlassBadge>
                  <ArrowRight className="w-3.5 h-3.5 text-muted-foreground" />
                  <span className="text-muted-foreground">Target:</span>
                  <GlassBadge variant="purple" size="sm">
                    {item.targetTone?.toUpperCase() || "PROFESSIONAL"}
                  </GlassBadge>
                </div>

                <p className="text-xs text-foreground/90 leading-relaxed font-medium">
                  {item.suggestion}
                </p>

                {item.exampleDiff && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs pt-1">
                    <div className="p-2.5 rounded-xl bg-black/5 dark:bg-white/5 text-muted-foreground">
                      <span className="text-[10px] uppercase font-semibold text-muted-foreground block mb-1">
                        Current Style
                      </span>
                      &quot;{item.exampleDiff.before}&quot;
                    </div>
                    <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-700 dark:text-purple-300">
                      <span className="text-[10px] uppercase font-semibold text-purple-500 block mb-1">
                        Refined Style
                      </span>
                      &quot;{item.exampleDiff.after}&quot;
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </GlassCard>
      )}

      {/* Formatting Critiques */}
      {formattingSuggestions && formattingSuggestions.length > 0 && (
        <GlassCard className="p-6 md:p-8 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-black/5 dark:border-white/10">
            <Sparkles className="w-4 h-4 text-cyan-500" />
            <h3 className="text-sm font-semibold tracking-tight text-foreground">
              Document Layout & Formatting Suggestions
            </h3>
          </div>

          <ul className="space-y-2.5">
            {formattingSuggestions.map((fmt, idx) => {
              const textContent = getFormattingText(fmt);
              if (!textContent) return null;
              return (
                <li
                  key={idx}
                  className="p-3 rounded-2xl bg-black/5 dark:bg-white/5 text-xs text-foreground/90 flex items-center gap-3"
                >
                  <span className="w-2 h-2 rounded-full bg-cyan-500 shrink-0" />
                  <span>{textContent}</span>
                </li>
              );
            })}
          </ul>
        </GlassCard>
      )}
    </div>
  );
}
