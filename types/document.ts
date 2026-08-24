export type SummaryLength = "short" | "medium" | "long";

export type ToneType = "professional" | "academic" | "casual" | "executive" | "persuasive";

export interface ActionItem {
  id: string;
  task: string;
  assignee?: string;
  priority: "high" | "medium" | "low";
  completed: boolean;
}

export interface KeywordItem {
  text: string;
  relevance: number; // 0 - 100
  category?: string;
}

export interface GrammarIssue {
  id: string;
  type: "grammar" | "spelling" | "style" | "clarity" | "conciseness";
  originalText: string;
  suggestedText: string;
  explanation: string;
  severity: "suggestion" | "warning" | "error";
}

export interface ToneSuggestion {
  currentTone: string;
  targetTone: ToneType;
  suggestion: string;
  exampleDiff?: {
    before: string;
    after: string;
  };
}

export interface ReadabilityMetrics {
  fleschKincaidGrade: number;
  readingEaseScore: number; // 0 - 100
  levelDescription: string;
  averageSentenceLength: number;
  estimatedReadingTimeMinutes: number;
  complexityRating: "Very Easy" | "Standard" | "Fairly Complex" | "Difficult" | "Academic";
}

export interface QualityScore {
  overallScore: number; // 0 - 100
  clarity: number; // 0 - 100
  conciseness: number; // 0 - 100
  grammarScore: number; // 0 - 100
  structure: number; // 0 - 100
  toneAlignment: number; // 0 - 100
  insights: string[];
}

export interface MissingInfoItem {
  id: string;
  topic: string;
  description: string;
  importance: "critical" | "recommended" | "optional";
  suggestedAddition: string;
}

export interface ImprovementSuggestions {
  grammarIssues: GrammarIssue[];
  readability: ReadabilityMetrics;
  toneSuggestions: ToneSuggestion[];
  formattingSuggestions: string[];
  missingInformation: MissingInfoItem[];
  qualityScore: QualityScore;
}

export interface SummaryResult {
  shortSummary: string;
  mediumSummary: string;
  longSummary: string;
  mainIdeas: string[];
  keyPoints: string[];
  keywords: KeywordItem[];
  actionItems: ActionItem[];
  importantTopics: string[];
  readingTimeMinutes: number;
  wordCount: number;
  confidenceScore: number; // 0 - 100
  generatedAt: string;
}

export interface ExtractedDocument {
  id: string;
  fileName: string;
  fileSize: number;
  fileType: "pdf" | "png" | "jpg" | "jpeg" | "webp" | "txt";
  totalPages?: number;
  extractedText: string;
  detectedLanguage?: string;
  extractionConfidence?: number;
  uploadedAt: string;
  previewUrl?: string;
}

export interface DocumentState {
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
}

export interface HistoryItem {
  id: string;
  title: string;
  fileName: string;
  fileType: string;
  fileSize: number;
  summaryPreview: string;
  overallScore: number;
  createdAt: string;
  document: ExtractedDocument;
  summary: SummaryResult;
  improvements: ImprovementSuggestions;
  favorite?: boolean;
}
