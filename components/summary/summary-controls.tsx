"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { RefreshCw, SlidersHorizontal, Sparkles } from "lucide-react";
import { GlassButton } from "@/components/ui/glass-button";
import { SummaryLength } from "@/types/document";

interface SummaryControlsProps {
  selectedLength: SummaryLength;
  onLengthChange: (length: SummaryLength) => void;
  onRegenerate: (customPrompt?: string) => void;
  isRegenerating?: boolean;
}

export function SummaryControls({
  selectedLength,
  onLengthChange,
  onRegenerate,
  isRegenerating = false,
}: SummaryControlsProps) {
  const [showCustomPrompt, setShowCustomPrompt] = useState(false);
  const [customPrompt, setCustomPrompt] = useState("");

  const lengths: { id: SummaryLength; label: string; desc: string }[] = [
    { id: "short", label: "Short", desc: "Quick 2-3 sentence overview" },
    { id: "medium", label: "Medium", desc: "Balanced comprehensive summary" },
    { id: "long", label: "Detailed", desc: "Extended in-depth analysis" },
  ];

  const handleRegenerateClick = () => {
    onRegenerate(customPrompt.trim() ? customPrompt : undefined);
    if (showCustomPrompt) setShowCustomPrompt(false);
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {/* High-Contrast Length Pill Switcher */}
        <div className="flex items-center p-1 rounded-2xl bg-black/5 dark:bg-white/10 backdrop-blur-xl border border-black/10 dark:border-white/10">
          {lengths.map(({ id, label }) => {
            const isActive = selectedLength === id;
            return (
              <button
                key={id}
                onClick={() => onLengthChange(id)}
                className={`relative px-5 py-2 text-xs font-semibold rounded-xl transition-all focus:outline-none flex items-center justify-center flex-1 sm:flex-initial ${
                  isActive
                    ? "bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-sm border border-black/5 dark:border-white/15"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white"
                }`}
              >
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        {/* Custom Prompt & Regenerate Buttons */}
        <div className="flex items-center gap-2">
          <GlassButton
            variant="subtle"
            size="sm"
            onClick={() => setShowCustomPrompt((prev) => !prev)}
            leftIcon={<SlidersHorizontal className="w-3.5 h-3.5" />}
          >
            Custom Prompt
          </GlassButton>

          <GlassButton
            variant="primary"
            size="sm"
            onClick={handleRegenerateClick}
            isLoading={isRegenerating}
            leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
          >
            Regenerate
          </GlassButton>
        </div>
      </div>

      {/* Expandable Custom Instruction Input */}
      {showCustomPrompt && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 space-y-2"
        >
          <div className="flex items-center gap-2 text-xs font-medium text-foreground">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span>Custom AI Refinement Instructions</span>
          </div>
          <input
            type="text"
            value={customPrompt}
            onChange={(e) => setCustomPrompt(e.target.value)}
            placeholder="e.g. Focus on financial metrics, or format with bulleted conclusions..."
            className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-white/70 dark:bg-slate-900/70 border border-black/10 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-primary/40 text-foreground"
            onKeyDown={(e) => {
              if (e.key === "Enter") handleRegenerateClick();
            }}
          />
        </motion.div>
      )}
    </div>
  );
}
