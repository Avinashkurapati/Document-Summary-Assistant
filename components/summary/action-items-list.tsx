"use client";

import React from "react";
import { CheckSquare, Square, User, CheckCircle2 } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { GlassBadge } from "@/components/ui/glass-badge";
import { ActionItem } from "@/types/document";

interface ActionItemsListProps {
  actionItems: ActionItem[];
  onToggleItem: (id: string) => void;
}

export function ActionItemsList({
  actionItems,
  onToggleItem,
}: ActionItemsListProps) {
  if (!actionItems || actionItems.length === 0) return null;

  const completedCount = actionItems.filter((i) => i.completed).length;

  const getPriorityBadge = (priority: "high" | "medium" | "low") => {
    switch (priority) {
      case "high":
        return <GlassBadge variant="danger" size="sm">High Priority</GlassBadge>;
      case "medium":
        return <GlassBadge variant="warning" size="sm">Medium</GlassBadge>;
      case "low":
        return <GlassBadge variant="cyan" size="sm">Low</GlassBadge>;
    }
  };

  return (
    <GlassCard className="p-6">
      <div className="flex items-center justify-between pb-3 border-b border-black/5 dark:border-white/10 mb-4">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          <h3 className="text-sm font-semibold tracking-tight text-foreground">
            Extracted Action Items
          </h3>
        </div>
        <span className="text-xs text-muted-foreground font-mono">
          {completedCount} of {actionItems.length} completed
        </span>
      </div>

      <div className="space-y-2.5">
        {actionItems.map((item) => (
          <div
            key={item.id}
            onClick={() => onToggleItem(item.id)}
            className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 select-none ${
              item.completed
                ? "bg-emerald-500/5 border-emerald-500/20 opacity-60 line-through"
                : "bg-black/5 dark:bg-white/5 border-black/5 dark:border-white/5 hover:border-primary/40 hover:bg-black/10 dark:hover:bg-white/10"
            }`}
          >
            <button className="mt-0.5 text-primary shrink-0 focus:outline-none">
              {item.completed ? (
                <CheckSquare className="w-4 h-4 text-emerald-500" />
              ) : (
                <Square className="w-4 h-4 text-muted-foreground" />
              )}
            </button>

            <div className="flex-1">
              <p
                className={`text-xs md:text-sm leading-relaxed ${
                  item.completed ? "text-muted-foreground" : "text-foreground"
                }`}
              >
                {item.task}
              </p>
              <div className="flex items-center gap-2 mt-2">
                {getPriorityBadge(item.priority)}
                {item.assignee && (
                  <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                    <User className="w-3 h-3" />
                    {item.assignee}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
