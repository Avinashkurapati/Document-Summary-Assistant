import { GoogleGenAI } from "@google/genai";

/**
 * Load all Gemini API keys from environment variables.
 *
 * Example:
 * GEMINI_API_KEY_1=AIza...
 * GEMINI_API_KEY_2=AIza...
 * GEMINI_API_KEY_3=AIza...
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
  "gemini-2.0-flash",
  "gemini-2.5-flash",
  "gemini-1.5-flash",
  "gemini-3.7-flash",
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
      console.log(
        `Skipping API key ${apiKey.slice(0, 8)}... (cooldown active)`
      );
      continue;
    }

    const genAI = new GoogleGenAI({
      apiKey,
    });

    for (const modelName of GEMINI_CANDIDATE_MODELS) {
      for (let retry = 0; retry < 2; retry++) {
        try {
          console.log(
            `Trying model: ${modelName} using key ${apiKey.slice(0, 8)}...`
          );

          const response = await genAI.models.generateContent({
            model: modelName,
            contents: prompt,
            config: {
              temperature: 0.2,
              topP: 0.95,
              responseMimeType: "application/json",
            },
          });

          const text = response.text;

          if (text?.trim()) {
            console.log(
              `Success: ${modelName} using key ${apiKey.slice(0, 8)}...`
            );

            return text;
          }

          console.warn(`${modelName} returned an empty response.`);
          break;
        } catch (err: any) {
          lastError = err;

          const code = err?.error?.code;
          const status = err?.error?.status;

          console.warn(
            `Model ${modelName} failed (code=${code}, status=${status})`
          );

          /**
           * Model doesn't exist.
           * Try next model immediately.
           */
          if (code === 404) {
            break;
          }

          /**
           * Quota exhausted.
           * Cool down this key and immediately try next key.
           */
          if (status === "RESOURCE_EXHAUSTED") {
            let cooldownSeconds = 60;

            try {
              const retryInfo = err?.error?.details?.find(
                (d: any) =>
                  d["@type"] ===
                  "type.googleapis.com/google.rpc.RetryInfo"
              );

              if (retryInfo?.retryDelay) {
                cooldownSeconds = parseInt(retryInfo.retryDelay);
              }
            } catch { }

            console.warn(
              `Quota exhausted. Cooling down API key for ${cooldownSeconds}s`
            );

            cooldownKey(apiKey, cooldownSeconds);

            // stop trying models for this key
            break;
          }

          /**
           * Retry transient server errors.
           */
          if (
            code === 429 ||
            code === 500 ||
            code === 503
          ) {
            const delay = (retry + 1) * 600;

            console.log(
              `Retry ${retry + 1}/2 after ${delay}ms`
            );

            await sleep(delay);

            continue;
          }

          /**
           * Any other error:
           * try next model.
           */
          break;
        }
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