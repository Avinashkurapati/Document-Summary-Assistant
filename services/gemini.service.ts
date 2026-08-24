import { AIService } from "./ai-service.interface";
import {
  generateContentWithFallback,
  cleanJsonOutput,
  isGeminiConfigured,
} from "@/lib/gemini";
import {
  SummaryResult,
  ImprovementSuggestions,
  SummaryLength,
  ToneType,
} from "@/types/document";
import { countWords, calculateReadingTime } from "@/lib/utils";

export class GeminiService implements AIService {
  async generateSummary(
    text: string,
    options?: {
      preferredLength?: SummaryLength;
      customPrompt?: string;
    }
  ): Promise<SummaryResult> {
    if (!isGeminiConfigured()) {
      throw new Error("GEMINI_API_KEY is not configured.");
    }

    const wordCount = countWords(text);
    const readingTime = calculateReadingTime(text);

    const prompt = `
You are an expert executive document analyst and research assistant.
Analyze the following document and output a comprehensive structured JSON summary conforming to the specified schema.

CRITICAL SOURCE CONSTRAINT:
Use ONLY the uploaded document text provided below as the source. Do NOT make outside assumptions or add external information not present in the document.

CRITICAL LANGUAGE REQUIREMENT:
Regardless of the input document's original language, ALL generated outputs MUST BE IN PURE, FLUENT, PROFESSIONAL ENGLISH.

CRITICAL FORMATTING REQUIREMENT:
Do NOT bold entire paragraphs or output extensive markdown ** markers in summaries. Write clean, readable, standard English prose with clear headings.

Document text:
"""
${text.slice(0, 30000)}
"""

Optional instructions: ${options?.customPrompt || "Provide maximum clarity, executive conciseness, and high fidelity to the original text in English."}

You MUST return a valid JSON object matching this exact structure:
{
  "shortSummary": "A punchy, 2-3 sentence executive summary capturing the core takeaway in English without bold tags.",
  "mediumSummary": "A balanced 2-3 paragraph breakdown detailing context, core findings, and conclusions in English.",
  "longSummary": "A comprehensive, highly detailed multi-section summary retaining all key metrics, nuances, and conclusions in English.",
  "mainIdeas": ["Main overarching idea 1 in English", "Main overarching idea 2 in English", "Main overarching idea 3 in English", "Main overarching idea 4 in English"],
  "keyPoints": ["Bullet point 1 in English", "Bullet point 2 in English", "Bullet point 3 in English", "Bullet point 4 in English", "Bullet point 5 in English"],
  "keywords": [
    { "text": "keyword/topic in English", "relevance": 95, "category": "core_topic" }
  ],
  "actionItems": [
    {
      "id": "act-1",
      "task": "Actionable next step in English",
      "assignee": "Team/Role if evident, or General",
      "priority": "high",
      "completed": false
    }
  ],
  "importantTopics": ["Topic 1 in English", "Topic 2 in English", "Topic 3 in English"],
  "confidenceScore": 95
}
`;

    const rawResponse = await generateContentWithFallback(prompt);
    const cleaned = cleanJsonOutput(rawResponse);
    const parsed = JSON.parse(cleaned);

    return {
      shortSummary: String(parsed.shortSummary || "").replace(/\*\*/g, ""),
      mediumSummary: String(parsed.mediumSummary || "").replace(/\*\*/g, ""),
      longSummary: String(parsed.longSummary || "").replace(/\*\*/g, ""),
      mainIdeas: (parsed.mainIdeas || []).map((i: any) => typeof i === "string" ? i : String(i?.idea || i)),
      keyPoints: (parsed.keyPoints || []).map((k: any) => typeof k === "string" ? k : String(k?.point || k)),
      keywords: (parsed.keywords || []).map((kw: any) => ({
        text: typeof kw === "string" ? kw : String(kw?.text || kw?.keyword || "Key Topic"),
        relevance: Number(kw?.relevance) || 90,
        category: String(kw?.category || "core_topic"),
      })),
      actionItems: (parsed.actionItems || []).map((item: any, idx: number) => ({
        id: String(item.id || `act-${idx + 1}`),
        task: String(item.task || item.action || ""),
        assignee: String(item.assignee || "General"),
        priority: ["high", "medium", "low"].includes(item.priority)
          ? item.priority
          : "medium",
        completed: false,
      })),
      importantTopics: (parsed.importantTopics || []).map((t: any) => typeof t === "string" ? t : String(t?.topic || t)),
      readingTimeMinutes: readingTime,
      wordCount: wordCount,
      confidenceScore: Number(parsed.confidenceScore) || 92,
      generatedAt: new Date().toISOString(),
    };
  }

