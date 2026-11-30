// lib/sell-brand.ts: shared options and eligibility rules for the "Sell Your Brand" form.
// Used by the client form (to show the right next step) and the API (to re-check on the server).

export const REVENUE_BANDS = [
  { value: "under_50l", label: "Under ₹50 lakh" },
  { value: "50l_1cr", label: "₹50 lakh – ₹1 Cr" },
  { value: "1cr_5cr", label: "₹1 – 5 Cr" },
  { value: "5cr_25cr", label: "₹5 – 25 Cr" },
  { value: "25cr_plus", label: "₹25 Cr+" },
] as const;

export const YEARS_SELLING = [
  { value: "under_1", label: "Less than 1 year" },
  { value: "1_2", label: "1 – 2 years" },
  { value: "2_5", label: "2 – 5 years" },
  { value: "5_plus", label: "5+ years" },
] as const;

export const TRADEMARK = [
  { value: "registered", label: "Registered" },
  { value: "applied", label: "Applied, pending" },
  { value: "none", label: "No trademark" },
] as const;

export const PROFITABILITY = ["Profitable", "Around break-even", "Loss-making"] as const;
export const DEAL_TYPES = ["Full sale (100%)", "Majority stake", "Minority stake / investment", "Open to discussion"] as const;
export const CHANNELS = ["Amazon", "Flipkart", "Meesho", "Myntra", "FirstCry", "Nykaa", "Blinkit", "Zepto", "Instamart", "Own website (D2C)", "Offline / retail"] as const;

export type Screening = {
  revenue: string;
  years: string;
  trademark: string;
  gst: "yes" | "no" | "";
  authorised: "yes" | "no" | "";
};

/** Minimum bar: ₹50 L+ annual revenue, 1+ year selling, trademark registered or applied, GST registered, authorised to discuss a sale. */
export function screeningProblems(s: Screening): string[] {
  const problems: string[] = [];
  if (!s.revenue || s.revenue === "under_50l") problems.push("Annual revenue of at least ₹50 lakh");
  if (!s.years || s.years === "under_1") problems.push("At least 1 year of selling");
  if (!s.trademark || s.trademark === "none") problems.push("A registered or applied-for trademark");
  if (s.gst !== "yes") problems.push("GST registration");
  if (s.authorised !== "yes") problems.push("Authority to discuss a sale (founder or authorised person)");
  return problems;
}
