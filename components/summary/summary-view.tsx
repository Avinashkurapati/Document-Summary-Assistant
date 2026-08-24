"use client";

import React from "react";
import { GlassCard } from "@/components/ui/glass-card";
import { SummaryLength } from "@/types/document";

interface SummaryViewProps {
  summaryText: string;
  selectedLength: SummaryLength;
}

export function SummaryView({
  summaryText,
  selectedLength,
}: SummaryViewProps) {
  // Enhanced parser that ensures body text is ALWAYS normal font weight (never bold)
  const formatContent = (content: string) => {
    if (!content) return null;

    const paragraphs = content.split(/\n\n+/);

    return paragraphs.map((para, pIdx) => {
      let trimmed = para.trim();

      // Check if paragraph starts with a Markdown heading or known section title
      let headingTitle: string | null = null;
      let bodyText = trimmed;

      if (trimmed.startsWith("### ")) {
        const parts = trimmed.replace(/^###\s+/, "").split(/\n|(?<=:)\s+/);
        headingTitle = parts[0];
        bodyText = parts.slice(1).join(" ");
      } else if (trimmed.startsWith("## ")) {
        const parts = trimmed.replace(/^##\s+/, "").split(/\n|(?<=:)\s+/);
        headingTitle = parts[0];
        bodyText = parts.slice(1).join(" ");
      } else if (/^(Executive Overview|Comprehensive Analysis & Findings|Key Findings|Overview|Background|Key Metrics|Conclusion|Summary):?\s*/i.test(trimmed)) {
        const match = trimmed.match(/^(Executive Overview|Comprehensive Analysis & Findings|Key Findings|Overview|Background|Key Metrics|Conclusion|Summary):?\s*/i);
        if (match) {
          headingTitle = match[1];
          bodyText = trimmed.slice(match[0].length);
        }
      }

      // Clean bold markdown markers (**) from body text so everything is normal font
      const cleanedBody = bodyText.replace(/\*\*(.*?)\*\*/g, "$1").replace(/\*(.*?)\*/g, "$1").trim();

      // Bullet List
      if (cleanedBody.startsWith("- ") || cleanedBody.startsWith("• ") || cleanedBody.startsWith("* ")) {
        const items = cleanedBody.split(/\n/).map((line) => line.replace(/^[-•*]\s*/, ""));
        return (
          <div key={pIdx} className="space-y-2">
            {headingTitle && (
              <h4 className="text-sm font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400 mt-4 mb-1">
                {headingTitle}
              </h4>
            )}
            <ul className="space-y-2 pl-2">
              {items.map((item, iIdx) => (
                <li key={iIdx} className="flex items-start gap-2.5 text-sm md:text-base text-slate-800 dark:text-slate-200 leading-relaxed font-normal">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0" />
                  <span className="font-normal">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        );
      }

      // Regular Paragraph with optional subtle section subtitle
      return (
        <div key={pIdx} className="space-y-1.5">
          {headingTitle && (
            <h4 className="text-sm font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400 mt-4">
              {headingTitle}
            </h4>
          )}
          {cleanedBody && (
            <p className="text-sm md:text-base text-slate-800 dark:text-slate-200 font-normal leading-relaxed tracking-normal">
              {cleanedBody}
            </p>
          )}
        </div>
      );
    });
  };

  return (
    <GlassCard enable3DTilt={false} className="p-6 md:p-8 space-y-4 shadow-xl">
      <div className="flex items-center justify-between pb-3 border-b border-black/10 dark:border-white/10">
        <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
          {selectedLength === "short"
            ? "Short Summary"
            : selectedLength === "medium"
            ? "Comprehensive Medium Summary"
            : "Detailed Extended Breakdown"}
        </span>
        <span className="text-xs text-muted-foreground font-mono">
          English Executive Synthesis
        </span>
      </div>

      <div className="space-y-4 leading-relaxed select-text font-sans">
        {formatContent(summaryText)}
      </div>
    </GlassCard>
  );
}
