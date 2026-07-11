/**
 * Centralized, editable config constants.
 * Section 2A requires the primary/fallback Gemini models to live in ONE
 * config location, never hardcoded inline in multiple places. Same
 * principle applied to the other tunables below so later phases
 * (Premium limits, subscription windows, etc.) have one place to edit.
 */

export const GEMINI_MODEL_PRIMARY =
  process.env.GEMINI_MODEL_PRIMARY || "gemini-2.5-pro";
export const GEMINI_MODEL_FALLBACK =
  process.env.GEMINI_MODEL_FALLBACK || "gemini-2.5-flash";

export const DEFAULT_CURRENCY =
  process.env.NEXT_PUBLIC_DEFAULT_CURRENCY || "EGP";

// Section 28 — market-research cache TTL (in hours)
export const MARKET_CACHE_TTL_HOURS = 24 * 7;

// Free-tier monthly analysis cap (Phase 2, Section 14) — declared here now
// so Phase 2 has a single existing source of truth to wire enforcement into.
export const FREE_TIER_MONTHLY_LIMIT = 5;
