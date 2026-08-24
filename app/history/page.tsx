"use client";

import React, { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  Filter,
  FileText,
  Trash2,
  Star,
  Download,
  ExternalLink,
  Upload,
  Calendar,
} from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { GlassButton } from "@/components/ui/glass-button";
import { GlassBadge } from "@/components/ui/glass-badge";
import { useHistoryStore } from "@/store/use-history-store";
import { useDocumentStore } from "@/store/use-document-store";
import { useToast } from "@/components/ui/toast";
import { formatBytes } from "@/lib/utils";
import { exportSummaryToPDF } from "@/lib/pdf-export";

export default function HistoryPage() {
  const router = useRouter();
  const { toast } = useToast();
  const {
    items,
    searchQuery,
    filterType,
    sortBy,
    setSearchQuery,
    setFilterType,
    setSortBy,
    removeItem,
    clearHistory,
    toggleFavorite,
  } = useHistoryStore();

  const { setCurrentDocument, setSummary, setImprovements } = useDocumentStore();

  const filteredItems = useMemo(() => {
    return items
      .filter((item) => {
        const matchesSearch =
          item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.fileName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.summaryPreview.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesType =
          filterType === "all" ||
          (filterType === "pdf" && item.fileType === "pdf") ||
          (filterType === "image" && ["png", "jpg", "jpeg", "webp"].includes(item.fileType)) ||
          (filterType === "favorites" && item.favorite);

        return matchesSearch && matchesType;
      })
      .sort((a, b) => {
        if (sortBy === "date-desc") {
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        }
        if (sortBy === "date-asc") {
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        }
        if (sortBy === "score-desc") {
          return (b.overallScore || 0) - (a.overallScore || 0);
        }
        if (sortBy === "words-desc") {
          return (b.summary?.wordCount || 0) - (a.summary?.wordCount || 0);
        }
        return 0;
      });
  }, [items, searchQuery, filterType, sortBy]);

  const handleOpenItem = (item: typeof items[0]) => {
    setCurrentDocument(item.document);
    setSummary(item.summary);
    setImprovements(item.improvements);
    router.push("/summary");
  };

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <GlassBadge variant="cyan" size="sm">Document Vault</GlassBadge>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
            Summary Vault & Search
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Search, filter, export, and review previously processed documents.
          </p>
        </div>

        {items.length > 0 && (
          <GlassButton
            variant="danger"
            size="sm"
            onClick={() => {
              if (confirm("Are you sure you want to clear all document history?")) {
                clearHistory();
                toast({
                  title: "History Cleared",
                  type: "info",
                });
              }
            }}
            leftIcon={<Trash2 className="w-3.5 h-3.5" />}
          >
            Clear Vault
          </GlassButton>
        )}
      </div>

      {/* Filter and Search Bar */}
      <GlassCard className="p-4 space-y-3">
        <div className="flex flex-col md:flex-row items-center gap-3">
          {/* Search Input */}
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by document title, keywords, or summary content..."
              className="w-full pl-10 pr-4 py-2 text-xs rounded-2xl bg-black/5 dark:bg-white/10 border border-black/5 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-primary/40 text-foreground placeholder:text-muted-foreground"
            />
          </div>

          {/* Type Filter Pills */}
          <div className="flex items-center gap-1 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
            {[
              { id: "all", label: "All Docs" },
              { id: "pdf", label: "PDFs" },
              { id: "image", label: "Scans / Images" },
              { id: "favorites", label: "★ Starred" },
            ].map(({ id, label }) => (
              <button
                key={id}
                onClick={() => setFilterType(id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-xl whitespace-nowrap transition-colors ${
                  filterType === id
                    ? "bg-primary text-white font-semibold shadow-sm"
                    : "bg-black/5 dark:bg-white/5 text-muted-foreground hover:text-foreground"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Sort Dropdown */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            aria-label="Sort documents by"
            className="px-3 py-2 text-xs rounded-xl bg-black/5 dark:bg-white/10 border border-black/5 dark:border-white/10 text-foreground focus:outline-none w-full md:w-auto"
          >
            <option value="date-desc">Newest First</option>
            <option value="date-asc">Oldest First</option>
            <option value="score-desc">Highest Quality Score</option>
            <option value="words-desc">Longest Word Count</option>
          </select>
        </div>
      </GlassCard>

      {/* Documents Grid */}
      {filteredItems.length === 0 ? (
        <GlassCard className="p-12 text-center space-y-4">
          <FileText className="w-12 h-12 text-muted-foreground mx-auto" />
          <h3 className="text-base font-bold text-foreground">
            No Documents Found
          </h3>
          <p className="text-xs text-muted-foreground max-w-sm mx-auto">
            {items.length === 0
              ? "Your vault is empty. Upload your first document to automatically save summaries."
              : "No documents match your active search query or filter."}
          </p>
          {items.length === 0 && (
            <GlassButton
              variant="primary"
              size="sm"
              onClick={() => router.push("/upload")}
              leftIcon={<Upload className="w-3.5 h-3.5" />}
            >
              Upload Document
            </GlassButton>
          )}
        </GlassCard>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredItems.map((item) => (
            <GlassCard
              key={item.id}
              variant="interactive"
              className="p-5 flex flex-col justify-between space-y-4 group cursor-pointer"
              onClick={() => handleOpenItem(item)}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <GlassBadge variant="primary" size="sm">
                    {item.fileType.toUpperCase()}
                  </GlassBadge>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(item.id);
                      }}
                      className="p-1 rounded-lg hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
                      title="Star favorite"
                    >
                      <Star
                        className={`w-4 h-4 ${
                          item.favorite
                            ? "text-amber-400 fill-amber-400"
                            : "text-muted-foreground"
                        }`}
                      />
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        removeItem(item.id);
                      }}
                      className="p-1 rounded-lg hover:bg-rose-500/10 text-muted-foreground hover:text-rose-500 transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                    {item.title}
                  </h4>
                  <div className="flex items-center gap-2 text-[11px] text-muted-foreground mt-1">
                    <Calendar className="w-3 h-3" />
                    <span>{new Date(item.createdAt).toLocaleDateString()}</span>
                    <span>•</span>
                    <span>{formatBytes(item.fileSize)}</span>
                  </div>
                </div>

                <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">
                  {item.summaryPreview}
                </p>
              </div>

              <div className="pt-3 border-t border-black/5 dark:border-white/10 flex items-center justify-between">
                <GlassBadge variant="cyan" size="sm">
                  Score: {item.overallScore}/100
                </GlassBadge>

                <div className="flex items-center gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      exportSummaryToPDF(item.document, item.summary, item.improvements);
                    }}
                    className="p-1.5 rounded-lg hover:bg-black/10 dark:hover:bg-white/10 text-muted-foreground hover:text-foreground transition-colors"
                    title="Export PDF"
                  >
                    <Download className="w-3.5 h-3.5" />
                  </button>
                  <div className="flex items-center gap-1 text-xs font-semibold text-primary">
                    <span>Open</span>
                    <ExternalLink className="w-3 h-3" />
                  </div>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      )}
    </div>
  );
}
