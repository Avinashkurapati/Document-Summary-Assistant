import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import {
  HistoryItem,
  ExtractedDocument,
  SummaryResult,
  ImprovementSuggestions,
} from "@/types/document";

interface HistoryStoreState {
  items: HistoryItem[];
  searchQuery: string;
  filterType: string;
  sortBy: "date-desc" | "date-asc" | "score-desc" | "words-desc";

  // Actions
  addItem: (
    document: ExtractedDocument,
    summary: SummaryResult,
    improvements: ImprovementSuggestions
  ) => HistoryItem;
  removeItem: (id: string) => void;
  clearHistory: () => void;
  toggleFavorite: (id: string) => void;
  setSearchQuery: (query: string) => void;
  setFilterType: (filterType: string) => void;
  setSortBy: (
    sortBy: "date-desc" | "date-asc" | "score-desc" | "words-desc"
  ) => void;
  getItemById: (id: string) => HistoryItem | undefined;
}

export const useHistoryStore = create<HistoryStoreState>()(
  persist(
    (set, get) => ({
      items: [],
      searchQuery: "",
      filterType: "all",
      sortBy: "date-desc",

      addItem: (document, summary, improvements) => {
        const newItem: HistoryItem = {
          id: `hist-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          title:
            document.fileName.replace(/\.[^/.]+$/, "").replace(/[_ -]+/g, " ") ||
            "Untitled Document",
          fileName: document.fileName,
          fileType: document.fileType,
          fileSize: document.fileSize,
          summaryPreview: summary.shortSummary.slice(0, 160) + "...",
          overallScore: improvements?.qualityScore?.overallScore || 90,
          createdAt: new Date().toISOString(),
          document,
          summary,
          improvements,
          favorite: false,
        };

        set((state) => ({
          items: [
            newItem,
            ...state.items.filter((i) => i.fileName !== document.fileName),
          ],
        }));

        return newItem;
      },

      removeItem: (id) =>
        set((state) => ({
          items: state.items.filter((i) => i.id !== id),
        })),

      clearHistory: () => set({ items: [] }),

      toggleFavorite: (id) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.id === id ? { ...i, favorite: !i.favorite } : i
          ),
        })),

      setSearchQuery: (searchQuery) => set({ searchQuery }),
      setFilterType: (filterType) => set({ filterType }),
      setSortBy: (sortBy) => set({ sortBy }),

      getItemById: (id) => {
        return get().items.find((i) => i.id === id);
      },
    }),
    {
      name: "auradoc-history-vault",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
