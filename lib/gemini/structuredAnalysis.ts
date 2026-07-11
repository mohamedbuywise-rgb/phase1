import "server-only";
import { getGeminiClient } from "./client";
import { buildStructuredAnalysisPrompt } from "./prompts";
import { tryParseJson } from "./parseJson";
import { runWithFallback, ServedByModel } from "./runWithFallback";
import type { MarketResearchData } from "@/lib/cache";
import type { DealAnalysis } from "@/types/analysis";

type PartialAnalysis = Omit<DealAnalysis, "marketFairPrice" | "marketOverview">;

async function callGeminiForAnalysis(
  params: {
    productName: string;
    offeredPrice: number;
    currency: string;
    notes?: string;
    marketData: MarketResearchData;
  },
  model: string,
  strict: boolean
): Promise<PartialAnalysis | null> {
  const client = getGeminiClient();

  const response = await client.models.generateContent({
    model,
    contents: buildStructuredAnalysisPrompt({
      productName: params.productName,
      offeredPrice: params.offeredPrice,
      currency: params.currency,
      notes: params.notes,
      marketFairPrice: params.marketData.marketFairPrice,
      marketOverview: params.marketData.marketOverview,
      strict,
    }),
    config: {
      responseMimeType: "application/json",
    },
  });

  const text = response.text ?? "";
  const parsed = tryParseJson<PartialAnalysis>(text);

  if (!isValidAnalysis(parsed)) return null;
  return parsed;
}

function isValidAnalysis(parsed: unknown): parsed is PartialAnalysis {
  if (!parsed || typeof parsed !== "object") return false;
  const p = parsed as Record<string, unknown>;
  return (
    typeof p.verdict === "string" &&
    ["good", "fair", "bad"].includes(p.verdict as string) &&
    !!p.reasoningPoints &&
    !!p.pros &&
    !!p.cons &&
    !!p.finalTip &&
    Array.isArray(p.betterAlternatives) &&
    !!p.negotiationScript
  );
}

export async function getStructuredAnalysis(params: {
  productName: string;
  offeredPrice: number;
  currency: string;
  notes?: string;
  marketData: MarketResearchData;
}): Promise<{ analysis: PartialAnalysis; servedByModel: ServedByModel }> {
  const { result, servedByModel } = await runWithFallback<PartialAnalysis | null>(
    (model, options) => callGeminiForAnalysis(params, model, options.strict ?? false),
    (result): result is PartialAnalysis => result !== null
  );

  return { analysis: result as PartialAnalysis, servedByModel };
}
