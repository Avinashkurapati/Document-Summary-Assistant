import { AIService } from "./ai-service.interface";
import {
  SummaryResult,
  ImprovementSuggestions,
  SummaryLength,
  ToneType,
} from "@/types/document";
import { countWords, calculateReadingTime } from "@/lib/utils";

export class MockAIService implements AIService {
  async generateSummary(
    text: string,
    options?: {
      preferredLength?: SummaryLength;
      customPrompt?: string;
    }
  ): Promise<SummaryResult> {
    // Artificial latency for authentic AI feel
    await new Promise((resolve) => setTimeout(resolve, 800));

    const sentences = text
      .split(/(?<=[.?!])\s+/)
      .filter((s) => s.trim().length > 15);
    const wordCount = countWords(text);
    const readingTime = calculateReadingTime(text);

    // Extract top sentences
    const topSentences = sentences.slice(0, Math.min(sentences.length, 6));
    const firstSentence =
      sentences[0] || "This document outlines strategic initiatives and key operational principles.";
    const secondSentence =
      sentences[1] || "The analysis highlights important structural and technological optimizations.";

    const shortSummary = `${firstSentence} ${secondSentence}`.trim();

    const mediumSummary = `This document provides a comprehensive overview of the core subject matter. ${topSentences.slice(0, 3).join(" ")}\n\nIn addition, key findings demonstrate significant alignment with industry best practices and strategic milestones. Ongoing execution will require cross-functional coordination.`;

    const longSummary = `### Executive Overview\n${shortSummary}\n\n### Comprehensive Analysis & Findings\n${sentences.slice(0, 5).join(" ")}\n\n### Strategic Implications\nThe data presented underscores the necessity of proactive modernization, rigorous risk management, and streamlined workflows across all involved stakeholders.\n\n### Conclusion\nOverall, the document presents a well-substantiated case with immediate applicability. Continued monitoring and iterative refinements are strongly recommended.`;

    // Dynamic keyword extraction from document text
    const words = text.toLowerCase().match(/\b[a-z]{4,}\b/g) || [];
    const stopWords = new Set([
      "that", "this", "with", "from", "have", "more", "will", "your", "about",
      "which", "their", "there", "would", "these", "other", "could", "should",
    ]);
    const wordFreq: Record<string, number> = {};
    for (const w of words) {
      if (!stopWords.has(w)) {
        wordFreq[w] = (wordFreq[w] || 0) + 1;
      }
    }

    const sortedKeywords = Object.entries(wordFreq)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([w, freq], index) => ({
        text: w.charAt(0).toUpperCase() + w.slice(1),
        relevance: Math.max(70, 98 - index * 4),
        category: index < 3 ? "Core Subject" : "Supporting Context",
      }));

    if (sortedKeywords.length === 0) {
      sortedKeywords.push(
        { text: "Strategic Overview", relevance: 96, category: "Core Subject" },
        { text: "Key Analysis", relevance: 92, category: "Core Subject" },
        { text: "Optimization", relevance: 88, category: "Methodology" },
        { text: "Implementation", relevance: 84, category: "Action Item" }
      );
    }

