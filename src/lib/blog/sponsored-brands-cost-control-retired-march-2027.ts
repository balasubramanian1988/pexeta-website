import type { BlogPost } from "./types";

export const sponsoredBrandsCostControlRetiredMarch2027: BlogPost = {
  slug: "sponsored-brands-cost-control-retired-march-2027",
  title: "Amazon Is Retiring Sponsored Brands Cost Control on 1 March 2027: What Changes",
  titleTag: "Sponsored Brands Cost Control Ends 1 March 2027: What Advertisers Should Do",
  metaDescription:
    "Amazon Ads will retire Cost Control for Sponsored Brands campaigns on the 'Drive page visits' goal on 1 March 2027. Each target keeps the last bid Cost Control set, and you manage costs through bids, budgets and targeting. What changes and what to review before then.",
  excerpt:
    "Cost Control let Amazon move your Sponsored Brands bids to hold a target average CPC. From 1 March 2027 it goes away, and the last automated bid becomes your bid. Here's what that means and what to check before the switch.",
  category: "Amazon Ads",
  author: "Pexeta Team",
  datePublished: "2026-12-23",
  dateModified: "2026-12-23",
  readMinutes: 5,
  keywords: [
    "sponsored brands cost control",
    "amazon cost control retired",
    "amazon ads cost control march 2027",
    "sponsored brands drive page visits",
    "target average cpc amazon",
    "sponsored brands video store spotlight bids",
  ],
  verifyNote:
    "Sources: Amazon Ads email to advertisers 'Cost Control changes on 1 March 2027' dated 21 Dec 2026 (forwarded to Bala 23 Dec 2026 by a client; client not named on page) — SB video and Store Spotlight under 'Drive page visits'; through 28 Feb active; opt-out keeps last bid; from 1 Mar auto-removed, not available in campaign builder, campaigns keep running, no target average CPC; recommendations (review, Targeting tab or API, daily budget). Public: Amazon Ads help page 'Understand Cost controls for sponsored ads' updated 15 Dec 2026 (via Relevant Audience 17 Dec 2026 and PPC Land; MediaPost: US, UK, Germany pages); while on, bids can't be edited manually and suggested bids unavailable; target is an average, not a maximum (Relevant Audience). Launch 8 Aug 2024, 'Drive page visits' only (Amazon Ads launch announcement). Not stated by Amazon: a reason or replacement — so not stated here.",
  body: [
    { kind: "quote", text: "**In short:** Amazon Ads is retiring **Cost Control** for Sponsored Brands campaigns that use the **\"Drive page visits\"** goal, which includes Sponsored Brands video and Store Spotlight campaigns. It stays active **until 28 February 2027**. From **1 March 2027**, it's removed automatically, each target **keeps the last bid Cost Control set**, and you manage costs through **bids, budgets and targeting**." },

    { kind: "h2", text: "What Cost Control did" },
    { kind: "p", text: "Amazon launched Cost Control for Sponsored Brands on **8 August 2024**, for the \"Drive page visits\" campaign goal only. You set a **target average cost per click (CPC)**, and Amazon adjusted bids to keep spend near it. The target was an average, not a maximum." },
    { kind: "p", text: "While Cost Control is on, you **can't edit bids manually**, and suggested bids aren't available." },

    { kind: "h2", text: "Key dates" },
    { kind: "table", headers: ["When", "What happens"], rows: [
      ["Until 28 February 2027", "Cost Control keeps running with your current settings. You can change the target average CPC or opt out. If you opt out, each target keeps the bid last set by Cost Control."],
      ["From 1 March 2027", "Cost Control is removed from affected campaigns and isn't offered for new campaigns in campaign builder. Campaigns keep running, and each target keeps the last bid Cost Control set. You can no longer set a target average CPC."],
    ] },
    { kind: "p", text: "Opting out early and waiting for 1 March end in the same place: the bids in force at that moment become your bids. Amazon's help page states the 1 March 2027 date on its US, UK and German sites." },

    { kind: "h2", text: "Why it matters" },
    { kind: "ul", items: [
      "**Bids stop moving on their own.** After 1 March, nothing adjusts them toward a CPC target; the last automated bid stays until you change it.",
      "**Those bids may not suit you.** They were set to hold an average CPC, not to hit your ACOS or sales goals.",
      "**Budgets become the main brake.** Amazon recommends using the daily campaign budget to manage overall spend.",
    ] },

    { kind: "h2", text: "What to do before 1 March 2027" },
    { kind: "ol", items: [
      "**List your affected campaigns:** Sponsored Brands campaigns on the \"Drive page visits\" goal with Cost Control on, including video and Store Spotlight.",
      "**Note the current bid on each target** and compare it with that target's CPC, conversion rate and ACOS.",
      "**Decide when to switch.** Opting out now lets you start managing bids yourself before the cut-off; staying on keeps automated bids until 1 March.",
      "**Set bids by target.** Change keyword or product bids in the **Targeting tab** in Campaign Management, or through the **Amazon Ads API**.",
      "**Check daily budgets** so each campaign's spend has a ceiling.",
      "**Review again after 1 March** to catch targets whose inherited bid is too high or too low.",
    ] },
    { kind: "p", text: "If you're deciding which formats to run, see [Sponsored Products vs Sponsored Brands vs Sponsored Display](/blog/amazon-sponsored-products-brands-display-guide). To control spend by hour of day, read our [dayparting guide](/blog/amazon-ads-dayparting-india)." },

    { kind: "faq", items: [
      { q: "When is Amazon retiring Sponsored Brands Cost Control?", a: "On 1 March 2027. It stays active until 28 February 2027." },
      { q: "Which campaigns are affected?", a: "Sponsored Brands campaigns that use Cost Control under the \"Drive page visits\" goal, including Sponsored Brands video and Store Spotlight campaigns." },
      { q: "What happens to my bids?", a: "Each target keeps the last bid set by Cost Control. You can then change bids yourself." },
      { q: "Will my campaigns stop?", a: "No. Amazon says existing campaigns keep running; no action is needed to keep them live." },
      { q: "Can I still set a target average CPC?", a: "Not after 1 March 2027. You manage costs through bids, budgets and targeting." },
    ] },

    { kind: "sources", items: [
      { title: "Amazon Ads: email to advertisers 'Cost Control changes on 1 March 2027' (21 Dec 2026)", url: "https://advertising.amazon.com/", note: "Sent to advertisers. Affected campaigns, key dates, opt-out behaviour and recommendations" },
      { title: "Amazon Ads launch announcement: Sponsored Brands optimization strategy with cost controls (8 Aug 2024)", url: "https://advertising.amazon.com/resources/whats-new/sponsored-brands-optimization-strategy-with-cost-controls", note: "'Drive page visits' goal; CPC rule" },
      { title: "Relevant Audience: Amazon ends Sponsored Brands cost controls on 1 March 2027 (17 Dec 2026)", url: "https://www.relevantaudience.com/ecommerce-marketing/amazon-sponsored-brands-cost-controls-deprecated-march-2027/", note: "Help page updated 15 Dec 2026; manual bids and suggested bids while on" },
      { title: "PPC Land: Amazon will drop its Sponsored Brands cost controls on March 1, 2027", url: "https://ppc.land/amazon-will-drop-its-sponsored-brands-cost-controls-on-march-1-2027/", note: "US, UK and German help pages" },
      { title: "MediaPost: Amazon discontinuing automated bidding feature", url: "https://www.mediapost.com/publications/article/420149/amazon-discontinuing-automated-bidding-feature.html", note: "Targeting tab or Amazon Ads API for bids" },
    ] },
  ],
};
