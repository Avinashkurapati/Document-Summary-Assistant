"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, CheckCircle2, Copy, Check, Globe, Loader2 } from "lucide-react";
import { DropzoneArea } from "@/components/upload/dropzone-area";
import { OCRProgress } from "@/components/upload/ocr-progress";
import { GlassCard } from "@/components/ui/glass-card";
import { GlassButton } from "@/components/ui/glass-button";
import { GlassBadge } from "@/components/ui/glass-badge";
import { useToast } from "@/components/ui/toast";
import { useDocumentStore } from "@/store/use-document-store";
import { useHistoryStore } from "@/store/use-history-store";
import { extractTextFromFile } from "@/lib/ocr";
import { ExtractedDocument } from "@/types/document";

export default function UploadPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [extractedDoc, setExtractedDoc] = useState<ExtractedDocument | null>(null);
  const [copied, setCopied] = useState(false);

  const {
    isExtracting,
    extractionProgress,
    extractionStatusText,
    isSummarizing,
    isAnalyzingImprovements,
    setIsExtracting,
    setExtractionProgress,
    setCurrentDocument,
    setSummary,
    setImprovements,
    setIsSummarizing,
    setIsAnalyzingImprovements,
  } = useDocumentStore();

  const { addItem } = useHistoryStore();

  const handleFileSelect = async (file: File) => {
    setSelectedFile(file);
    setIsExtracting(true);
    setExtractionProgress(0.1, "Analyzing document format...");

    try {
      const result = await extractTextFromFile(file, (status, prog) => {
        setExtractionProgress(prog, status);
      });

      const docItem: ExtractedDocument = {
        id: `doc-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        fileName: file.name,
        fileSize: file.size,
        fileType: file.type.includes("pdf")
          ? "pdf"
          : file.type.startsWith("image/")
          ? (file.type.split("/")[1] as any)
          : "txt",
        totalPages: result.totalPages || 1,
        extractedText: result.text,
        detectedLanguage: "English",
        extractionConfidence: result.confidence || 95,
        uploadedAt: new Date().toISOString(),
      };

      setExtractedDoc(docItem);
      setCurrentDocument(docItem);

      toast({
        title: "English Text Extraction Complete",
        description: `Successfully extracted ${result.text.length} characters in English from ${file.name}.`,
        type: "success",
      });
    } catch (err: any) {
      toast({
        title: "Extraction Error",
        description: err?.message || "Failed to parse document text.",
        type: "error",
      });
    } finally {
      setIsExtracting(false);
    }
  };

  const handleCopyText = async () => {
    if (!extractedDoc) return;
    try {
      await navigator.clipboard.writeText(extractedDoc.extractedText);
      setCopied(true);
      toast({
        title: "Copied Extracted Text",
        type: "success",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast({
        title: "Copy Failed",
        type: "error",
      });
    }
  };

  const handleGenerateAI = async (docToAnalyze?: ExtractedDocument) => {
    const doc = docToAnalyze || extractedDoc;
    if (!doc) return;

    setIsSummarizing(true);
    setIsAnalyzingImprovements(true);

    try {
      const summaryPromise = fetch("/api/summary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: doc.extractedText }),
      }).then((r) => r.json());

      const improvPromise = fetch("/api/improvements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: doc.extractedText }),
      }).then((r) => r.json());

      // Navigate as soon as summary is ready for ultra-fast response
      const summaryData = await summaryPromise;
      if (summaryData.success) {
        setSummary(summaryData.summary);
      }
      setIsSummarizing(false);
      router.push("/summary");

      // Complete improvements in the background without blocking the UI
      improvPromise.then((improvData) => {
        if (improvData.success) {
          setImprovements(improvData.improvements);
          if (summaryData.success) {
            addItem(doc, summaryData.summary, improvData.improvements);
          }
        }
      }).catch((e) => {
        console.warn("Background improvements failed:", e);
      }).finally(() => {
        setIsAnalyzingImprovements(false);
      });
    } catch (err: any) {
      console.error("AI Generation failed:", err);
      setIsSummarizing(false);
      setIsAnalyzingImprovements(false);
      router.push("/summary");
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-6 space-y-8">

      {/* Header */}
      <div className="text-center space-y-2">
        <GlassBadge variant="primary">OCR & Text Extractor</GlassBadge>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
          Import Document or Image
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground max-w-lg mx-auto">
          Drag and drop PDF files, scanned contracts, or images. AuraDoc extracts clean English text layers with PDF.js and Tesseract.js.
        </p>
      </div>

      {/* Dropzone Container */}
      <DropzoneArea
        onFileSelect={handleFileSelect}
        selectedFile={selectedFile}
        onClearFile={() => {
          setSelectedFile(null);
          setExtractedDoc(null);
        }}
        disabled={isExtracting}
      />

      {/* Progress State */}
      {isExtracting && (
        <OCRProgress
          progress={extractionProgress}
          statusText={extractionStatusText}
        />
      )}

      {/* Extracted Text Preview & Action - Razor Sharp with 0 Blur */}
      {extractedDoc && !isExtracting && (
        <GlassCard
          enable3DTilt={false}
          className="p-6 md:p-8 space-y-6 animate-in fade-in duration-200"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-black/5 dark:border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold text-foreground">
                    English Text Extracted Successfully
                  </h3>
                  <GlassBadge variant="cyan" size="sm">
                    <Globe className="w-3 h-3 mr-1" /> English
                  </GlassBadge>
                </div>
                <div className="flex items-center gap-3 text-xs text-muted-foreground mt-0.5">
                  <span>Confidence: {extractedDoc.extractionConfidence}%</span>
                  <span>•</span>
                  <span>{extractedDoc.extractedText.length} characters</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <GlassButton
                variant="subtle"
                size="sm"
                onClick={handleCopyText}
                leftIcon={copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              >
                {copied ? "Copied" : "Copy Text"}
              </GlassButton>

              <GlassButton
                variant="primary"
                size="md"
                onClick={() => handleGenerateAI()}
                disabled={isSummarizing || isAnalyzingImprovements}
                leftIcon={
                  (isSummarizing || isAnalyzingImprovements) ? (
                    <Loader2 className="w-4 h-4 animate-spin text-white" />
                  ) : undefined
                }
                rightIcon={
                  !(isSummarizing || isAnalyzingImprovements) ? (
                    <ArrowRight className="w-4 h-4" />
                  ) : undefined
                }
              >
                {(isSummarizing || isAnalyzingImprovements)
                  ? "Synthesizing Document..."
                  : "Synthesize Document"}
              </GlassButton>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <span>Extracted Text (English)</span>
              <span className="font-mono text-[11px] lowercase">Cleaned & Formatted</span>
            </div>
            {/* Crisp, Sharp, High-Contrast Typography with Zero Mouse Hover Blur */}
            <div className="max-h-60 overflow-y-auto p-4 rounded-2xl bg-white dark:bg-slate-950 border border-black/10 dark:border-white/10 font-mono text-xs text-slate-900 dark:text-slate-100 leading-relaxed whitespace-pre-wrap select-text">
              {extractedDoc.extractedText}
            </div>
          </div>
        </GlassCard>
      )}
    </div>
  );
}
