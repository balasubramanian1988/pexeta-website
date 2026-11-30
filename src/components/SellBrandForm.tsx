"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, XCircle } from "lucide-react";
import { trackLead } from "@/lib/track";
import {
  CHANNELS, DEAL_TYPES, PROFITABILITY, REVENUE_BANDS, TRADEMARK, YEARS_SELLING,
  screeningProblems, type Screening,
} from "@/lib/sell-brand";

type Step = "screen" | "not-eligible" | "profile" | "submitting" | "done" | "error";

const field = "mt-1 w-full rounded-md border border-border px-3 py-2 text-sm focus:border-slate-900 focus:outline-none";
const label = "text-sm font-medium text-slate-800";

function Radio({ name, value, current, onChange, children }: { name: string; value: string; current: string; onChange: (v: string) => void; children: React.ReactNode }) {
  const active = current === value;
  return (
    <label className={`flex cursor-pointer items-center gap-2 rounded-md border px-3 py-2 text-sm ${active ? "border-slate-900 bg-slate-50 font-medium" : "border-border"}`}>
      <input type="radio" name={name} value={value} checked={active} onChange={() => onChange(value)} className="accent-slate-900" />
      {children}
    </label>
  );
}

export default function SellBrandForm() {
  const [step, setStep] = useState<Step>("screen");
  const [s, setS] = useState<Screening>({ revenue: "", years: "", trademark: "", gst: "", authorised: "" });
  const [problems, setProblems] = useState<string[]>([]);
  const [channels, setChannels] = useState<string[]>([]);

  const screeningComplete = s.revenue && s.years && s.trademark && s.gst && s.authorised;

  function checkEligibility(e: React.FormEvent) {
    e.preventDefault();
    const p = screeningProblems(s);
    setProblems(p);
    setStep(p.length ? "not-eligible" : "profile");
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    const v = (n: string) => (f.elements.namedItem(n) as HTMLInputElement | null)?.value ?? "";
    const profile = {
      founderName: v("founderName"), email: v("email"), whatsapp: v("whatsapp"),
      brandName: v("brandName"), website: v("website"), category: v("category"),
      channels, profitability: v("profitability"), dealType: v("dealType"),
      expectedValue: v("expectedValue"), notes: v("notes"),
      consent: (f.elements.namedItem("consent") as HTMLInputElement).checked,
    };
    setStep("submitting");
    try {
      const res = await fetch("/api/sell-your-brand", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ screening: s, profile }),
      });
      if (!res.ok) throw new Error("failed");
      trackLead({ form: "sell_your_brand", revenue_band: s.revenue });
      setStep("done");
    } catch {
      setStep("error");
    }
  }

  if (step === "done") {
    return (
      <div className="rounded-lg border border-emerald/30 bg-emerald/5 p-6 text-center">
        <CheckCircle2 className="mx-auto text-emerald" size={28} />
        <p className="mt-2 font-semibold text-slate-950">Profile received.</p>
        <p className="mt-1 text-sm text-slate-600">
          Our team will review it and contact you within 3 business days. Nothing is shared with any buyer without your written consent.
        </p>
      </div>
    );
  }

  if (step === "not-eligible") {
    return (
      <div className="rounded-lg border border-border p-6">
        <XCircle className="text-slate-400" size={26} />
        <p className="mt-2 font-semibold text-slate-950">Not eligible yet</p>
        <p className="mt-1 text-sm text-slate-600">To apply, a brand needs:</p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
          {problems.map((p) => <li key={p}>{p}</li>)}
        </ul>
        <p className="mt-4 text-sm text-slate-600">
          We can help you get there. Pexeta manages growth on Amazon, Flipkart and quick commerce for brands like yours.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/contact" className="rounded-md bg-amber px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-amber-dark hover:text-white">Get a free growth audit</Link>
          <button onClick={() => setStep("screen")} className="rounded-md border border-border px-4 py-2.5 text-sm font-semibold text-slate-800">Change my answers</button>
        </div>
      </div>
    );
  }

  if (step === "screen") {
    return (
      <form onSubmit={checkEligibility} className="space-y-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Step 1 of 2 · Eligibility check</p>
          <p className="mt-1 text-sm text-slate-600">Five quick questions. Takes under a minute.</p>
        </div>
        <fieldset>
          <legend className={label}>Annual revenue, last 12 months (all channels)</legend>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {REVENUE_BANDS.map((o) => <Radio key={o.value} name="revenue" value={o.value} current={s.revenue} onChange={(v) => setS({ ...s, revenue: v })}>{o.label}</Radio>)}
          </div>
        </fieldset>
        <fieldset>
          <legend className={label}>How long has the brand been selling?</legend>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {YEARS_SELLING.map((o) => <Radio key={o.value} name="years" value={o.value} current={s.years} onChange={(v) => setS({ ...s, years: v })}>{o.label}</Radio>)}
          </div>
        </fieldset>
        <fieldset>
          <legend className={label}>Brand trademark</legend>
          <div className="mt-2 grid gap-2 sm:grid-cols-3">
            {TRADEMARK.map((o) => <Radio key={o.value} name="trademark" value={o.value} current={s.trademark} onChange={(v) => setS({ ...s, trademark: v })}>{o.label}</Radio>)}
          </div>
        </fieldset>
        <fieldset>
          <legend className={label}>Is the business GST registered?</legend>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <Radio name="gst" value="yes" current={s.gst} onChange={() => setS({ ...s, gst: "yes" })}>Yes</Radio>
            <Radio name="gst" value="no" current={s.gst} onChange={() => setS({ ...s, gst: "no" })}>No</Radio>
          </div>
        </fieldset>
        <fieldset>
          <legend className={label}>Are you the founder or authorised to discuss a sale?</legend>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <Radio name="authorised" value="yes" current={s.authorised} onChange={() => setS({ ...s, authorised: "yes" })}>Yes</Radio>
            <Radio name="authorised" value="no" current={s.authorised} onChange={() => setS({ ...s, authorised: "no" })}>No</Radio>
          </div>
        </fieldset>
        <button disabled={!screeningComplete} className="w-full rounded-md bg-slate-950 px-4 py-3 text-sm font-semibold text-white disabled:opacity-40">
          Check eligibility
        </button>
      </form>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-emerald">Eligible · Step 2 of 2 · Brand profile</p>
        <p className="mt-1 text-sm text-slate-600">Share the basics. We ask for detailed financials only after signing an NDA.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block"><span className={label}>Your name *</span><input name="founderName" required className={field} /></label>
        <label className="block"><span className={label}>Email *</span><input name="email" type="email" required className={field} /></label>
        <label className="block"><span className={label}>WhatsApp number *</span><input name="whatsapp" type="tel" required className={field} /></label>
        <label className="block"><span className={label}>Brand name *</span><input name="brandName" required className={field} /></label>
        <label className="block"><span className={label}>Website or store link</span><input name="website" className={field} placeholder="https://" /></label>
        <label className="block"><span className={label}>Category *</span><input name="category" required className={field} placeholder="e.g. Kitchenware, Personal care" /></label>
      </div>
      <fieldset>
        <legend className={label}>Where do you sell?</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {CHANNELS.map((c) => {
            const on = channels.includes(c);
            return (
              <button type="button" key={c} onClick={() => setChannels(on ? channels.filter((x) => x !== c) : [...channels, c])}
                className={`rounded-full border px-3 py-1 text-xs ${on ? "border-slate-900 bg-slate-900 text-white" : "border-border text-slate-700"}`}>
                {c}
              </button>
            );
          })}
        </div>
      </fieldset>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block"><span className={label}>Profitability</span>
          <select name="profitability" className={field} defaultValue=""><option value="">Select</option>{PROFITABILITY.map((p) => <option key={p}>{p}</option>)}</select>
        </label>
        <label className="block"><span className={label}>What are you open to?</span>
          <select name="dealType" className={field} defaultValue=""><option value="">Select</option>{DEAL_TYPES.map((p) => <option key={p}>{p}</option>)}</select>
        </label>
      </div>
      <label className="block"><span className={label}>Expected valuation (optional)</span><input name="expectedValue" className={field} placeholder="e.g. ₹2–3 Cr, or 'open'" /></label>
      <label className="block"><span className={label}>Anything else we should know? (optional)</span><textarea name="notes" rows={3} className={field} placeholder="Why you're considering a sale, timelines, team, inventory" /></label>
      <label className="flex items-start gap-2 text-xs text-slate-600">
        <input type="checkbox" name="consent" required className="mt-0.5 accent-slate-900" />
        <span>I agree that Pexeta may contact me about this submission. My details will not be shared with any buyer without my written consent.</span>
      </label>
      {step === "error" && <p className="text-sm text-red-600">Something went wrong. Please try again or WhatsApp us.</p>}
      <div className="flex gap-3">
        <button type="button" onClick={() => setStep("screen")} className="rounded-md border border-border px-4 py-3 text-sm font-semibold text-slate-800">Back</button>
        <button disabled={step === "submitting"} className="flex-1 rounded-md bg-amber px-4 py-3 text-sm font-semibold text-slate-950 hover:bg-amber-dark hover:text-white disabled:opacity-50">
          {step === "submitting" ? "Submitting…" : "Submit brand profile"}
        </button>
      </div>
    </form>
  );
}