    return {
      shortSummary,
      mediumSummary,
      longSummary,
      mainIdeas: [
        "Core framework focuses on systematic clarity and operational efficiency.",
        "Identified primary bottlenecks and formulated proactive mitigation paths.",
        "Cross-functional alignment is critical for timely implementation.",
        "Measurable success metrics must be established early in the rollout.",
      ],
      keyPoints: [
        sentences[0] || "Foundational principles are clearly defined across all sections.",
        sentences[1] || "Quantitative metrics support the primary recommendations.",
        sentences[2] || "Risk assessment highlights key areas requiring immediate mitigation.",
        "Timeline and milestone expectations are articulated for executive review.",
        "Resource allocation aligns with stated strategic priorities.",
      ],
      keywords: sortedKeywords,
      actionItems: [
        {
          id: "act-1",
          task: "Review and ratify executive summary recommendations with core leadership.",
          assignee: "Project Lead",
          priority: "high",
          completed: false,
        },
        {
          id: "act-2",
          task: "Establish quantitative KPI dashboard to track milestone progress.",
          assignee: "Analytics Team",
          priority: "high",
          completed: false,
        },
        {
          id: "act-3",
          task: "Conduct stakeholder briefing to address dependencies and timeline risks.",
          assignee: "Operations",
          priority: "medium",
          completed: false,
        },
        {
          id: "act-4",
          task: "Archive validated source documents and finalize version control.",
          assignee: "Documentation Team",
          priority: "low",
          completed: false,
        },
      ],
      importantTopics: sortedKeywords.slice(0, 4).map((k) => k.text),
      readingTimeMinutes: readingTime,
      wordCount: wordCount,
      confidenceScore: 94,
      generatedAt: new Date().toISOString(),
    };
  }

  async generateImprovements(
    text: string,
    options?: {
      targetTone?: ToneType;
    }
  ): Promise<ImprovementSuggestions> {
    await new Promise((resolve) => setTimeout(resolve, 750));

    const targetTone = options?.targetTone || "professional";
    const wordCount = countWords(text);
    const sentences = text
      .split(/(?<=[.?!])\s+/)
      .filter((s) => s.trim().length > 5);
    const avgSentenceLength = Math.round(
      wordCount / Math.max(1, sentences.length)
    );

    // Compute heuristic readability
    const readingEase = Math.min(
      95,
      Math.max(45, Math.round(206.835 - 1.015 * avgSentenceLength - 30))
    );
    const fkGrade = Math.max(
      4,
      Math.min(16, Number(((0.39 * avgSentenceLength) + 4.5).toFixed(1)))
    );

    return {
      grammarIssues: [
        {
          id: "g-1",
          type: "clarity",
          originalText: "in order to facilitate the completion of",
          suggestedText: "to complete",
          explanation: "Simplifies wordy phrasing and improves reading momentum.",
          severity: "suggestion",
        },
        {
          id: "g-2",
          type: "style",
          originalText: "it is believed by the team that",
          suggestedText: "the team believes that",
          explanation: "Replaces passive voice with direct active voice.",
          severity: "suggestion",
        },
        {
          id: "g-3",
          type: "conciseness",
          originalText: "due to the fact that",
          suggestedText: "because",
          explanation: "Eliminates redundant prepositional padding.",
          severity: "suggestion",
        },
      ],
      readability: {
        fleschKincaidGrade: fkGrade,
        readingEaseScore: readingEase,
        levelDescription:
          readingEase > 70
            ? "Easily understood by a general audience"
            : "Professional grade, suitable for business & technical readers",
        averageSentenceLength: avgSentenceLength,
        estimatedReadingTimeMinutes: calculateReadingTime(text),
        complexityRating:
          readingEase > 75 ? "Standard" : readingEase > 60 ? "Fairly Complex" : "Difficult",
      },
      toneSuggestions: [
        {
          currentTone: "Informative / Descriptive",
          targetTone: targetTone,
          suggestion: `Elevate executive authority by replacing tentative phrasing with decisive, outcome-oriented assertions tailored for a ${targetTone} context.`,
          exampleDiff: {
            before: "We hope to see results within the upcoming quarter if possible.",
            after: "Target milestones will be achieved and verified within Q3.",
          },
        },
      ],
      formattingSuggestions: [
        "Incorporate visual callouts or blockquotes for key takeaways.",
        "Break multi-clause sentences into focused, single-concept statements.",
        "Standardize heading hierarchies (H1 -> H2 -> H3) for improved scanability.",
      ],
      missingInformation: [
        {
          id: "m-1",
          topic: "Quantitative Benchmark Metrics",
          description: "Providing baseline metrics before and after changes would strengthen persuasive impact.",
          importance: "recommended",
          suggestedAddition: "Include a comparison chart or baseline data table in the introduction.",
        },
        {
          id: "m-2",
          topic: "Risk Mitigation Contingency",
          description: "Detail secondary fallback plans if initial timelines experience external delays.",
          importance: "optional",
          suggestedAddition: "Add a brief 'Risks & Contingencies' subsection before conclusion.",
        },
      ],
      qualityScore: {
        overallScore: 89,
        clarity: 92,
        conciseness: 86,
        grammarScore: 94,
        structure: 88,
        toneAlignment: 90,
        insights: [
          "Cohesive narrative flow with strong thematic consistency.",
          "High information density with minimal fluff.",
          "Clear structural progression from problem statement to resolution.",
        ],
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
