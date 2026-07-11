/**
 * Section 8 — Money Saved calculation.
 * savings = marketFairPrice - userOfferedPrice.
 * If savings <= 0, this decision contributes 0 to the running total
 * (never subtracts from it).
 */
export function calculateMoneySaved(
  marketFairPrice: number,
  userOfferedPrice: number
): number {
  const savings = marketFairPrice - userOfferedPrice;
  return savings > 0 ? Math.round(savings * 100) / 100 : 0;
}
