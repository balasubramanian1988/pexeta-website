import type { Metadata } from "next";
import { Rocket, Users, TrendingUp, Handshake, Mail, MapPin, Clock, IndianRupee, GraduationCap } from "lucide-react";

export const metadata: Metadata = {
  title: "Careers: Account Manager, E-commerce, Business Development and HR jobs in Chennai",
  description:
    "Pexeta is hiring an Account Manager (1 to 2 years' experience, ₹25,000 a month take-home) and E-commerce, Business Development and HR Executives (₹15,000 a month take-home, freshers welcome) at our Selaiyur office, Chennai.",
  alternates: { canonical: "/careers" },
};

const APPLY_EMAIL = "bala@pexeta.in";

type Opening = {
  id: string;
  title: string;
  summary: string;
  pay: string;
  salary: { min: number; max: number };
  freshers: boolean;
  experience?: string;
  duties: string[];
  skills: string[];
};

const openings: Opening[] = [
  {
    id: "account-manager",
    title: "Account Manager",
    summary:
      "Own the relationship with our client brands: understand their goals, plan the work on their marketplace accounts, and keep them updated on results.",
    pay: "₹25,000 a month take-home",
    salary: { min: 25000, max: 25000 },
    freshers: false,
    experience: "1 to 2 years of experience",
    duties: [
      "Be the main point of contact for a set of client brands, by call, email and WhatsApp",
      "Understand each brand's products, targets and priorities",
      "Plan monthly work on their Amazon, Flipkart and quick commerce accounts with our executives",
      "Share weekly and monthly reports on sales, ads and account health, and explain the numbers",
      "Raise issues early and follow them through to a fix",
    ],
    skills: [
      "Clear, confident communication with business owners",
      "Understanding of online marketplaces such as Amazon and Flipkart",
      "Comfort with Excel or Google Sheets and reading sales reports",
      "Organised, with good follow-up habits",
    ],
  },
  {
    id: "ecommerce-executive",
    title: "E-commerce Executive",
    summary:
      "Run day-to-day work on our clients' seller accounts on Amazon, Flipkart and other marketplaces.",
    pay: "₹15,000 a month take-home",
    salary: { min: 15000, max: 15000 },
    freshers: true,
    duties: [
      "Upload and update product listings: titles, images, prices and stock",
      "Track orders, returns and stock levels, and flag problems early",
      "Raise and follow up on seller support cases",
      "Prepare weekly sales and stock reports in Excel or Google Sheets",
      "Help the account manager with offers, sale events and ads",
    ],
    skills: [
      "Basic Excel or Google Sheets",
      "Good written and spoken English",
      "Attention to detail and interest in online selling",
    ],
  },
  {
    id: "business-development-executive",
    title: "Business Development Executive",
    summary:
      "Find brands and sellers who need help growing online, and bring them to Pexeta.",
    pay: "₹15,000 a month take-home, plus incentives",
    salary: { min: 15000, max: 15000 },
    freshers: true,
    duties: [
      "Find and reach out to brands and sellers by phone, email, LinkedIn and WhatsApp",
      "Set up meetings and calls between prospects and our team",
      "Follow up on proposals until a decision is made",
      "Keep the lead and proposal tracker up to date",
      "Join client meetings and take notes on what each brand needs",
    ],
    skills: [
      "Confident on calls and in meetings",
      "Good written and spoken English",
      "Organised follow-up habits",
    ],
  },
  {
    id: "hr-executive",
    title: "HR Executive",
    summary: "Handle hiring and day-to-day people work for our growing team.",
    pay: "₹15,000 a month take-home",
    salary: { min: 15000, max: 15000 },
    freshers: true,
    duties: [
      "Post job openings, screen applications and schedule interviews",
      "Handle onboarding paperwork for new joiners",
      "Keep attendance and leave records",
      "Prepare monthly payroll inputs",
      "Plan team activities and help new joiners settle in",
    ],
    skills: [
      "Good written and spoken English",
      "Basic Excel or Google Sheets",
      "Organised and good with people",
    ],
  },
];

const commonTerms = [
  { icon: MapPin, label: "Location", value: "Our Selaiyur office, Chennai (work from office only, no remote work)" },
  { icon: Clock, label: "Hours", value: "Monday to Friday, 10:00 am to 5:30 pm" },
  { icon: GraduationCap, label: "Experience", value: "Freshers can apply for the executive roles" },
  { icon: IndianRupee, label: "Type", value: "Full-time" },
];

function jobPostingLd(o: Opening) {
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: o.title,
    description: `<p>${o.summary}</p><p><b>What you will do:</b></p><ul>${o.duties
      .map((d) => `<li>${d}</li>`)
      .join("")}</ul><p><b>What we look for:</b></p><ul>${o.skills
      .map((d) => `<li>${d}</li>`)
      .join("")}</ul><p>Pay: ${o.pay}. Work from our Selaiyur office, Chennai, Monday to Friday, 10:00 am to 5:30 pm.${o.freshers ? " Freshers can apply." : o.experience ? ` Needs ${o.experience}.` : ""} Email your CV to ${APPLY_EMAIL}.</p>`,
    identifier: { "@type": "PropertyValue", name: "Pexeta", value: o.id },
    datePosted: "2026-12-16",
    employmentType: "FULL_TIME",
    hiringOrganization: {
      "@type": "Organization",
      name: "Pexeta Analytics Solutions",
      sameAs: "https://www.pexeta.in",
      logo: "https://www.pexeta.in/pexeta-logo.png",
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        streetAddress: "No. 1, Kaspapuram Main Road, Kaspapuram",
        addressLocality: "Chennai",
        addressRegion: "Tamil Nadu",
        postalCode: "600126",
        addressCountry: "IN",
      },
    },
    baseSalary: {
      "@type": "MonetaryAmount",
      currency: "INR",
      value:
        o.salary.min === o.salary.max
          ? { "@type": "QuantitativeValue", value: o.salary.min, unitText: "MONTH" }
          : { "@type": "QuantitativeValue", minValue: o.salary.min, maxValue: o.salary.max, unitText: "MONTH" },
    },
    experienceRequirements: o.freshers
      ? "no requirements"
      : { "@type": "OccupationalExperienceRequirements", monthsOfExperience: 12 },
    directApply: false,
  };
}

