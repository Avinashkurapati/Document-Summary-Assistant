"use client";

import React from "react";
import { Tag } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { KeywordItem } from "@/types/document";

interface KeywordCloudProps {
  keywords: KeywordItem[];
}

export function KeywordCloud({ keywords }: KeywordCloudProps) {
  if (!keywords || keywords.length === 0) return null;

  return (
    <GlassCard className="p-6">
      <div className="flex items-center gap-2 mb-4 pb-2 border-b border-black/5 dark:border-white/10">
        <Tag className="w-4 h-4 text-purple-500" />
        <h3 className="text-sm font-semibold tracking-tight text-foreground">
          Keywords & Semantic Topics
        </h3>
      </div>

      <div className="flex flex-wrap gap-2">
        {keywords.map((kw, idx) => (
          <div
            key={idx}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-purple-500/10 border border-purple-500/20 hover:bg-purple-500/15 transition-colors"
          >
            <span className="text-xs font-medium text-foreground">
              {kw.text}
            </span>
            <span className="text-[10px] font-mono text-purple-600 dark:text-purple-400 bg-purple-500/10 px-1.5 py-0.5 rounded-md">
              {kw.relevance}%
            </span>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
