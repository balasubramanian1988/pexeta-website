import type { Metadata } from "next";
import Link from "next/link";
import { BarChart3, Filter, Handshake, Lock } from "lucide-react";
import InvestorForm from "@/components/InvestorForm";

export const metadata: Metadata = {
  title: "Brand Investor Tie-ups: Invest in Screened Marketplace Brands",
  description:
    "Angel investors, VCs, family offices and acquirers: partner with Pexeta to meet D2C and marketplace brands we have screened. Private, one-to-one introductions under NDA.",
  alternates: { canonical: "https://www.pexeta.in/brand-investor-tieups" },
};

const why = [
  { icon: Filter, title: "Screened brands", text: "Brands apply through our eligibility check: ₹50 lakh+ annual revenue, 1+ year of selling, trademark and GST in place." },
  { icon: BarChart3, title: "Operator's view", text: "We run Amazon, Flipkart and quick-commerce operations for brands every day, so our review looks at channels, margins, ratings and inventory." },
  { icon: Lock, title: "Private introductions", text: "No public listings. Brand details are shared one-to-one, only with the brand's consent and under an NDA." },
  { icon: Handshake, title: "Matched to your focus", text: "Tell us your ticket size, sectors and deal type. We introduce only brands that fit." },
];

export default function InvestorTieupsPage() {
  return (
    <>
      <section className="border-b border-border bg-slate-50 py-16">
        <div className="container-px mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-amber-dark">Brand investor tie-ups</p>
            <h1 className="mt-3 font-heading text-4xl font-extrabold text-slate-950 md:text-5xl">
              Invest in marketplace brands we know from the inside
            </h1>
            <p className="mt-5 text-lg text-slate-600">
              Pexeta partners with angel investors, venture capital funds, family offices and acquirers who back D2C and marketplace brands.
              Register your focus and we will introduce you to screened brands that match it.
            </p>
            <p className="mt-6 text-sm text-slate-600">
              Are you a founder? <Link href="/sell-your-brand" className="font-semibold text-slate-950 underline">Check if your brand is eligible</Link>.
              Background reading: <Link href="/whitepapers/post-aggregator-era-brand-roll-up-2-india-2026" className="font-semibold text-slate-950 underline">the post-aggregator era and Brand Roll-up 2.0 in India</Link>.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-white p-7 shadow-sm">
            <InvestorForm />
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-px mx-auto max-w-6xl">
          <h2 className="font-heading text-3xl font-bold text-slate-950">Why partner with Pexeta</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-4">
            {why.map((w) => (
              <div key={w.title} className="rounded-xl border border-border p-6">
                <w.icon className="text-amber-dark" size={24} />
                <h3 className="mt-3 font-semibold text-slate-950">{w.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{w.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 max-w-3xl text-xs text-slate-500">
            Pexeta does not publicly offer or advertise any brand's shares. Introductions are private and one-to-one, and any investment is
            decided and documented directly between the investor and the brand.
          </p>
        </div>
      </section>
    </>
  );
}
