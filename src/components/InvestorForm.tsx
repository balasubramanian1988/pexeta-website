"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { trackLead } from "@/lib/track";
import { DEAL_INTERESTS, INVESTOR_TYPES, SECTORS, TICKET_SIZES } from "@/lib/investor";

const field = "mt-1 w-full rounded-md border border-border px-3 py-2 text-sm focus:border-slate-900 focus:outline-none";
const label = "text-sm font-medium text-slate-800";

function Chips({ options, value, onChange }: { options: readonly string[]; value: string[]; onChange: (v: string[]) => void }) {
  return (
    <div className="mt-2 flex flex-wrap gap-2">
      {options.map((o) => {
        const on = value.includes(o);
        return (
          <button type="button" key={o} onClick={() => onChange(on ? value.filter((x) => x !== o) : [...value, o])}
            className={`rounded-full border px-3 py-1 text-xs ${on ? "border-slate-900 bg-slate-900 text-white" : "border-border text-slate-700"}`}>
            {o}
          </button>
        );
      })}
    </div>
  );
}

export default function InvestorForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");
  const [deals, setDeals] = useState<string[]>([]);
  const [sectors, setSectors] = useState<string[]>([]);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    const v = (n: string) => (f.elements.namedItem(n) as HTMLInputElement | null)?.value ?? "";
    const data = {
      name: v("name"), firm: v("firm"), email: v("email"), phone: v("phone"), website: v("website"),
      investorType: v("investorType"), ticketSize: v("ticketSize"), dealInterests: deals, sectors,
      notes: v("notes"), consent: (f.elements.namedItem("consent") as HTMLInputElement).checked,
    };
    setStatus("submitting");
    try {
      const res = await fetch("/api/investor-tieup", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error("failed");
      trackLead({ form: "investor_tieup", investor_type: data.investorType });
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="rounded-lg border border-emerald/30 bg-emerald/5 p-6 text-center">
        <CheckCircle2 className="mx-auto text-emerald" size={28} />
        <p className="mt-2 font-semibold text-slate-950">Thank you, we've received your details.</p>
        <p className="mt-1 text-sm text-slate-600">Our team will contact you within 3 business days to understand your investment focus.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Register your investment interest</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block"><span className={label}>Your name *</span><input name="name" required className={field} /></label>
        <label className="block"><span className={label}>Firm / fund</span><input name="firm" className={field} placeholder="Leave blank if investing personally" /></label>
        <label className="block"><span className={label}>Email *</span><input name="email" type="email" required className={field} /></label>
        <label className="block"><span className={label}>Phone / WhatsApp *</span><input name="phone" type="tel" required className={field} /></label>
      </div>
      <label className="block"><span className={label}>Website or LinkedIn</span><input name="website" className={field} placeholder="https://" /></label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block"><span className={label}>Investor type *</span>
          <select name="investorType" required className={field} defaultValue=""><option value="" disabled>Select</option>{INVESTOR_TYPES.map((t) => <option key={t}>{t}</option>)}</select>
        </label>
        <label className="block"><span className={label}>Typical ticket size *</span>
          <select name="ticketSize" required className={field} defaultValue=""><option value="" disabled>Select</option>{TICKET_SIZES.map((t) => <option key={t}>{t}</option>)}</select>
        </label>
      </div>
      <fieldset><legend className={label}>Interested in</legend><Chips options={DEAL_INTERESTS} value={deals} onChange={setDeals} /></fieldset>
      <fieldset><legend className={label}>Sectors</legend><Chips options={SECTORS} value={sectors} onChange={setSectors} /></fieldset>
      <label className="block"><span className={label}>Anything else? (optional)</span><textarea name="notes" rows={3} className={field} placeholder="Revenue range you look for, stage, geography, portfolio" /></label>
      <label className="flex items-start gap-2 text-xs text-slate-600">
        <input type="checkbox" name="consent" required className="mt-0.5 accent-slate-900" />
        <span>I agree that Pexeta may contact me about investment opportunities. I understand brand details are shared only privately, with the brand's consent and under an NDA.</span>
      </label>
      {status === "error" && <p className="text-sm text-red-600">Something went wrong. Please try again or WhatsApp us.</p>}
      <button disabled={status === "submitting"} className="w-full rounded-md bg-amber px-4 py-3 text-sm font-semibold text-slate-950 hover:bg-amber-dark hover:text-white disabled:opacity-50">
        {status === "submitting" ? "Submitting…" : "Register as an investor partner"}
      </button>
    </form>
  );
}
