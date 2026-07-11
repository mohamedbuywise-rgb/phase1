import { NextRequest, NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase/server";

export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { id } = params;
  if (!id) {
    return NextResponse.json({ error: true, code: "VALIDATION_ERROR" }, { status: 400 });
  }

  try {
    const supabase = getSupabaseServerClient();
    const { data, error } = await supabase
      .from("reports")
      .select("*")
      .eq("id", id)
      .single();

    if (error || !data) {
      return NextResponse.json({ error: true, code: "NOT_FOUND" }, { status: 404 });
    }

    return NextResponse.json({ report: data });
  } catch (err) {
    console.error("[api/report/:id] Unexpected error:", err);
    return NextResponse.json({ error: true, code: "SERVER_ERROR" }, { status: 500 });
  }
}
