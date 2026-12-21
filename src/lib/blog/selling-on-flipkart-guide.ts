import type { BlogPost } from "./types";

export const sellingOnFlipkartGuide: BlogPost = {
  slug: "selling-on-flipkart-guide",
  title: "How to Sell on Flipkart in 2026: Registration, Documents, Fees and Fulfilment",
  titleTag: "Flipkart Seller Registration (2026): Seller Hub Sign-up, Documents & Fees",
  metaDescription:
    "Flipkart Seller Hub (seller.flipkart.com) is where sellers sign in. New to selling on Flipkart? The registration steps, documents by business type, GSTIN rules, approval time, per-order fees and payment cycle explained.",
  excerpt:
    "Registering on Flipkart is free and takes a few steps on Seller Hub. Here's what you need ready, how approval and payments work, and what to check before you price your first listing.",
  category: "Marketplace Strategy",
  author: "Pexeta Team",
  datePublished: "2026-12-02",
  dateModified: "2026-12-21",
  readMinutes: 6,
  keywords: [
    "flipkart seller",
    "how to sell on flipkart",
    "flipkart seller registration",
    "flipkart seller documents",
    "flipkart seller hub",
    "flipkart fees for sellers",
    "fulfilment by flipkart",
  ],
  verifyNote:
    "Official seller.flipkart.com pages returned no readable content to the fetcher; fees-and-commission page was not reachable. Facts are from Unicommerce (Aug 2026: free registration, steps incl. OTP, All Categories vs Only Books, signature, store/pickup, bank matching GST, docs by entity, approval 1–3 business days, settlement ~7 business days after delivery), echai.ventures (checked 17 Nov 2026: books need PAN only, listing live in under 2 hours, payment speed by tier as fast as 7 days, sample rate card), IndiaFilings (GSTIN mandatory, update GSTIN for TCS credit). Fee figures from the sample rate card are not quoted in the post; it points to the dashboard and our zero-commission post.",
  body: [
    { kind: "p", text: "**Looking for the Flipkart seller login?** Flipkart Seller Hub, where registered sellers sign in, is at [seller.flipkart.com](https://seller.flipkart.com). This guide is for brands planning to start selling on Flipkart." },
    { kind: "p", text: "Flipkart is usually the second marketplace a brand adds after Amazon, and the onboarding is short if your documents are in order. Registration is free on Flipkart Seller Hub; your costs come per order. Here's the process, what to keep ready, and what to check before your first listing goes live." },
    { kind: "quote", text: "You need a **GSTIN** to sell in every category except books (books need only a PAN), a **bank account** in the business's name, and a **pickup address**. Approval usually takes 1–3 business days after your documents are verified." },

    { kind: "h2", text: "Registration, step by step" },
    { kind: "ol", items: [
      "Go to **seller.flipkart.com**, choose **Start Selling**, verify your mobile number by OTP and add your email.",
      "Choose **All Categories** (needs a GSTIN) or **Only Books** (needs a PAN), and enter the number.",
      "Set a password and verify your email from the link Flipkart sends.",
      "Add your **signature**, typed or drawn on screen.",
      "Enter **store and pickup details**: store name, owner name, a short description, and the pickup address and pin code.",
      "Add **bank details** (account number and IFSC). The account should match the business on your GST registration.",
      "Start your **first listing** from the onboarding page.",
    ] },

    { kind: "h2", text: "Documents by business type" },
    { kind: "p", text: "The core set for every seller is **PAN, GSTIN and a bank account**. Depending on how your business is registered, keep these ready as well:" },
    { kind: "table", headers: ["Business type", "Also keep ready"], rows: [
      ["Sole proprietorship", "Government photo ID and proof of address"],
      ["Private limited company", "Certificate of incorporation, MOA, company PAN, proof of address"],
      ["Partnership or LLP", "Registration certificate or partnership deed, firm/LLP PAN, partners' authorisation, proof of address"],
    ] },
    { kind: "p", text: "Once you have a GSTIN, make sure it is updated in your seller account. Flipkart uses it to credit the TCS it collects, which you then claim in your GST returns; see our [GST TCS reconciliation guide](/blog/gst-tcs-reconciliation-amazon-flipkart-sellers)." },

    { kind: "h2", text: "Listing your products" },
    { kind: "ul", items: [
      "**Sell against an existing listing** if the same product is already on Flipkart, instead of creating a duplicate.",
      "**Create a new listing** for your own brand with complete attributes and clear images. Flipkart says a listing can go live in under two hours.",
      "Check whether your category needs approval or certification first, for example [BIS certification](/blog/bis-certification-amazon-flipkart-sellers) for notified electrical and electronic products.",
    ] },

    { kind: "h2", text: "What selling on Flipkart costs" },
    { kind: "p", text: "Each order carries a **category commission**, a **fixed fee** by price slab, a **collection fee** and a **shipping fee** by weight and zone. Flipkart has announced zero commission on some price ranges and categories, but the other fees still apply. We break this down in [Flipkart zero commission: what sellers still pay](/blog/flipkart-zero-commission-what-sellers-still-pay)." },
    { kind: "p", text: "Your exact rates for each category are in the seller dashboard. Build them into a per-unit profit check before you set a price, and remember that a light but bulky box is charged on volumetric weight." },

    { kind: "h2", text: "Fulfilment: Flipkart's or your own" },
    { kind: "table", headers: ["Option", "How it works", "Suits"], rows: [
      ["Fulfilment by Flipkart (FBF)", "You send stock to Flipkart's fulfilment centres; Flipkart stores, packs and ships", "Fast movers, sale events, brands that want faster delivery"],
      ["Self-ship", "You store and pack at your pickup address; Flipkart's logistics collects", "New listings, slow movers, bulky or fragile items"],
    ] },
    { kind: "p", text: "Many brands start with self-ship to learn demand, then move their best sellers into FBF." },

    { kind: "h2", text: "Getting paid" },
    { kind: "p", text: "Payments are generally settled within about **7 business days** after the order is delivered. Flipkart links payment speed to your seller tier, so keeping cancellations and late dispatches low also helps your cash flow; see our guide to [cancellation and dispatch penalties](/blog/amazon-flipkart-cancellation-dispatch-penalties-2026)." },

    { kind: "h2", text: "Our take" },
    { kind: "p", text: "From managing brands across both marketplaces: launch on Flipkart with your top 10–20 SKUs, price from the dashboard rate card rather than the selling price alone, and run self-ship for the first month before committing stock to FBF. If you're weighing which marketplace comes first, read [Amazon vs Flipkart for a new D2C brand](/blog/amazon-vs-flipkart-new-d2c-brand)." },

    { kind: "faq", items: [
      { q: "Is Flipkart seller registration free?", a: "Yes. There is no fee to register; you pay fees per order once you start selling." },
      { q: "Can I sell on Flipkart without GST?", a: "Only books. Every other category needs a GSTIN; books need a PAN." },
      { q: "How long does Flipkart seller approval take?", a: "Usually 1–3 business days after your documents are verified." },
      { q: "When does Flipkart pay sellers?", a: "Generally within about 7 business days after delivery; the speed depends on your seller tier." },
    ] },

    {
      kind: "sources",
      items: [
        { title: "Flipkart Seller Hub", url: "https://seller.flipkart.com/", note: "Official registration and seller dashboard" },
        { title: "Unicommerce: How to sell on Flipkart, step-by-step guide (Aug 2026)", url: "https://unicommerce.com/blog/how-to-sell-on-flipkart/", note: "Free registration, steps, documents by business type, approval time, settlement, FBF" },
        { title: "eChai Ventures: How do I get started selling on Flipkart? (checked 17 Nov 2026)", url: "https://echai.ventures/d2c/d2c-flipkart-listing/how-to-start-selling-flipkart", note: "Books need PAN only, listing live in under 2 hours, payment speed by tier, fee types" },
        { title: "IndiaFilings: GST registration for Flipkart sellers", url: "https://www.indiafilings.com/gst-registration/flipkart", note: "GSTIN required before first sale; update GSTIN for TCS credit" },
      ],
    },
  ],
};
