import "server-only";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { MARKET_CACHE_TTL_HOURS } from "@/lib/config";
import type { Bilingual } from "@/types/analysis";

export interface MarketResearchData {
  marketFairPrice: number;
  marketOverview: Bilingual<string>;
}

export interface CachedMarketResearch {
  data: MarketResearchData;
  servedByModel: "primary" | "fallback";
}

// Normalize a product name into a stable cache key: lowercase, trimmed,
// collapsed whitespace. Good enough for "iPhone 13 Pro" vs "iphone 13 pro ".
export function normalizeProductName(productName: string): string {
  return productName.trim().toLowerCase().replace(/\s+/g, " ");
}

export async function getCachedMarketResearch(
  productName: string
): Promise<CachedMarketResearch | null> {
  const supabase = getSupabaseServerClient();
  const key = normalizeProductName(productName);

  const { data, error } = await supabase
    .from("market_research_cache")
    .select("market_data, served_by_model, cached_at")
    .eq("normalized_product_name", key)
    .maybeSingle();

  if (error || !data) return null;

  const cachedAt = new Date(data.cached_at).getTime();
  const ageHours = (Date.now() - cachedAt) / (1000 * 60 * 60);
  if (ageHours > MARKET_CACHE_TTL_HOURS) return null; // expired

  return {
    data: data.market_data as MarketResearchData,
    servedByModel: data.served_by_model as "primary" | "fallback",
  };
}

export async function setCachedMarketResearch(
  productName: string,
  marketData: MarketResearchData,
  servedByModel: "primary" | "fallback"
): Promise<void> {
  const supabase = getSupabaseServerClient();
  const key = normalizeProductName(productName);

  await supabase.from("market_research_cache").upsert({
    normalized_product_name: key,
    market_data: marketData,
    served_by_model: servedByModel,
    cached_at: new Date().toISOString(),
  });
}
