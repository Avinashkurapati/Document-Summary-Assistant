"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, FileText, Upload, CheckCircle2 } from "lucide-react";
import { QualityMeter } from "@/components/suggestions/quality-meter";
import { GrammarInsights } from "@/components/suggestions/grammar-insights";
import { ReadabilityCard } from "@/components/suggestions/readability-card";
import { ToneAnalysis } from "@/components/suggestions/tone-analysis";
import { MissingInfoCard } from "@/components/suggestions/missing-info-card";
import { GlassCard } from "@/components/ui/glass-card";
import { GlassButton } from "@/components/ui/glass-button";
import { GlassBadge } from "@/components/ui/glass-badge";
import { SummarySkeleton } from "@/components/ui/skeleton-loader";
import { ProcessingModal } from "@/components/ui/processing-modal";
import { useDocumentStore } from "@/store/use-document-store";

export default function SuggestionsPage() {
  const {
    currentDocument,
    improvements,
    isAnalyzingImprovements,
  } = useDocumentStore();

  if (!improvements && isAnalyzingImprovements) {
    return (
      <div className="max-w-5xl mx-auto px-4 md:px-6 space-y-6">
        <ProcessingModal
          isOpen={true}
          title="Auditing Editorial Quality & Tone"
          subtitle="Auditing genuine issues strictly based on the uploaded document..."
        />
        <SummarySkeleton />
      </div>
    );
  }

  if (!improvements) {
    return (
      <div className="max-w-md mx-auto px-4 text-center py-20 space-y-4">
        <GlassCard className="p-8 space-y-4">
          <Sparkles className="w-12 h-12 text-primary mx-auto" />
          <h2 className="text-lg font-bold text-foreground">
            No Document Analyzed
          </h2>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Upload a document in the Upload workspace to view genuine quality scores, grammar refinements, and critique based strictly on your document.
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <Link href="/upload">
              <GlassButton variant="primary" size="md" leftIcon={<Upload className="w-4 h-4" />}>
                Upload Document
              </GlassButton>
            </Link>
            <Link href="/summary">
              <GlassButton variant="secondary" size="md" leftIcon={<FileText className="w-4 h-4" />}>
                Go to Summary
              </GlassButton>
            </Link>
          </div>
        </GlassCard>
      </div>
    );
  }

  const hasGrammarIssues =
    improvements.grammarIssues && improvements.grammarIssues.length > 0;
  const hasToneIssues =
    improvements.toneSuggestions && improvements.toneSuggestions.length > 0;
  const hasFormattingIssues =
    improvements.formattingSuggestions &&
    improvements.formattingSuggestions.length > 0;
  const hasMissingInfo =
    improvements.missingInformation &&
    improvements.missingInformation.length > 0;

  const totalIssuesCount =
    (improvements.grammarIssues?.length || 0) +
    (improvements.toneSuggestions?.length || 0) +
    (improvements.formattingSuggestions?.length || 0) +
    (improvements.missingInformation?.length || 0);

  return (
    <div className="max-w-5xl mx-auto px-4 md:px-6 space-y-8">
      <ProcessingModal
        isOpen={isAnalyzingImprovements}
        title="Auditing Editorial Quality & Tone"
        subtitle="Auditing genuine issues strictly based on the uploaded document..."
      />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-black/5 dark:border-white/10">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <GlassBadge variant="cyan" size="sm">Document-Grounded Audit</GlassBadge>
            {currentDocument && (
              <span className="text-xs text-muted-foreground truncate max-w-xs font-mono">
                {currentDocument.fileName}
              </span>
            )}
          </div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
            Document Critique & Quality Audit
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            {totalIssuesCount > 0
              ? `Identified exactly ${totalIssuesCount} genuine issue${totalIssuesCount === 1 ? "" : "s"} strictly from the uploaded text.`
              : "Zero critical defects found. The uploaded document demonstrates high editorial fidelity."}
          </p>
        </div>
      </div>

      {/* 1. Overall Quality Gauge & Breakdown */}
      <QualityMeter score={improvements.qualityScore} />

      {/* 2. Readability & Complexity Analysis (Always computed from source text) */}
      {improvements.readability && (
        <ReadabilityCard metrics={improvements.readability} />
      )}

      {/* 3. Grammar & Phrasing Refinements - Only displayed if genuine issues exist */}
      {hasGrammarIssues && (
        <GrammarInsights issues={improvements.grammarIssues} />
      )}

      {/* 4. Professional Tone Alignment - Only displayed if genuine suggestions exist */}
      {(hasToneIssues || hasFormattingIssues) && (
        <ToneAnalysis
          suggestions={improvements.toneSuggestions}
          formattingSuggestions={improvements.formattingSuggestions}
        />
      )}

      {/* 5. Missing Information & Context Gaps - Only displayed if genuine gaps exist */}
      {hasMissingInfo && (
        <MissingInfoCard items={improvements.missingInformation} />
      )}

      {/* Clean Report Card when document has 0 issues */}
      {totalIssuesCount === 0 && (
        <GlassCard className="p-8 text-center space-y-3 border-emerald-500/30 bg-emerald-500/5">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto shadow-sm">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-foreground">
            No Quality or Grammar Defects Detected
          </h3>
          <p className="text-xs text-muted-foreground max-w-md mx-auto leading-relaxed">
            The uploaded document contains clean grammar, strong structural flow, and coherent tone with zero filler errors.
          </p>
        </GlassCard>
      )}
    </div>
  );
}
