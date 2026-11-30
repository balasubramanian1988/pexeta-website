import { NextRequest, NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase";
import { screeningProblems } from "@/lib/sell-brand";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ error: "Invalid request" }, { status: 400 });

  const { screening, profile } = body as {
    screening: { revenue: string; years: string; trademark: string; gst: "yes" | "no" | ""; authorised: "yes" | "no" | "" };
    profile: Record<string, unknown>;
  };

  if (!screening || screeningProblems(screening).length > 0) {
    return NextResponse.json({ error: "Brand does not meet the eligibility criteria" }, { status: 400 });
  }
  const p = profile ?? {};
  const required = ["founderName", "email", "whatsapp", "brandName", "category"];
  if (required.some((k) => !String(p[k] ?? "").trim()) || p.consent !== true) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const supabase = getSupabaseServerClient();
  if (!supabase) {
    console.warn("[sell-your-brand] Supabase not configured. Payload:", body);
    return NextResponse.json({ ok: true, stored: false });
  }

  const { error } = await supabase.from("brand_submissions").insert({
    founder_name: String(p.founderName),
    email: String(p.email),
    whatsapp: String(p.whatsapp),
    brand_name: String(p.brandName),
    website: p.website ? String(p.website) : null,
    category: String(p.category),
    revenue_band: screening.revenue,
    years_selling: screening.years,
    trademark: screening.trademark,
    channels: Array.isArray(p.channels) ? p.channels.map(String) : [],
    profitability: p.profitability ? String(p.profitability) : null,
    deal_type: p.dealType ? String(p.dealType) : null,
    expected_value: p.expectedValue ? String(p.expectedValue) : null,
    notes: p.notes ? String(p.notes) : null,
    details: body,
  });

  if (error) {
    console.error("[sell-your-brand] Supabase insert failed:", error.message);
    return NextResponse.json({ error: "Failed to save submission" }, { status: 500 });
  }
  return NextResponse.json({ ok: true, stored: true });
}
