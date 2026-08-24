"use client";

import React, { useState } from "react";
import { Check, Copy, AlertCircle, ArrowRight } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { GlassBadge } from "@/components/ui/glass-badge";
import { GrammarIssue } from "@/types/document";
import { useToast } from "@/components/ui/toast";

interface GrammarInsightsProps {
  issues: GrammarIssue[];
}

export function GrammarInsights({ issues }: GrammarInsightsProps) {
  const { toast } = useToast();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (!issues || issues.length === 0) {
    return (
      <GlassCard className="p-6 text-center text-xs text-muted-foreground">
        No grammar or phrasing issues detected. The text appears highly refined.
      </GlassCard>
    );
  }

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      toast({
        title: "Copied Correction",
        type: "success",
      });
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      toast({
        title: "Copy failed",
        type: "error",
      });
    }
  };

  const getBadgeVariant = (type: GrammarIssue["type"]) => {
    switch (type) {
      case "grammar":
        return "danger";
      case "spelling":
        return "warning";
      case "clarity":
        return "primary";
      case "conciseness":
        return "purple";
      case "style":
        return "cyan";
      default:
        return "default";
    }
  };

  return (
    <GlassCard className="p-6 md:p-8 space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-black/5 dark:border-white/10">
        <div className="flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-blue-500" />
          <h3 className="text-sm font-semibold tracking-tight text-foreground">
            Grammar & Style Refinements ({issues.length})
          </h3>
        </div>
        <span className="text-xs text-muted-foreground">
          AI Suggested Corrections
        </span>
      </div>

      <div className="space-y-3">
        {issues.map((issue) => (
          <div
            key={issue.id}
            className="p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 space-y-3"
          >
            <div className="flex items-center justify-between">
              <GlassBadge variant={getBadgeVariant(issue.type)} size="sm">
                {issue.type.toUpperCase()}
              </GlassBadge>
              <button
                onClick={() => handleCopy(issue.id, issue.suggestedText)}
                className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors"
                title="Copy suggested replacement"
              >
                {copiedId === issue.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    <span className="text-emerald-500">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Fix</span>
                  </>
                )}
              </button>
            </div>

            {/* Before and After Diffs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-700 dark:text-rose-300">
                <span className="font-semibold block text-[10px] uppercase text-rose-500 mb-1">
                  Original Phrasing
                </span>
                <span className="line-through">{issue.originalText}</span>
              </div>
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-300">
                <span className="font-semibold block text-[10px] uppercase text-emerald-500 mb-1">
                  Suggested Improvement
                </span>
                <span>{issue.suggestedText}</span>
              </div>
            </div>

            {issue.explanation && (
              <p className="text-xs text-muted-foreground leading-relaxed">
                💡 <span className="font-medium text-foreground">Why:</span>{" "}
                {issue.explanation}
              </p>
            )}
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
