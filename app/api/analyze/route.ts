import { NextRequest, NextResponse } from "next/server";
import { runAnalysis } from "@/lib/gemini/analyze";
import { GeminiUnavailableError } from "@/lib/gemini/runWithFallback";
import { calculateMoneySaved } from "@/lib/moneySaved";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import type { AnalyzeRequestBody } from "@/types/analysis";

export async function POST(req: NextRequest) {
  let body: AnalyzeRequestBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: true, code: "VALIDATION_ERROR" },
      { status: 400 }
    );
  }

  const { productName, offeredPrice, currency, notes, language } = body;

  // Server-side validation — never trust the client alone.
  if (!productName || !productName.trim()) {
    return NextResponse.json(
      { error: true, code: "VALIDATION_ERROR", field: "productName" },
      { status: 400 }
    );
  }
  if (typeof offeredPrice !== "number" || !(offeredPrice > 0)) {
    return NextResponse.json(
      { error: true, code: "VALIDATION_ERROR", field: "offeredPrice" },
      { status: 400 }
    );
  }

  try {
    const { analysis, servedByModel } = await runAnalysis({
      productName: productName.trim(),
      offeredPrice,
      currency: currency || "EGP",
      notes,
    });

    const moneySaved = calculateMoneySaved(analysis.marketFairPrice, offeredPrice);

    // Persist to Supabase now (Section 8) — History UI ships in Phase 2,
    // but every analysis is saved end-to-end starting Phase 1. Guest
    // analyses save with user_id = null until auth exists (Phase 2,
    // Section 15), and can be imported into an account right after sign-up.
    let savedId: string | null = null;
    try {
      const supabase = getSupabaseServerClient();
      const { data, error } = await supabase
        .from("reports")
        .insert({
          user_id: null,
          product_name: productName.trim(),
          offered_price: offeredPrice,
          currency: currency || "EGP",
          notes: notes ?? null,
          analysis,
          money_saved: moneySaved,
          served_by_model: servedByModel,
        })
        .select("id")
        .single();

      if (!error && data) savedId = data.id as string;
    } catch (dbErr) {
      // Do not fail the whole request just because persistence failed —
      // the user still gets their real, live analysis. Log internally.
      console.error("[api/analyze] Supabase insert failed:", dbErr);
    }

    return NextResponse.json({
      id: savedId,
      analysis,
      moneySaved,
      productName: productName.trim(),
      offeredPrice,
      currency: currency || "EGP",
      notes: notes ?? null,
      language: language ?? "ar",
    });
  } catch (err) {
    if (err instanceof GeminiUnavailableError) {
      // Section 13, step 3: clear translated error state, no raw error
      // exposed. The client renders this via its own translation dictionary
      // and shows an explicit Retry button.
      return NextResponse.json(
        { error: true, code: "GEMINI_UNAVAILABLE" },
        { status: 502 }
      );
    }
    console.error("[api/analyze] Unexpected error:", err);
    return NextResponse.json(
      { error: true, code: "SERVER_ERROR" },
      { status: 500 }
    );
  }
}
