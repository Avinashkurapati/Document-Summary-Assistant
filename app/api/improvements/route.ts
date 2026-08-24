import { NextRequest, NextResponse } from "next/server";
import { GeminiService } from "@/services/gemini.service";
import { MockAIService } from "@/services/mock-ai.service";
import { isGeminiConfigured } from "@/lib/gemini";
import { ToneType } from "@/types/document";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function POST(req: NextRequest) {
  let text = "";
  let targetTone: ToneType = "professional";

  try {
    const body = await req.json();
    text = body.text;
    targetTone = (body.targetTone as ToneType) || "professional";

    if (!text || typeof text !== "string" || text.trim().length === 0) {
      return NextResponse.json(
        { error: "Text payload is required for editorial improvements." },
        { status: 400 }
      );
    }

    if (isGeminiConfigured()) {
      try {
        const geminiService = new GeminiService();
        const improvements = await geminiService.generateImprovements(text, {
          targetTone,
        });

        return NextResponse.json({
          success: true,
          improvements,
          isLiveGemini: true,
        });
      } catch (geminiErr: any) {
        console.warn("Live Gemini API call failed for improvements, invoking fallback engine:", geminiErr?.message || geminiErr);
      }
    }

    const fallbackService = new MockAIService();
    const improvements = await fallbackService.generateImprovements(text, {
      targetTone,
    });

    return NextResponse.json({
      success: true,
      improvements,
      isLiveGemini: false,
      warning: "Generated using internal intelligence engine. Configure a valid GEMINI_API_KEY in .env.local for live cloud critique.",
    });
  } catch (error: any) {
    console.error("Improvements API Route Error:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to process improvements." },
      { status: 500 }
    );
  }
}
