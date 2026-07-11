/**
 * Every free-text field is returned in BOTH languages in parallel, per
 * Section 3's requirement that toggling language re-renders the full AI
 * analysis instantly with no reload/spinner/extra API call — not just the
 * surrounding UI chrome.
 */

export type Verdict = "good" | "fair" | "bad";
export type RegretLevel = "low" | "medium" | "high";

export interface Bilingual<T> {
  ar: T;
  en: T;
}

export interface AlternativeProduct {
  name: Bilingual<string>;
  estimatedPrice: number;
  reason: Bilingual<string>;
  whySuitable: Bilingual<string>;
}

export interface NegotiationScript {
  // Phase 1 stores the base script field; Phase 3 adds multi-tone variants
  // on top of this same field without changing the response shape.
  default: Bilingual<string>;
}

/**
 * The full structured contract returned by POST /api/analyze.
 * This shape MUST stay identical regardless of which model (primary or
 * fallback, Section 2A) actually served the request, and regardless of
 * free/Premium tier (Phase 2) — only the richness of the content changes.
 */
export interface DealAnalysis {
  verdict: Verdict;
  marketFairPrice: number;
  marketOverview: Bilingual<string>;
  reasoningPoints: Bilingual<string[]>;
  preRecommendation: Bilingual<string>;
  futureCompatibility: Bilingual<string>;
  regretLevel: RegretLevel;
  regretJustification: Bilingual<string>;
  pros: Bilingual<string[]>;
  cons: Bilingual<string[]>;
  hiddenRisks: Bilingual<string[]>;
  finalTip: Bilingual<string>;
  betterAlternatives: AlternativeProduct[];
  negotiationScript: NegotiationScript;
}

export interface AnalyzeRequestBody {
  productName: string;
  offeredPrice: number;
  currency: string;
  notes?: string;
  language: "ar" | "en";
}

export interface SavedReport {
  id: string;
  user_id: string | null;
  product_name: string;
  offered_price: number;
  currency: string;
  notes: string | null;
  analysis: DealAnalysis;
  money_saved: number;
  served_by_model: "primary" | "fallback";
  created_at: string;
}
