import type { Metadata } from "next";
import Link from "next/link";
import { FileSearch, Handshake, Lock, ShieldCheck, ClipboardCheck, Users } from "lucide-react";
import SellBrandForm from "@/components/SellBrandForm";

export const metadata: Metadata = {
  title: "Sell Your Brand: Connect with Acquirers and Investors",
  description:
    "Thinking of selling your D2C or marketplace brand, or raising from a strategic investor? Check eligibility in a minute and share your brand profile with Pexeta. We screen brands and introduce eligible ones to partner acquirers and investors.",
  alternates: { canonical: "https://www.pexeta.in/sell-your-brand" },
};

const steps = [
  { icon: ClipboardCheck, title: "Eligibility check", text: "Five questions on revenue, years of selling, trademark and GST. Takes under a minute." },
  { icon: FileSearch, title: "Brand profile", text: "Share the basics: channels, category, profitability and what kind of deal you are open to." },
  { icon: Lock, title: "Review and NDA", text: "Our team reviews your profile and calls you within 3 business days. Detailed financials only after an NDA." },
  { icon: Handshake, title: "Introductions", text: "With your written consent, we introduce your brand to partner acquirers and investors that fit." },
];

const review = [
  "Revenue trend over the last 12–24 months",
  "Channel mix: marketplaces, quick commerce, own website, offline",
  "Gross margin and contribution margin per unit",
  "Ratings, reviews and return rates",
  "Inventory health and supply-chain set-up",
  "Trademark, GST and compliance documents",
];

const faqs = [
  { q: "Who can apply?", a: "Brands with at least ₹50 lakh in annual revenue, at least 1 year of selling, a registered or applied-for trademark and GST registration. The founder or an authorised person must submit." },
  { q: "Who are the buyers?", a: "Partner acquirers and investors, such as brand aggregators, funds and strategic companies. Pexeta screens brands and makes introductions; we do not buy brands ourselves." },
  { q: "Is my information kept confidential?", a: "Yes. Your profile is reviewed by the Pexeta team only. Nothing is shared with any buyer without your written consent, and detailed financials are requested only after an NDA." },
  { q: "What kind of deals are possible?", a: "Full sale, majority stake, minority stake or investment. Tell us what you are open to in the form." },
  { q: "My brand isn't eligible yet. What now?", a: "Pexeta's growth team can help you build revenue and readiness across Amazon, Flipkart and quick commerce. Request a free audit from our contact page." },
];

export default function SellYourBrandPage() {
  return (
    <>
      <section className="border-b border-border bg-slate-50 py-16">
        <div className="container-px mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-amber-dark">Sell your brand</p>
            <h1 className="mt-3 font-heading text-4xl font-extrabold text-slate-950 md:text-5xl">
              Thinking of selling your brand, or bringing in an investor?
            </h1>
            <p className="mt-5 text-lg text-slate-600">
              Pexeta screens D2C and marketplace brands and introduces eligible ones to partner acquirers and investors.
              Check your eligibility in a minute, then share your profile in confidence.
            </p>
            <div className="mt-6 flex items-center gap-2 text-sm text-slate-700">
              <ShieldCheck size={18} className="text-emerald" /> Nothing is shared with any buyer without your written consent.
            </div>
            <p className="mt-6 text-sm text-slate-600">
              Background reading: our white paper on{" "}
              <Link href="/whitepapers/post-aggregator-era-brand-roll-up-2-india-2026" className="font-semibold text-slate-950 underline">
                the post-aggregator era and Brand Roll-up 2.0 in India
              </Link>.
            </p>
            <p className="mt-2 text-sm text-slate-600">
              Are you an investor or acquirer?{" "}
              <Link href="/brand-investor-tieups" className="font-semibold text-slate-950 underline">Partner with Pexeta</Link>.
            </p>
          </div>
          <div id="apply" className="rounded-xl border border-border bg-white p-7 shadow-sm">
            <SellBrandForm />
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-px mx-auto max-w-6xl">
          <h2 className="font-heading text-3xl font-bold text-slate-950">How it works</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-4">
            {steps.map((st, i) => (
              <div key={st.title} className="rounded-xl border border-border p-6">
                <st.icon className="text-amber-dark" size={24} />
                <p className="mt-3 text-xs font-semibold text-slate-500">Step {i + 1}</p>
                <h3 className="mt-1 font-semibold text-slate-950">{st.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{st.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-slate-50 py-16">
        <div className="container-px mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
          <div>
            <Users className="text-amber-dark" size={26} />
            <h2 className="mt-3 font-heading text-3xl font-bold text-slate-950">What we review</h2>
            <p className="mt-3 text-slate-600">
              We run operations for marketplace brands every day, so we look at a brand the way a buyer will.
              These are the areas we review before any introduction.
            </p>
          </div>
          <ul className="space-y-3">
            {review.map((r) => (
              <li key={r} className="flex gap-3 rounded-lg border border-border bg-white p-4 text-sm text-slate-800">
                <ClipboardCheck size={18} className="mt-0.5 flex-shrink-0 text-emerald" /> {r}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16">
        <div className="container-px mx-auto max-w-3xl">
          <h2 className="font-heading text-3xl font-bold text-slate-950">Questions</h2>
          <div className="mt-6 divide-y divide-border border-y border-border">
            {faqs.map((f) => (
              <details key={f.q} className="group py-4">
                <summary className="cursor-pointer font-semibold text-slate-950">{f.q}</summary>
                <p className="mt-2 text-sm text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
          <div className="mt-10 text-center">
            <a href="#apply" className="rounded-md bg-amber px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-amber-dark hover:text-white">
              Check your eligibility
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