const whyJoin = [
  {
    icon: Rocket,
    title: "Real brands, real impact",
    body: "You're not managing dummy accounts — every listing, campaign, and report you touch moves an actual client's revenue.",
  },
  {
    icon: TrendingUp,
    title: "Fast learning curve",
    body: "Exposure across Amazon, Flipkart, Myntra, FirstCry, and quick commerce means you build a genuinely broad e-commerce skill set, fast.",
  },
  {
    icon: Users,
    title: "Small team, real ownership",
    body: "We're a growth-stage agency, not a large corporate — your work is visible, and so is your impact.",
  },
  {
    icon: Handshake,
    title: "Direct, no-fluff culture",
    body: "We report honestly to clients and to each other. If something isn't working, we say so and fix it.",
  },
];

const hiringAreas = [
  "Account Management",
  "Advertising & PPC",
  "Client Servicing",
  "Operations & Catalog Management",
];

export default function CareersPage() {
  return (
    <>
      <section className="border-b border-border bg-ice py-16">
        <div className="container-px mx-auto max-w-4xl">
          <h1 className="font-heading text-4xl font-extrabold text-slate-950">Careers at Pexeta</h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-600">
            We&apos;re a growing omnichannel e-commerce team at Selaiyur, Chennai,
            managing ₹5 Cr+ in monthly revenue for 40+ brands. If you want
            to work close to real client outcomes, we&apos;d like to hear from you.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container-px mx-auto max-w-4xl">
          <h2 className="font-heading text-2xl font-bold text-slate-950">Current openings</h2>
          <p className="mt-3 max-w-2xl text-slate-600">
            We have four full-time openings at our Selaiyur office in Chennai.
            Freshers are welcome for the executive roles.
          </p>

          <dl className="mt-6 grid gap-3 rounded-xl border border-border bg-ice p-5 sm:grid-cols-2">
            {commonTerms.map((t) => (
              <div key={t.label} className="flex items-start gap-3">
                <t.icon className="mt-0.5 shrink-0 text-blue" size={18} />
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">{t.label}</dt>
                  <dd className="text-sm text-slate-800">{t.value}</dd>
                </div>
              </div>
            ))}
          </dl>

          <div className="mt-8 space-y-6">
            {openings.map((o) => (
              <article key={o.id} id={o.id} className="scroll-mt-24 rounded-xl border border-border p-6">
                <script
                  type="application/ld+json"
                  dangerouslySetInnerHTML={{ __html: JSON.stringify(jobPostingLd(o)) }}
                />
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <h3 className="font-heading text-xl font-bold text-slate-950">{o.title}</h3>
                  <span className="rounded-full bg-amber/20 px-3 py-1 text-sm font-semibold text-slate-900">{o.pay}</span>
                </div>
                <p className="mt-2 text-slate-600">{o.summary}</p>
                {o.experience && <p className="mt-1 text-sm font-semibold text-slate-800">Experience: {o.experience}</p>}
                <div className="mt-5 grid gap-6 sm:grid-cols-2">
                  <div>
                    <h4 className="text-sm font-semibold text-slate-950">What you will do</h4>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">
                      {o.duties.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-950">What we look for</h4>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">
                      {o.skills.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <a
                  href={`mailto:${APPLY_EMAIL}?subject=${encodeURIComponent(`Application - ${o.title}`)}`}
                  className="mt-6 inline-flex items-center gap-2 rounded-md bg-amber px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-amber-dark hover:text-white"
                >
                  <Mail size={16} />
                  Apply for this role
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border py-16">
        <div className="container-px mx-auto max-w-4xl">
          <h2 className="font-heading text-2xl font-bold text-slate-950">Why work here</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {whyJoin.map((w) => (
              <div key={w.title} className="rounded-xl border border-border p-6">
                <w.icon className="text-blue" size={24} />
                <h3 className="mt-3 font-heading text-base font-bold text-slate-950">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{w.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-ice py-16">
        <div className="container-px mx-auto max-w-4xl">
          <h2 className="font-heading text-2xl font-bold text-slate-950">Where you could fit in</h2>
          <p className="mt-3 max-w-2xl text-slate-600">
            We don&apos;t always have every role open, but we&apos;re
            consistently growing across these areas:
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {hiringAreas.map((a) => (
              <span key={a} className="rounded-full border border-border bg-white px-4 py-2 text-sm font-medium text-slate-800">
                {a}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 text-center">
        <div className="container-px mx-auto max-w-2xl">
          <h2 className="font-heading text-2xl font-bold text-slate-950">Interested in joining?</h2>
          <p className="mt-3 text-slate-600">
            Email your CV to {APPLY_EMAIL} with the role name in the subject
            line, and a few lines about yourself. We read every application.
          </p>
          <a
            href={`mailto:${APPLY_EMAIL}?subject=${encodeURIComponent("Application - Pexeta Careers")}`}
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-amber px-6 py-3.5 text-sm font-semibold text-slate-950 hover:bg-amber-dark hover:text-white"
          >
            <Mail size={18} />
            Email {APPLY_EMAIL}
          </a>
        </div>
      </section>
    </>
  );
}
