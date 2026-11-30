import { NextRequest, NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase";
import { REVENUE_BANDS, TRADEMARK, YEARS_SELLING, screeningProblems } from "@/lib/sell-brand";
import { esc, sendChat, sendEmail } from "@/lib/notify";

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
  await notifyNewBrand(screening, p);
  return NextResponse.json({ ok: true, stored: true });
}

async function notifyNewBrand(
  screening: { revenue: string; years: string; trademark: string },
  p: Record<string, unknown>,
) {
  const label = (list: readonly { value: string; label: string }[], v: string) => list.find((o) => o.value === v)?.label ?? v;
  const rows: [string, string][] = [
    ["Brand", String(p.brandName ?? "")],
    ["Founder", String(p.founderName ?? "")],
    ["Email", String(p.email ?? "")],
    ["WhatsApp", String(p.whatsapp ?? "")],
    ["Website", String(p.website ?? "")],
    ["Category", String(p.category ?? "")],
    ["Revenue (12 months)", label(REVENUE_BANDS, screening.revenue)],
    ["Selling for", label(YEARS_SELLING, screening.years)],
    ["Trademark", label(TRADEMARK, screening.trademark)],
    ["Channels", Array.isArray(p.channels) ? p.channels.join(", ") : ""],
    ["Profitability", String(p.profitability ?? "")],
    ["Open to", String(p.dealType ?? "")],
    ["Expected valuation", String(p.expectedValue ?? "")],
    ["Notes", String(p.notes ?? "")],
  ];
  const filled = rows.filter(([, v]) => v.trim());
  const subject = `New brand for sale: ${p.brandName} (${label(REVENUE_BANDS, screening.revenue)})`;
  const html =
    `<p>A new brand profile was submitted on <a href="https://www.pexeta.in/sell-your-brand">pexeta.in/sell-your-brand</a>.</p>` +
    `<table cellpadding="6" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">` +
    filled.map(([k, v]) => `<tr><td style="border:1px solid #ddd;font-weight:bold">${esc(k)}</td><td style="border:1px solid #ddd">${esc(v)}</td></tr>`).join("") +
    `</table><p>Full record: Supabase → brand_submissions.</p>`;
  const chat =
    `*New brand for sale: ${p.brandName}*\n` +
    filled.filter(([k]) => k !== "Brand").map(([k, v]) => `${k}: ${v}`).join("\n");
  await Promise.allSettled([sendEmail(subject, html, String(p.email ?? "") || undefined), sendChat(chat)]);
}
