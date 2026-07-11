import "server-only";
import { getMarketResearch } from "./marketResearch";
import { getStructuredAnalysis } from "./structuredAnalysis";
import type { ServedByModel } from "./runWithFallback";
import type { DealAnalysis } from "@/types/analysis";

export interface RunAnalysisParams {
  productName: string;
  offeredPrice: number;
  currency: string;
  notes?: string;
  forceRefreshMarketData?: boolean;
}

export interface RunAnalysisResult {
  analysis: DealAnalysis;
  servedByModel: ServedByModel; // "fallback" if EITHER stage used the fallback model
  marketDataFromCache: boolean;
}

export async function runAnalysis(
  params: RunAnalysisParams
): Promise<RunAnalysisResult> {
  const { productName, offeredPrice, currency, notes, forceRefreshMarketData } = params;

  const market = await getMarketResearch(productName, forceRefreshMarketData);

  const structured = await getStructuredAnalysis({
    productName,
    offeredPrice,
    currency,
    notes,
    marketData: market.data,
  });

  const analysis: DealAnalysis = {
    ...structured.analysis,
    marketFairPrice: market.data.marketFairPrice,
    marketOverview: market.data.marketOverview,
  };

  const servedByModel: ServedByModel =
    market.servedByModel === "fallback" || structured.servedByModel === "fallback"
      ? "fallback"
      : "primary";

  return {
    analysis,
    servedByModel,
    marketDataFromCache: market.fromCache,
  };
}
