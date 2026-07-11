export function buildMarketResearchPrompt(
  productName: string,
  strict: boolean
): string {
  const strictSuffix = strict
    ? "\n\nReturn ONLY valid JSON. No markdown code fences, no preamble, no commentary — the entire response body must be a single parseable JSON object."
    : "";

  return `You are a market-research assistant. Use live web search to research the CURRENT real-world market price range for this product, as typically sold/resold in Egypt (and internationally if useful for calibration):

Product: "${productName}"

Research and determine a single representative "fair market price" (a realistic number a buyer should expect to pay today, in EGP), and a short paragraph explaining the researched price range and what drives it (condition, model variants, current demand, etc.).

Return a JSON object with this exact shape:
{
  "marketFairPrice": <number, EGP>,
  "marketOverview": {
    "ar": "<2-3 sentence paragraph in Modern Standard Arabic>",
    "en": "<2-3 sentence paragraph in English>"
  }
}${strictSuffix}`;
}

export function buildStructuredAnalysisPrompt(params: {
  productName: string;
  offeredPrice: number;
  currency: string;
  notes: string | undefined;
  marketFairPrice: number;
  marketOverview: { ar: string; en: string };
  strict: boolean;
}): string {
  const { productName, offeredPrice, currency, notes, marketFairPrice, marketOverview, strict } =
    params;

  const strictSuffix = strict
    ? "\n\nReturn ONLY valid JSON. No markdown code fences, no preamble, no commentary — the entire response body must be a single parseable JSON object matching the schema exactly."
    : "";

  return `You are a purchase-decision analyst. A user is deciding whether to buy the following at the offered price. Using the already-researched market data below, produce a full bilingual decision report.

Product: "${productName}"
Offered price: ${offeredPrice} ${currency}
User notes: ${notes && notes.trim() ? notes : "(none provided)"}

Researched market data (already gathered via live search — treat as ground truth, do not re-research):
- Market fair price: ${marketFairPrice} EGP
- Market overview (en): ${marketOverview.en}
- Market overview (ar): ${marketOverview.ar}

Return a JSON object with EXACTLY this shape (every text field must be filled in BOTH "ar" and "en" — natural, fluent Modern Standard Arabic and natural English, not literal translations of each other, but equivalent in meaning):

{
  "verdict": "good" | "fair" | "bad",
  "reasoningPoints": { "ar": string[3], "en": string[3] },
  "preRecommendation": { "ar": string, "en": string },
  "futureCompatibility": { "ar": string, "en": string },
  "regretLevel": "low" | "medium" | "high",
  "regretJustification": { "ar": string, "en": string },
  "pros": { "ar": string[2-4], "en": string[2-4] },
  "cons": { "ar": string[2-3], "en": string[2-3] },
  "hiddenRisks": { "ar": string[2-4], "en": string[2-4] },
  "finalTip": { "ar": string, "en": string },
  "betterAlternatives": [
    {
      "name": { "ar": string, "en": string },
      "estimatedPrice": number,
      "reason": { "ar": string, "en": string },
      "whySuitable": { "ar": string, "en": string }
    }
    // 2 to 4 items
  ],
  "negotiationScript": {
    "default": { "ar": string, "en": string }
  }
}

Rules:
- reasoningPoints must be short, numbered-list-friendly sentences justifying the verdict against the market fair price.
- preRecommendation is ONE short, direct sentence for a highlighted warning/advice box.
- regretJustification is a single short sentence.
- negotiationScript.default is a ready-to-send 2-4 sentence message referencing the researched market price, appropriate for messaging a seller.
- betterAlternatives must be realistic products actually sold in the same category/price bracket, each with a genuine reason tied to the user's notes/profile where relevant.${strictSuffix}`;
}
