import type { WhitePaper } from "./types";

export const negativeKeywordsAsinTargetingAmazonAdsIndia: WhitePaper = {
  slug: "negative-keywords-asin-targeting-amazon-ads-india",
  title: "Negative Keywords and ASIN Targeting on Amazon Ads: How They Work and What They Do for a Campaign",
  subtitle:
    "How negative keywords and negative products stop spend on searches and pages that don't sell, how ASIN and category targeting put your ads on the product pages shoppers are comparing, what Amazon's own rules and limits are, what audit data says about wasted spend, and a step-by-step routine for Indian sellers.",
  titleTag: "Negative Keywords & ASIN Targeting on Amazon Ads (India) | Pexeta White Paper",
  metaDescription:
    "A sourced Pexeta white paper on Amazon Sponsored Products negative keywords (negative exact and phrase, limits, campaign vs ad group), negative product targeting, ASIN and category targeting with refinements, audit data on spend that never converts, a worked ACOS example and a weekly routine.",
  excerpt:
    "Most Amazon ad budgets leak through search terms and product pages that get clicks but no orders. Negative keywords and negative products close those leaks; ASIN and category targeting place your ads on the product pages shoppers are already comparing. This paper sets out Amazon's own rules, the audit evidence and a routine that works.",
  author: "Balasubramanian VA, Pexeta",
  datePublished: "2026-12-12",
  dateModified: "2026-12-12",
  readMinutes: 10,
  keywords: [
    "amazon negative keywords",
    "negative exact vs negative phrase",
    "amazon asin targeting",
    "amazon product targeting category refinements",
    "negative product targeting amazon",
    "amazon ppc wasted spend",
    "amazon ads india",
  ],
  body: [
    { kind: "h2", text: "Summary" },
    { kind: "ul", items: [
      "Amazon Sponsored Products offers three kinds of targeting: **automatic**, **manual** (keywords or products) and **negative**. Negative targeting tells Amazon where **not** to show your ads.",
      "**Negative keywords** come in two match types. **Negative phrase** blocks searches containing the phrase (up to 4 words); **negative exact** blocks the exact search (up to 10 words). Both have an 80-character limit and take effect after about **72 hours** (Amazon Ads India help).",
      "**Negative products** block your ads on specific ASINs or whole brands, at the ad group or campaign level, and take effect after about **96 hours**.",
      "**ASIN targeting** places your ad on chosen product detail pages and in related search results. **Category targeting** can be narrowed by brand, price range, star rating and Prime eligibility.",
      "Amazon says negative targeting can improve **click-through rate, cost per click and return on ad spend**, but publishes no figures. Independent audits put the share of search-term spend that never produces an order at **15% to 50%**, depending on the account and the auditor.",
      "The routine that works: read the **search term report** every week, wait for enough data (Amazon suggests **20 clicks**) before negating, move proven searches and ASINs into their own campaigns, and use negatives to keep campaigns from competing with each other.",
    ] },

    { kind: "h2", text: "1. Why targeting control matters" },
    { kind: "p", text: "A Sponsored Products keyword doesn't match only that keyword. Broad match can include the words in any order plus synonyms and related terms, and automatic campaigns let Amazon pick searches and product pages from your listing content. That reach is useful for discovery, but some of what it finds will never sell your product: accessories for your product, the wrong size or material, a competitor's brand name, or product pages your item isn't compatible with." },
    { kind: "p", text: "How much of the budget goes there? Amazon doesn't publish a figure. Agencies and tool makers that audit accounts report a wide range:" },
    { kind: "table", headers: ["Source", "What they report"], rows: [
      ["Ad Badger (76 accounts audited, May to October 2026)", "Median account: half of search-term spend went to searches with no orders; in 85% of accounts, at least 30%"],
      ["VendLab (own client audits)", "Typically 30% to 40% of Sponsored Products spend on search terms that never earned an order"],
      ["Epsilon Ads (accounts taken over)", "15% to 35% of spend on search terms with no sale in the reporting window; accounts with mostly exact match and a maintained negative list sit at the low end"],
    ] },
    { kind: "p", text: "These are audits of accounts that came to those firms, often because results were poor, so they are not a random sample. But they agree on the direction: unmanaged accounts carry a large share of spend that has produced no orders." },

    { kind: "h2", text: "2. How negative keywords work" },
    { kind: "table", headers: ["", "Negative phrase", "Negative exact"], rows: [
      ["What it blocks", "Searches that contain the complete phrase, or close variations", "Searches that match the phrase exactly, or close variations"],
      ["Maximum length", "4 words", "10 words"],
      ["Character limit", "80", "80"],
      ["Example: negating \"steel bottle\"", "Blocks \"steel bottle 1 litre\" and \"kids steel bottle\"", "Blocks only \"steel bottle\""],
    ] },
    { kind: "ul", items: [
      "There is **no negative broad** match type.",
      "A negative keyword's match type **can't be changed** after it is added; delete it and add it again.",
      "Negatives can be added when you create a campaign, later at the **campaign level**, or at the **ad group level**, and in bulk through Bulk Operations.",
      "They work in Sponsored Products automatic, keyword and product-targeting campaigns, and in Sponsored Brands keyword campaigns.",
      "Amazon India's help page says negative keywords take effect after a **72-hour** buffer.",
    ] },
    { kind: "p", text: "Negative keywords affect only paid placements. They don't change where your product appears in unpaid (organic) search results." },

    { kind: "h2", text: "3. How ASIN and category targeting work" },
    { kind: "p", text: "Product targeting lets you choose **where** your ad appears by product rather than by search words. You can target:" },
    { kind: "ul", items: [
      "**Individual products (ASINs):** your ad becomes eligible on those products' detail pages and in related shopping results.",
      "**Categories:** every product in a category, narrowed by **refinements** such as brand, price range, star rating and Prime shipping eligibility.",
      "**Automatic targeting groups:** in auto campaigns, Amazon already targets **substitutes** (pages of similar products) and **complements** (pages of products that go with yours), alongside close-match and loose-match searches.",
    ] },
    { kind: "p", text: "Most product-targeting impressions land on product pages, not in search. In a test Perpetua ran with one seller's campaigns, the share of ad impressions on product detail pages was **84.9% for ASIN targeting**, **91.6% for brand targeting** and **91.7% for category targeting**. That is one seller's data, but it shows why product targeting behaves differently from keywords: it reaches shoppers who are already looking at a specific product." },
    { kind: "h3", text: "Three common uses" },
    { kind: "ul", items: [
      "**Competitor pages (conquesting):** appear on competing products where you have an advantage, for example a better rating or a lower price, using category refinements to pick them.",
      "**Your own pages (defence):** target your own ASINs so that the ad slots on your product pages show your other products instead of a competitor's.",
      "**Complements (cross-sell):** appear on pages of products that are used with yours, such as a cover on the page of the phone it fits.",
    ] },

    { kind: "h2", text: "4. Negative product targeting" },
    { kind: "p", text: "Negative products are the same idea for pages: they stop your product-targeted or automatic ads from showing when the product on the page matches an ASIN or brand you have excluded." },
    { kind: "ul", items: [
      "You can exclude **specific ASINs** or **entire brands**.",
      "**Ad group-level** negatives apply to the product and automatic targets in that ad group; **campaign-level** negatives apply to every ad group in the campaign.",
      "Amazon India's help page says negative products take effect after a **96-hour** buffer.",
      "Amazon's own example: a camera lens ad appearing next to a camera it isn't compatible with. Adding that camera's ASIN as a negative stops the wasted clicks.",
    ] },

    { kind: "h2", text: "5. What they do for a campaign" },
    { kind: "table", headers: ["Benefit", "How it works"], rows: [
      ["Less spend that can't convert", "Negatives stop clicks on searches and pages that have had clicks but no orders, or that clearly don't fit the product"],
      ["Better click-through and conversion rates", "Fewer irrelevant impressions and clicks; Amazon says negative targeting can improve click-through rate, cost per click and ROAS"],
      ["Spend goes where it already works", "Budget not spent on non-converting terms stays available for terms and ASINs that sell"],
      ["Cleaner reporting", "With overlap removed, each search term or ASIN is credited to one campaign, so bids can be set from clean data"],
      ["Reach where shoppers compare", "ASIN and category targets put the ad on the product pages shoppers are deciding between"],
      ["Brand protection", "Targeting your own ASINs, and negating pages you don't want to appear on, controls what sits next to your products"],
    ] },

    { kind: "h3", text: "A worked example" },
    { kind: "p", text: "This uses illustrative numbers, not a client's results. Suppose a campaign spent **₹1,00,000** in a month and the ads produced **₹3,00,000** in sales. ACOS (ad spend ÷ ad sales) is **33.3%**. The search term report shows **₹20,000** of that spend went to search terms that had clicks but **no orders** in the month." },
    { kind: "table", headers: ["", "As it ran", "Same month without the ₹20,000"], rows: [
      ["Ad spend", "₹1,00,000", "₹80,000"],
      ["Ad sales", "₹3,00,000", "₹3,00,000 (those terms produced no orders)"],
      ["ACOS", "33.3%", "26.7%"],
      ["ROAS (sales ÷ spend)", "3.0", "3.75"],
    ] },
    { kind: "p", text: "Looking back at past data like this shows the size of the leak. It isn't a forecast: a term with no orders in one month can convert later, which is why Amazon suggests waiting for enough clicks before negating. For how ACOS relates to total sales, see our guide to [ACOS vs TACOS](/blog/acos-vs-tacos-amazon-india)." },

    { kind: "h2", text: "6. A weekly routine" },
    { kind: "ol", items: [
      "**Run discovery.** Keep an automatic campaign and broad or phrase keywords running. Amazon suggests letting an auto campaign run about **two weeks** before building manual campaigns from it.",
      "**Pull the search term report** for the last 30 days (Amazon's reports run about 48 hours behind). Sort by spend.",
      "**Harvest winners.** Move searches with orders into exact-match campaigns, and ASINs with orders into ASIN-targeting campaigns, each with its own bid.",
      "**Isolate them.** Add each harvested search as a **negative exact** in the discovery campaigns, so the two campaigns don't bid against each other for the same search.",
      "**Negate losers.** Add searches that clearly don't fit as negatives straight away. For searches that are relevant but not converting, Amazon suggests evaluating after **20 clicks** before adding them as negatives.",
      "**Check product placements.** Review the targeting report for ASIN and category targets; refine categories to the ASINs that converted, and add non-converting or incompatible ASINs and brands as negative products.",
      "**Give changes time.** Amazon suggests letting negative keywords run **two weeks or more** before changing strategy, and changes take 72 to 96 hours to apply.",
    ] },

    { kind: "h2", text: "7. Mistakes to avoid" },
    { kind: "ul", items: [
      "**Negating too early.** A search with a few clicks and no order may simply not have enough data yet.",
      "**Using negative phrase for one bad search.** A short negative phrase like \"cover\" blocks every search containing it, including good ones. Seller Labs advises starting with negative exact when unsure, and widening to negative phrase later.",
      "**Negating your own brand searches by accident** in campaigns meant to capture them.",
      "**Targeting whole categories without refinements,** which spreads spend across products you can't compete with on price or rating.",
      "**Forgetting the buffer.** Results seen in the first three to four days after adding negatives still include the old traffic.",
    ] },
    { kind: "p", text: "For the full set of Amazon ad formats, see our [Sponsored ads types guide](/blog/amazon-sponsored-ads-types-guide); for how ad spend relates to organic ranking, see our white paper on [Amazon search ranking and TACOS governance](/whitepapers/amazon-search-ranking-tacos-governance-india-2026)." },

    { kind: "sources", items: [
      { title: "Amazon Ads India Support Center: Add negative keywords or negative products", url: "https://advertising.amazon.in/help/GTEHPEG5BXY9UX5W", note: "Negative phrase (4 words) and exact (10 words), 80 characters; negative ASINs and brands; ad group vs campaign level; 72- and 96-hour buffers", follow: true },
      { title: "Amazon Ads: A simple guide to effective targeting with Sponsored Products", url: "https://advertising.amazon.com/library/guides/targeting-with-sponsored-products", note: "Automatic, manual and negative targeting; auto targeting groups; match types; category refinements; 20-click and two-week guidance; camera lens example", follow: true },
      { title: "Amazon Ads: Keyword targeting guide", url: "https://advertising.amazon.com/library/guides/keyword-targeting", note: "Where negative keywords can be used; product targeting options" },
      { title: "Amazon Ads: New bidding and targeting options for Sponsored Products", url: "https://advertising.amazon.com/blog/new-bidding-and-targeting-options-for-sponsored-products", note: "Target ASINs or categories with refinements for price, brand and star rating" },
      { title: "Amazon Ads webinar: Optimize negative targeting", url: "https://advertising.amazon.com/library/webinars/optimize-negative-targeting", note: "Negative keyword and product targeting to control spend" },
      { title: "Ad Badger: Amazon wasted spend analysis", url: "https://www.adbadger.com/amazon-wasted-spend-skill/", note: "Median of 76 audited accounts (May-Oct 2026): half of search-term spend on searches with no sales" },
      { title: "VendLab: The Amazon PPC audit that finds the 30% of ad spend doing nothing", url: "https://vendlab.com/amazon-ppc-audit-wasted-ad-spend/", note: "30-40% of Sponsored Products spend on terms with no orders in their audits" },
      { title: "Epsilon Ads: The Amazon search term report, finding the spend that never sells", url: "https://epsilonads.co.uk/blog/amazon-search-term-report-wasted-spend/", note: "15-35% of spend; 48-hour reporting delay; exact match with maintained negatives at the low end" },
      { title: "Perpetua: Amazon product targeting campaigns, case study and strategy", url: "https://perpetua.io/blog-amazon-ppc-ads-product-targeting-campaigns", note: "Share of impressions on detail pages by ASIN, brand and category targeting" },
      { title: "Seller Labs: Negative keywords, cutting wasted spend without killing reach", url: "https://www.sellerlabs.com/knowledge-base/negative-keywords-cutting-wasted-spend-without-killing-reach/", note: "Negative exact vs phrase; start with negative exact" },
      { title: "EcomRanker: Amazon negative keywords guide 2026", url: "https://ecomranker.com/amazon-negative-keywords-guide-2026/", note: "Negative keywords affect only paid placements, not organic ranking" },
      { title: "Seller Labs: Product targeting vs keyword targeting", url: "https://www.sellerlabs.com/knowledge-base/product-targeting-vs-keyword-targeting-when-to-use-each/", note: "Category refinements; negative product targeting by ASIN and brand" },
    ] },
  ],
};
