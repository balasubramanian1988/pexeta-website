import { NextRequest, NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase";
import { esc, sendChat, sendEmail } from "@/lib/notify";

export async function POST(req: NextRequest) {
  const p = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!p) return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  const required = ["name", "email", "phone", "investorType", "ticketSize"];
  if (required.some((k) => !String(p[k] ?? "").trim()) || p.consent !== true) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }
  const list = (v: unknown) => (Array.isArray(v) ? v.map(String) : []);

  const supabase = getSupabaseServerClient();
  if (!supabase) {
    console.warn("[investor-tieup] Supabase not configured. Payload:", p);
    return NextResponse.json({ ok: true, stored: false });
  }
  const { error } = await supabase.from("investor_tieups").insert({
    name: String(p.name),
    firm: p.firm ? String(p.firm) : null,
    email: String(p.email),
    phone: String(p.phone),
    website: p.website ? String(p.website) : null,
    investor_type: String(p.investorType),
    ticket_size: String(p.ticketSize),
    deal_interests: list(p.dealInterests),
    sectors: list(p.sectors),
    notes: p.notes ? String(p.notes) : null,
    details: p,
  });
  if (error) {
    console.error("[investor-tieup] Supabase insert failed:", error.message);
    return NextResponse.json({ error: "Failed to save" }, { status: 500 });
  }

  const rows: [string, string][] = [
    ["Name", String(p.name)], ["Firm", String(p.firm ?? "")], ["Email", String(p.email)], ["Phone", String(p.phone)],
    ["Website / LinkedIn", String(p.website ?? "")], ["Type", String(p.investorType)], ["Ticket size", String(p.ticketSize)],
    ["Interested in", list(p.dealInterests).join(", ")], ["Sectors", list(p.sectors).join(", ")], ["Notes", String(p.notes ?? "")],
  ].filter(([, v]) => v.trim()) as [string, string][];
  const who = p.firm ? `${p.name} (${p.firm})` : String(p.name);
  await Promise.allSettled([
    sendEmail(
      `New investor tie-up: ${who}, ${p.investorType}`,
      `<p>A new investor registered on <a href="https://www.pexeta.in/brand-investor-tieups">pexeta.in/brand-investor-tieups</a>.</p>` +
        `<table cellpadding="6" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">` +
        rows.map(([k, v]) => `<tr><td style="border:1px solid #ddd;font-weight:bold">${esc(k)}</td><td style="border:1px solid #ddd">${esc(v)}</td></tr>`).join("") +
        `</table><p>Full record: Supabase → investor_tieups.</p>`,
      String(p.email),
    ),
    sendChat(`*New investor tie-up: ${who}*\n` + rows.filter(([k]) => k !== "Name" && k !== "Firm").map(([k, v]) => `${k}: ${v}`).join("\n")),
  ]);
  return NextResponse.json({ ok: true, stored: true });
}
