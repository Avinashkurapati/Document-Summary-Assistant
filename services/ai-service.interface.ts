import {
  SummaryResult,
  ImprovementSuggestions,
  SummaryLength,
  ToneType,
} from "@/types/document";

export interface AIService {
  generateSummary(
    text: string,
    options?: {
      preferredLength?: SummaryLength;
      customPrompt?: string;
    }
  ): Promise<SummaryResult>;

  generateImprovements(
    text: string,
    options?: {
      targetTone?: ToneType;
    }
  ): Promise<ImprovementSuggestions>;

  generateQuickKeyPoints(text: string): Promise<string[]>;

  generateKeywords(text: string): Promise<Array<{ text: string; relevance: number }>>;
}
