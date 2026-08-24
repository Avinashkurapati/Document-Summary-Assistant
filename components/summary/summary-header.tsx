"use client";

import React, { useState } from "react";
import {
  Download,
  Copy,
  Check,
  Volume2,
  VolumeX,
  FileText,
  Clock,
  Zap,
} from "lucide-react";
import { GlassBadge } from "@/components/ui/glass-badge";
import { GlassButton } from "@/components/ui/glass-button";
import { useToast } from "@/components/ui/toast";
import {
  exportSummaryToPDF,
  exportSummaryToText,
  exportSummaryToMarkdown,
} from "@/lib/pdf-export";
import { ExtractedDocument, SummaryResult, ImprovementSuggestions } from "@/types/document";
import { useSpeech } from "@/hooks/use-speech";

interface SummaryHeaderProps {
  document: ExtractedDocument;
  summary: SummaryResult;
  improvements?: ImprovementSuggestions | null;
  activeSummaryText: string;
}

export function SummaryHeader({
  document,
  summary,
  improvements,
  activeSummaryText,
}: SummaryHeaderProps) {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);
  const { speak, stop, isPlaying, supported } = useSpeech();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeSummaryText);
      setCopied(true);
      toast({
        title: "Copied to clipboard",
        description: "Summary text has been copied to your clipboard.",
        type: "success",
      });
      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast({
        title: "Copy failed",
        description: "Could not access clipboard.",
        type: "error",
      });
    }
  };

  const handleToggleSpeech = () => {
    if (isPlaying) {
      stop();
    } else {
      speak(activeSummaryText);
      toast({
        title: "Reading Summary Aloud",
        description: "Playing audio synthesis through your speakers.",
        type: "info",
      });
    }
  };

  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-black/5 dark:border-white/10">
      {/* Title & Metadata */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <GlassBadge variant="primary" size="sm">
            {document.fileType.toUpperCase()}
          </GlassBadge>
          <span className="text-xs text-muted-foreground">
            {new Date(summary.generatedAt).toLocaleDateString(undefined, {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </span>
        </div>
        <h1 className="text-xl md:text-2xl font-bold tracking-tight text-foreground">
          {document.fileName}
        </h1>
        <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground mt-2">
          <span className="flex items-center gap-1">
            <FileText className="w-3.5 h-3.5 text-blue-500" />
            {summary.wordCount} words
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-purple-500" />
            ~{summary.readingTimeMinutes} min read
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <Zap className="w-3.5 h-3.5 text-emerald-500" />
            {summary.confidenceScore}% AI confidence
          </span>
        </div>
      </div>

      {/* Action Controls */}
      <div className="flex flex-wrap items-center gap-2">
        {/* Read Aloud Audio with animated equalizer wave */}
        {supported && (
          <GlassButton
            variant={isPlaying ? "primary" : "subtle"}
            size="sm"
            onClick={handleToggleSpeech}
            leftIcon={
              isPlaying ? (
                <div className="flex items-center gap-0.5 mr-1">
                  <span className="w-1 h-3 bg-white rounded-full animate-bounce" />
                  <span className="w-1 h-4 bg-white rounded-full animate-bounce [animation-delay:0.15s]" />
                  <span className="w-1 h-2.5 bg-white rounded-full animate-bounce [animation-delay:0.3s]" />
                </div>
              ) : (
                <Volume2 className="w-3.5 h-3.5" />
              )
            }
          >
            {isPlaying ? "Stop Reading" : "Read Aloud"}
          </GlassButton>
        )}

        {/* Copy */}
        <GlassButton
          variant="subtle"
          size="sm"
          onClick={handleCopy}
          leftIcon={
            copied ? (
              <Check className="w-3.5 h-3.5 text-emerald-500" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )
          }
        >
          {copied ? "Copied" : "Copy"}
        </GlassButton>

        {/* Export PDF */}
        <GlassButton
          variant="secondary"
          size="sm"
          onClick={() => {
            exportSummaryToPDF(document, summary, improvements);
            toast({
              title: "Exporting PDF",
              description: "Your executive summary report is downloading.",
              type: "success",
            });
          }}
          leftIcon={<Download className="w-3.5 h-3.5" />}
        >
          Export PDF
        </GlassButton>

        {/* Export Markdown / TXT */}
        <GlassButton
          variant="subtle"
          size="sm"
          onClick={() => {
            exportSummaryToMarkdown(document, summary);
            toast({
              title: "Exported Markdown",
              description: "Markdown report downloaded successfully.",
              type: "success",
            });
          }}
        >
          MD
        </GlassButton>
        <GlassButton
          variant="subtle"
          size="sm"
          onClick={() => {
            exportSummaryToText(document, summary);
            toast({
              title: "Exported TXT",
              description: "Plain text report downloaded successfully.",
              type: "success",
            });
          }}
        >
          TXT
        </GlassButton>
      </div>
    </div>
  );
}
