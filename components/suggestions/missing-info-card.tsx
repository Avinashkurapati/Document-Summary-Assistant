"use client";

import React from "react";
import { HelpCircle, AlertTriangle, PlusCircle } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { GlassBadge } from "@/components/ui/glass-badge";
import { MissingInfoItem } from "@/types/document";

interface MissingInfoCardProps {
  items: MissingInfoItem[];
}

export function MissingInfoCard({ items }: MissingInfoCardProps) {
  if (!items || items.length === 0) return null;

  const getImportanceBadge = (importance: MissingInfoItem["importance"]) => {
    switch (importance) {
      case "critical":
        return <GlassBadge variant="danger" size="sm">Critical Gap</GlassBadge>;
      case "recommended":
        return <GlassBadge variant="warning" size="sm">Recommended</GlassBadge>;
      case "optional":
        return <GlassBadge variant="cyan" size="sm">Optional</GlassBadge>;
    }
  };

  return (
    <GlassCard className="p-6 md:p-8 space-y-4">
      <div className="flex items-center gap-2 pb-3 border-b border-black/5 dark:border-white/10">
        <AlertTriangle className="w-4 h-4 text-amber-500" />
        <h3 className="text-sm font-semibold tracking-tight text-foreground">
          Missing Information & Context Gaps ({items.length})
        </h3>
      </div>

      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 space-y-2.5"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-foreground">
                {item.topic}
              </span>
              {getImportanceBadge(item.importance)}
            </div>

            <p className="text-xs text-muted-foreground leading-relaxed">
              {item.description}
            </p>

            {item.suggestedAddition && (
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-700 dark:text-amber-300 flex items-start gap-2">
                <PlusCircle className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                <div>
                  <span className="font-semibold block text-[10px] uppercase text-amber-500 mb-0.5">
                    Suggested Addition
                  </span>
                  <span>{item.suggestedAddition}</span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
