import "server-only";
import { getGeminiClient } from "./client";
import { buildMarketResearchPrompt } from "./prompts";
import { tryParseJson } from "./parseJson";
import { runWithFallback, ServedByModel } from "./runWithFallback";
import {
  getCachedMarketResearch,
  setCachedMarketResearch,
  MarketResearchData,
} from "@/lib/cache";

async function callGeminiForMarketResearch(
  productName: string,
  model: string,
  strict: boolean
): Promise<MarketResearchData | null> {
  const client = getGeminiClient();

  const response = await client.models.generateContent({
    model,
    contents: buildMarketResearchPrompt(productName, strict),
    config: {
      // Gemini's built-in search grounding/Google Search tool — this is
      // the ONLY market-research mechanism in the app (Section 2, no
      // Serper or other image/search API is ever introduced).
      tools: [{ googleSearch: {} }],
    },
  });

  const text = response.text ?? "";
  const parsed = tryParseJson<MarketResearchData>(text);
  if (
    !parsed ||
    typeof parsed.marketFairPrice !== "number" ||
    !parsed.marketOverview?.ar ||
    !parsed.marketOverview?.en
  ) {
    return null;
  }
  return parsed;
}

export async function getMarketResearch(
  productName: string,
  forceRefresh = false
): Promise<{ data: MarketResearchData; servedByModel: ServedByModel; fromCache: boolean }> {
  if (!forceRefresh) {
    const cached = await getCachedMarketResearch(productName);
    if (cached) {
      return { data: cached.data, servedByModel: cached.servedByModel, fromCache: true };
    }
  }

  const { result, servedByModel } = await runWithFallback<MarketResearchData | null>(
    (model, options) => callGeminiForMarketResearch(productName, model, options.strict ?? false),
    (result): result is MarketResearchData => result !== null
  );

  // result is guaranteed non-null here because isValid rejected null results.
  const data = result as MarketResearchData;
  await setCachedMarketResearch(productName, data, servedByModel);

  return { data, servedByModel, fromCache: false };
}