  async generateImprovements(
    text: string,
    options?: {
      targetTone?: ToneType;
    }
  ): Promise<ImprovementSuggestions> {
    if (!isGeminiConfigured()) {
      throw new Error("GEMINI_API_KEY is not configured.");
    }

    const targetTone = options?.targetTone || "professional";

    const prompt = `
You are a senior editorial director and document quality auditor.
Perform a strict quality, readability, and grammar audit strictly based on the uploaded document text provided below.

CRITICAL INSTRUCTIONS & STRICT AUDIT CONSTRAINTS:
1. SOURCE CONSTRAINT: Use ONLY the uploaded document text below as the sole source. Absolutely NO outside assumptions, fictional additions, or generic placeholder templates.
2. ACTUAL ISSUES ONLY: Check only for GENUINE, verifiable issues under:
   - Readability & Complexity Analysis
   - Grammar & Style Refinements
   - Professional Tone Alignment
   - Missing Information & Context Gaps
3. ZERO FILLER RULE: Do NOT generate suggestions just to fill every category.
   - If a category has NO actual mistake in the text, return an EMPTY ARRAY ([]) for that field.
   - If the document contains only 2 genuine issues in total, return EXACTLY those 2 issues and leave other lists empty ([]).
4. GROUNDED EVIDENCE: Every reported issue MUST quote the exact text/problem from the document in "originalText" (or "before") and provide the appropriate correction or refinement based strictly on the document text.
5. All explanations, suggestions, and descriptions MUST be in clear, professional English.

Document text:
"""
${text.slice(0, 25000)}
"""

Return a valid JSON object matching this schema (use empty arrays [] whenever no genuine issue exists):
{
  "grammarIssues": [
    {
      "id": "g-1",
      "type": "grammar",
      "originalText": "Exact quote from document text",
      "suggestedText": "Direct correction in English",
      "explanation": "Concrete reason based strictly on the text",
      "severity": "suggestion"
    }
  ],
  "readability": {
    "fleschKincaidGrade": 9.5,
    "readingEaseScore": 68,
    "levelDescription": "Accessible to professional audience",
    "averageSentenceLength": 16.4,
    "estimatedReadingTimeMinutes": 3,
    "complexityRating": "Standard"
  },
  "toneSuggestions": [
    {
      "currentTone": "Observed tone in document",
      "targetTone": "${targetTone}",
      "suggestion": "Specific refinement for this document",
      "exampleDiff": {
        "before": "Real excerpt from document",
        "after": "Refined excerpt in English"
      }
    }
  ],
  "formattingSuggestions": ["Single line formatting suggestion string"],
  "missingInformation": [
    {
      "id": "m-1",
      "topic": "Specific missing context directly relevant to the document topic",
      "description": "Why this specific document is missing this point",
      "importance": "recommended",
      "suggestedAddition": "Concrete addition in English based on document context."
    }
  ],
  "qualityScore": {
    "overallScore": 88,
    "clarity": 90,
    "conciseness": 85,
    "grammarScore": 92,
    "structure": 86,
    "toneAlignment": 88,
    "insights": [
      "Factual strength or observation 1 based on actual document",
      "Factual observation 2 based on actual document"
    ]
  }
}
`;

    const rawResponse = await generateContentWithFallback(prompt);
    const cleaned = cleanJsonOutput(rawResponse);
    const parsed = JSON.parse(cleaned);

    const validComplexity = ["Very Easy", "Standard", "Fairly Complex", "Difficult", "Academic"] as const;
    const rawRating = parsed.readability?.complexityRating;
    const complexityRating = validComplexity.includes(rawRating) ? rawRating : "Standard";

    return {
      grammarIssues: (parsed.grammarIssues || []).map(
        (issue: any, idx: number) => ({
          id: String(issue.id || `g-${idx + 1}`),
          type: issue.type || "style",
          originalText: String(issue.originalText || ""),
          suggestedText: String(issue.suggestedText || ""),
          explanation: String(issue.explanation || ""),
          severity: issue.severity || "suggestion",
        })
      ),
      readability: {
        fleschKincaidGrade: Number(parsed.readability?.fleschKincaidGrade) || 8.5,
        readingEaseScore: Number(parsed.readability?.readingEaseScore) || 70,
        levelDescription: String(
          parsed.readability?.levelDescription || "Standard readable document"
        ),
        averageSentenceLength:
          Number(parsed.readability?.averageSentenceLength) || 15,
        estimatedReadingTimeMinutes:
          Number(parsed.readability?.estimatedReadingTimeMinutes) || 2,
        complexityRating: complexityRating,
      },
      toneSuggestions: (parsed.toneSuggestions || []).map((item: any) => ({
        currentTone: String(item.currentTone || "Standard"),
        targetTone: String(item.targetTone || targetTone),
        suggestion: String(item.suggestion || ""),
        exampleDiff: item.exampleDiff
          ? {
              before: String(item.exampleDiff.before || ""),
              after: String(item.exampleDiff.after || ""),
            }
          : undefined,
      })),
      formattingSuggestions: (parsed.formattingSuggestions || []).map(
        (fmt: any) => {
          if (typeof fmt === "string") return fmt;
          if (typeof fmt === "object" && fmt !== null) {
            if (fmt.element && fmt.recommendation) {
              return `${fmt.element}: ${fmt.recommendation}`;
            }
            return fmt.recommendation || fmt.observation || fmt.suggestion || fmt.text || String(Object.values(fmt)[0] || "");
          }
          return String(fmt);
        }
      ),
      missingInformation: (parsed.missingInformation || []).map(
        (item: any, idx: number) => ({
          id: String(item.id || `m-${idx + 1}`),
          topic: String(item.topic || "Supporting Context"),
          description: String(item.description || ""),
          importance: item.importance || "recommended",
          suggestedAddition: String(item.suggestedAddition || ""),
        })
      ),
      qualityScore: {
        overallScore: Number(parsed.qualityScore?.overallScore) || 85,
        clarity: Number(parsed.qualityScore?.clarity) || 85,
        conciseness: Number(parsed.qualityScore?.conciseness) || 80,
        grammarScore: Number(parsed.qualityScore?.grammarScore) || 90,
        structure: Number(parsed.qualityScore?.structure) || 85,
        toneAlignment: Number(parsed.qualityScore?.toneAlignment) || 85,
        insights: (parsed.qualityScore?.insights || []).map((ins: any) =>
          typeof ins === "string" ? ins : String(ins?.insight || ins?.text || Object.values(ins)[0] || "")
        ),
      },
    };
  }

  async generateQuickKeyPoints(text: string): Promise<string[]> {
    const summary = await this.generateSummary(text);
    return summary.keyPoints;
  }

  async generateKeywords(
    text: string
  ): Promise<Array<{ text: string; relevance: number }>> {
    const summary = await this.generateSummary(text);
    return summary.keywords;
  }
}
