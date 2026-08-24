"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  FileText,
  Upload,
  ArrowRight,
  Eye,
} from "lucide-react";
import { SummaryHeader } from "@/components/summary/summary-header";
import { SummaryControls } from "@/components/summary/summary-controls";
import { SummaryView } from "@/components/summary/summary-view";
import { KeyPointsList } from "@/components/summary/key-points-list";
import { ActionItemsList } from "@/components/summary/action-items-list";
import { KeywordCloud } from "@/components/summary/keyword-cloud";
import { OriginalTextDrawer } from "@/components/summary/original-text-drawer";
import { SummarySkeleton } from "@/components/ui/skeleton-loader";
import { GlassCard } from "@/components/ui/glass-card";
import { GlassButton } from "@/components/ui/glass-button";
import { ProcessingModal } from "@/components/ui/processing-modal";
import { useDocumentStore } from "@/store/use-document-store";
import { useToast } from "@/components/ui/toast";

export default function SummaryPage() {
  const { toast } = useToast();
  const [showOriginalDrawer, setShowOriginalDrawer] = useState(false);

  const {
    currentDocument,
    summary,
    improvements,
    isSummarizing,
    selectedSummaryLength,
    setSelectedSummaryLength,
    setSummary,
    setIsSummarizing,
    toggleActionItem,
  } = useDocumentStore();

  // Fire celebratory confetti dynamically when summary finishes loading
  useEffect(() => {
    if (summary && !isSummarizing) {
      import("canvas-confetti")
        .then((mod) => {
          const confetti = mod.default;
          confetti({
            particleCount: 25,
            spread: 50,
            origin: { y: 0.8 },
            colors: ["#3b82f6", "#8b5cf6", "#06b6d4", "#10b981"],
          });
        })
        .catch(() => {});
    }
  }, [summary, isSummarizing]);

  const handleRegenerate = async (customPrompt?: string) => {
    if (!currentDocument) return;

    setIsSummarizing(true);
    try {
      const res = await fetch("/api/summary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: currentDocument.extractedText,
          preferredLength: selectedSummaryLength,
          customPrompt,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setSummary(data.summary);
        toast({
          title: "Summary Regenerated",
          description: "Updated AI summary with requested instructions.",
          type: "success",
        });
      }
    } catch {
      toast({
        title: "Regeneration error",
        type: "error",
      });
    } finally {
      setIsSummarizing(false);
    }
  };

  const getActiveSummaryText = () => {
    if (!summary) return "";
    switch (selectedSummaryLength) {
      case "short":
        return summary.shortSummary;
      case "long":
        return summary.longSummary;
      default:
        return summary.mediumSummary;
    }
  };

  if (isSummarizing && !summary) {
    return (
      <div className="max-w-5xl mx-auto px-4 md:px-6 space-y-6">
        <ProcessingModal isOpen={true} />
        <SummarySkeleton />
      </div>
    );
  }

  if (!currentDocument && !summary) {
    return (
      <div className="max-w-md mx-auto px-4 text-center py-20 space-y-4">
        <GlassCard className="p-8 space-y-4">
          <FileText className="w-12 h-12 text-primary mx-auto" />
          <h2 className="text-lg font-bold text-foreground">
            No Document Selected
          </h2>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Please upload a PDF document, scanned image, or text file to generate an executive summary.
          </p>
          <div className="pt-2">
            <Link href="/upload">
              <GlassButton variant="primary" size="md" leftIcon={<Upload className="w-4 h-4" />}>
                Upload Document
              </GlassButton>
            </Link>
          </div>
        </GlassCard>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 md:px-6 space-y-8">
      <ProcessingModal
        isOpen={isSummarizing}
        title="Regenerating Executive Summary"
        subtitle="Analyzing instructions and re-synthesizing key takeaways with Neural AI..."
      />

      {/* Header & Export Bar */}
      {currentDocument && summary && (
        <SummaryHeader
          document={currentDocument}
          summary={summary}
          improvements={improvements}
          activeSummaryText={getActiveSummaryText()}
        />
      )}

      {/* Length & Custom Controls */}
      <SummaryControls
        selectedLength={selectedSummaryLength}
        onLengthChange={setSelectedSummaryLength}
        onRegenerate={handleRegenerate}
        isRegenerating={isSummarizing}
      />

      {/* Main Content Grid */}
      {isSummarizing ? (
        <SummarySkeleton />
      ) : summary ? (
        <div className="space-y-8">
          {/* Main Executive Summary View */}
          <SummaryView
            summaryText={getActiveSummaryText()}
            selectedLength={selectedSummaryLength}
          />

          {/* Key Strategic Points & Main Ideas */}
          <KeyPointsList
            keyPoints={summary.keyPoints}
            mainIdeas={summary.mainIdeas}
          />

          {/* Action Items Checklist */}
          <ActionItemsList
            actionItems={summary.actionItems}
            onToggleItem={toggleActionItem}
          />

          {/* Semantic Keyword Cloud */}
          <KeywordCloud keywords={summary.keywords} />

          {/* Toggle Original Text Drawer */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-black/5 dark:border-white/10">
            <GlassButton
              variant="subtle"
              size="sm"
              onClick={() => setShowOriginalDrawer((prev) => !prev)}
              leftIcon={<Eye className="w-4 h-4" />}
            >
              {showOriginalDrawer
                ? "Hide Original Extracted Text"
                : "Inspect Original Extracted Text"}
            </GlassButton>

            <Link href="/suggestions">
              <GlassButton
                variant="secondary"
                size="sm"
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                View AI Editorial Suggestions & Score
              </GlassButton>
            </Link>
          </div>

          {/* Expandable Original Text Viewer */}
          {showOriginalDrawer && currentDocument && (
            <OriginalTextDrawer
              text={currentDocument.extractedText}
              fileName={currentDocument.fileName}
            />
          )}
        </div>
      ) : null}
    </div>
  );
}
