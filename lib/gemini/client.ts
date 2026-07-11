import "server-only";
import { GoogleGenAI } from "@google/genai";

let client: GoogleGenAI | null = null;

/**
 * The Gemini API key is treated as an opaque secret string — no
 * assumption is made about its prefix/shape (Google has migrated from
 * "AIza..." Standard keys to "AQ...." Auth keys, and may change format
 * again). Never validated with a regex, never logged, never sent to the
 * client.
 */
export function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      "GEMINI_API_KEY is missing. Add it to your environment before calling the analysis engine."
    );
  }
  if (!client) {
    client = new GoogleGenAI({ apiKey });
  }
  return client;
}
