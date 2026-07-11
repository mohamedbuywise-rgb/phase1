import "server-only";
import { GEMINI_MODEL_PRIMARY, GEMINI_MODEL_FALLBACK } from "@/lib/config";

export type ServedByModel = "primary" | "fallback";

export class GeminiUnavailableError extends Error {
  constructor(message = "Gemini did not return a usable response.") {
    super(message);
    this.name = "GeminiUnavailableError";
  }
}

interface CallOptions {
  strict?: boolean; // when true, appends the "valid JSON only" instruction
}

/**
 * Implements the combined Section 2A / Section 13 failure flow:
 *   1. Try the primary model.
 *   2. If it fails, retry the primary model once more with a stricter
 *      "return valid JSON only" instruction.
 *   3. If still unsuccessful, silently try the fallback model.
 *   4. If the fallback also fails, throw GeminiUnavailableError so the
 *      caller can surface Section 13's translated error + Retry button.
 *
 * The response contract is identical regardless of which model served the
 * request — callers never learn which one succeeded except via the
 * internal `servedByModel` log value (never surfaced to the user).
 */
export async function runWithFallback<T>(
  call: (model: string, options: CallOptions) => Promise<T>,
  isValid: (result: T) => boolean
): Promise<{ result: T; servedByModel: ServedByModel }> {
  // 1. Primary, normal instruction.
  try {
    const result = await call(GEMINI_MODEL_PRIMARY, { strict: false });
    if (isValid(result)) {
      return { result, servedByModel: "primary" };
    }
  } catch (err) {
    logGeminiAttempt(GEMINI_MODEL_PRIMARY, false, err);
  }

  // 2. Primary, stricter "valid JSON only" instruction.
  try {
    const result = await call(GEMINI_MODEL_PRIMARY, { strict: true });
    if (isValid(result)) {
      return { result, servedByModel: "primary" };
    }
  } catch (err) {
    logGeminiAttempt(GEMINI_MODEL_PRIMARY, false, err);
  }

  // 3. Fallback model, silently.
  try {
    const result = await call(GEMINI_MODEL_FALLBACK, { strict: true });
    if (isValid(result)) {
      logGeminiAttempt(GEMINI_MODEL_FALLBACK, true);
      return { result, servedByModel: "fallback" };
    }
  } catch (err) {
    logGeminiAttempt(GEMINI_MODEL_FALLBACK, false, err);
  }

  // 4. Both exhausted — caller applies Section 13's graceful error UI.
  throw new GeminiUnavailableError();
}

// Internal-only logging (never shown to the user) so fallback frequency
// can be monitored, per Section 2A.
function logGeminiAttempt(model: string, succeeded: boolean, err?: unknown) {
  if (succeeded) {
    console.info(`[gemini] served by "${model}"`);
  } else {
    console.warn(`[gemini] attempt failed on "${model}"`, err instanceof Error ? err.message : err);
  }
}
