import { GoogleGenAI } from "@google/genai";

/**
 * Load all Gemini API keys from environment variables.
 */
const GEMINI_API_KEYS = Object.entries(process.env)
  .filter(([key]) => /^GEMINI_API_KEY(_\d+)?$/.test(key))
  .map(([, value]) => value?.trim())
  .filter((value): value is string => Boolean(value));

/**
 * Candidate models prioritized for maximum speed and sub-second execution.
 */
export const GEMINI_CANDIDATE_MODELS = [
  process.env.GEMINI_MODEL,
  "gemini-2.5-flash",
  "gemini-1.5-flash",
  "gemini-2.0-flash",
].filter((model): model is string => Boolean(model));

/**
 * Keys temporarily disabled because of quota exhaustion.
 */
const keyCooldown = new Map<string, number>();

function isKeyAvailable(apiKey: string) {
  return (keyCooldown.get(apiKey) ?? 0) < Date.now();
}

function cooldownKey(apiKey: string, seconds = 60) {
  keyCooldown.set(apiKey, Date.now() + seconds * 1000);
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function isGeminiConfigured(): boolean {
  return GEMINI_API_KEYS.length > 0;
}

export function getGeminiModel() {
  if (!isGeminiConfigured()) {
    throw new Error(
      "No Gemini API keys found. Configure GEMINI_API_KEY_1, GEMINI_API_KEY_2, ..."
    );
  }

  return new GoogleGenAI({
    apiKey: GEMINI_API_KEYS[0],
  });
}

export async function generateContentWithFallback(
  prompt: string
): Promise<string> {
  if (!isGeminiConfigured()) {
    throw new Error("No Gemini API keys configured.");
  }

  let lastError: unknown;

  for (const apiKey of GEMINI_API_KEYS) {
    if (!isKeyAvailable(apiKey)) {
      continue;
    }

    const genAI = new GoogleGenAI({
      apiKey,
    });

    for (const modelName of GEMINI_CANDIDATE_MODELS) {
      try {
        console.log(`Querying model: ${modelName}...`);

        const response = await genAI.models.generateContent({
          model: modelName,
          contents: prompt,
          config: {
            temperature: 0.2,
            topP: 0.9,
            maxOutputTokens: 1500,
            responseMimeType: "application/json",
          },
        });

        const text = response?.text;

        if (text?.trim()) {
          console.log(`Success from model: ${modelName}`);
          return text;
        }
      } catch (err: any) {
        lastError = err;

        const code = err?.error?.code;
        const status = err?.error?.status;

        console.warn(`Model ${modelName} error:`, err?.message || err);

        if (status === "RESOURCE_EXHAUSTED") {
          cooldownKey(apiKey, 60);
          break; // Try next key
        }

        if (code === 429 || code === 500 || code === 503) {
          await sleep(500);
          continue;
        }

        // Otherwise continue to next candidate model
      }
    }
  }

  throw (
    lastError ??
    new Error("All Gemini API keys and models failed.")
  );
}

export function cleanJsonOutput(rawText: string): string {
  let cleaned = rawText.trim();

  if (cleaned.startsWith("```")) {
    cleaned = cleaned
      .replace(/^```(?:json)?\s*\n?/, "")
      .replace(/\n?```$/, "");
  }

  return cleaned.trim();
}