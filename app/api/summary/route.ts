import { NextRequest, NextResponse } from "next/server";
import { GeminiService } from "@/services/gemini.service";
import { MockAIService } from "@/services/mock-ai.service";
import { isGeminiConfigured } from "@/lib/gemini";
import { SummaryLength } from "@/types/document";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function POST(req: NextRequest) {
  let text = "";
  let preferredLength: SummaryLength = "medium";
  let customPrompt: string | undefined = undefined;

  try {
    const body = await req.json();
    text = body.text;
    preferredLength = (body.preferredLength as SummaryLength) || "medium";
    customPrompt = body.customPrompt;

    if (!text || typeof text !== "string" || text.trim().length === 0) {
      return NextResponse.json(
        { error: "Text payload is required for summarization." },
        { status: 400 }
      );
    }

    if (isGeminiConfigured()) {
      try {
        const geminiService = new GeminiService();
        const summary = await geminiService.generateSummary(text, {
          preferredLength,
          customPrompt,
        });

        return NextResponse.json({
          success: true,
          summary,
          isLiveGemini: true,
        });
      } catch (geminiErr: any) {
        console.warn("Live Gemini API call failed, invoking intelligent fallback engine:", geminiErr?.message || geminiErr);
      }
    }

    // Fallback to MockAIService
    const fallbackService = new MockAIService();
    const summary = await fallbackService.generateSummary(text, {
      preferredLength,
      customPrompt,
    });

    return NextResponse.json({
      success: true,
      summary,
      isLiveGemini: false,
      warning: "Generated using internal intelligence engine. Configure a valid GEMINI_API_KEY in .env.local for live cloud synthesis.",
    });
  } catch (error: any) {
    console.error("Summary API Route Error:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to process summary." },
      { status: 500 }
    );
  }
}
