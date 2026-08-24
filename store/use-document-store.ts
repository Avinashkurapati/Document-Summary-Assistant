import { create } from "zustand";
import {
  ExtractedDocument,
  SummaryResult,
  ImprovementSuggestions,
  SummaryLength,
  ActionItem,
} from "@/types/document";

interface DocumentStoreState {
  currentDocument: ExtractedDocument | null;
  summary: SummaryResult | null;
  improvements: ImprovementSuggestions | null;
  isExtracting: boolean;
  extractionProgress: number;
  extractionStatusText: string;
  isSummarizing: boolean;
  isAnalyzingImprovements: boolean;
  selectedSummaryLength: SummaryLength;
  error: string | null;
  isPlayingAudio: boolean;

  // Actions
  setCurrentDocument: (doc: ExtractedDocument | null) => void;
  setSummary: (summary: SummaryResult | null) => void;
  setImprovements: (improvements: ImprovementSuggestions | null) => void;
  setIsExtracting: (isExtracting: boolean) => void;
  setExtractionProgress: (progress: number, statusText?: string) => void;
  setIsSummarizing: (isSummarizing: boolean) => void;
  setIsAnalyzingImprovements: (isAnalyzing: boolean) => void;
  setSelectedSummaryLength: (length: SummaryLength) => void;
  setError: (error: string | null) => void;
  setIsPlayingAudio: (isPlaying: boolean) => void;
  toggleActionItem: (id: string) => void;
  resetDocumentState: () => void;
}

export const useDocumentStore = create<DocumentStoreState>((set) => ({
  currentDocument: null,
  summary: null,
  improvements: null,
  isExtracting: false,
  extractionProgress: 0,
  extractionStatusText: "",
  isSummarizing: false,
  isAnalyzingImprovements: false,
  selectedSummaryLength: "medium",
  error: null,
  isPlayingAudio: false,

  setCurrentDocument: (doc) =>
    set({
      currentDocument: doc,
      summary: null,
      improvements: null,
      error: null,
    }),
  setSummary: (summary) => set({ summary, error: null }),
  setImprovements: (improvements) => set({ improvements, error: null }),
  setIsExtracting: (isExtracting) => set({ isExtracting }),
  setExtractionProgress: (progress, statusText = "") =>
    set({
      extractionProgress: progress,
      extractionStatusText: statusText,
    }),
  setIsSummarizing: (isSummarizing) => set({ isSummarizing }),
  setIsAnalyzingImprovements: (isAnalyzing) =>
    set({ isAnalyzingImprovements: isAnalyzing }),
  setSelectedSummaryLength: (selectedSummaryLength) =>
    set({ selectedSummaryLength }),
  setError: (error) => set({ error }),
  setIsPlayingAudio: (isPlayingAudio) => set({ isPlayingAudio }),

  toggleActionItem: (id: string) =>
    set((state) => {
      if (!state.summary) return state;
      const updatedActionItems = state.summary.actionItems.map(
        (item: ActionItem) =>
          item.id === id ? { ...item, completed: !item.completed } : item
      );
      return {
        summary: {
          ...state.summary,
          actionItems: updatedActionItems,
        },
      };
    }),

  resetDocumentState: () =>
    set({
      currentDocument: null,
      summary: null,
      improvements: null,
      isExtracting: false,
      extractionProgress: 0,
      extractionStatusText: "",
      isSummarizing: false,
      isAnalyzingImprovements: false,
      selectedSummaryLength: "medium",
      error: null,
      isPlayingAudio: false,
    }),
}));
