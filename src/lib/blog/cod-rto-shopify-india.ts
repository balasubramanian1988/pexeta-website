import type { BlogPost } from "./types";

export const codRtoShopifyIndia: BlogPost = {
  slug: "cod-rto-shopify-india",
  title: "Cash on Delivery and RTO on Shopify in India: What COD Really Costs and How to Control It",
  titleTag: "COD & RTO on Shopify India: Costs, RTO Rates and How to Reduce Them (2026)",
  metaDescription:
    "COD carries no Shopify transaction fee, but COD orders come back far more often than prepaid ones. Published RTO rates for COD vs prepaid, what one returned order costs, and the Shopify settings and checks that reduce RTO.",
  excerpt:
    "Most first-time buyers on an Indian Shopify store still want cash on delivery. COD saves you Shopify's transaction fee, but published data shows COD orders return to origin several times as often as prepaid ones. Here's what an RTO costs and how to control it inside Shopify.",
  category: "Profitability",
  author: "Pexeta Team",
  datePublished: "2026-12-16",
  dateModified: "2026-12-16",
  readMinutes: 6,
  keywords: [
    "cod rto shopify india",
    "reduce rto shopify",
    "cash on delivery shopify india charges",
    "rto rate cod vs prepaid india",
    "hide cod shopify pincode",
  ],
  verifyNote:
    "Shopify Help Center (Shopify Payments page): no transaction fees on manual payment methods such as cash, COD and bank transfers. Shopify Help (manual payments): to show manual methods only for specific customers or regions, use the Payment Customization Function API or a third-party app; 'Cash on Delivery (COD)' is a reserved manual method name. ClickPost (ecommerce RTO statistics India): no official RTO rate; FY2026 ClickPost D2C network COD RTO 37.51% vs prepaid 5.28%; Meesho FY25 prospectus 22.3% COD vs 2.7% prepaid undelivered. ClickPost NDR stats: Meesho Apr-Sep 2025 24.15% COD vs 3.61% prepaid undelivered; Tier 3 12.0% vs metro 6.6% RTO (Oct-Nov 2025, 35.8M orders). Amazon Shipping blog (RTO): Shipway ShipNotes FY25 ~26% COD RTO vs <2% prepaid; RTO = forward + return shipping. Amazon Shipping COD remittance: Rs 30 per parcel or 1.5% of product value, whichever higher. Shiprocket support (passbook): COD charge at processing; COD charge reversed if RTO; RTO freight charged per courier. Shiprocket RTO Score Rs 2.49 per COD order (support article, Apr 2024). Razorpay blog (10 Jun 2026): COD intelligence, order verification and prepaid incentives as ways to reduce RTO; first purchase often COD. Worked example uses Amazon Shipping COD fee and an illustrative Rs 60 freight each way (labelled as example, not a quote).",
  body: [
    { kind: "p", text: "Cash on delivery is still how many Indian shoppers pay for their first order from a brand they don't know. On Shopify, COD has one clear advantage: no transaction fee. Its cost shows up later, when a COD order is refused at the door and comes back to you as **RTO (return to origin)**. This guide shows what published data says about COD and RTO, what one returned order costs, and what you can change in your Shopify store." },

    { kind: "quote", text: "**In short:** Shopify charges no transaction fee on cash on delivery. But published data shows COD orders failing delivery several times as often as prepaid ones. On ClickPost's D2C network in FY2026, **37.51% of COD orders** ended as RTO against **5.28% of prepaid orders**. Each RTO costs you shipping both ways plus a blocked product. Use Shopify's payment customisation to limit COD where it fails most, confirm COD orders before you ship, and give buyers a reason to prepay." },

    { kind: "h2", text: "COD on Shopify: no transaction fee" },
    { kind: "p", text: "Shopify treats cash on delivery as a **manual payment method**. Its help center says you aren't charged transaction fees on manual payment methods such as cash, cash on delivery and bank transfers. Prepaid orders through Razorpay, PayU or Cashfree carry both the gateway's fee and Shopify's third-party transaction fee, as we explain in our [Shopify payment gateways guide](/blog/shopify-payment-gateways-india-razorpay-payu-cashfree)." },
    { kind: "p", text: "Your courier or shipping aggregator usually charges a separate **COD handling fee**. Amazon Shipping, for example, charges ₹30 per parcel or 1.5% of the product value, whichever is higher." },

    { kind: "h2", text: "How often COD orders come back" },
    { kind: "p", text: "India has no official RTO figure, and each source measures something slightly different. But every published dataset shows the same pattern:" },
    { kind: "table", headers: ["Source", "COD", "Prepaid"], rows: [
      ["ClickPost D2C network, FY2026 (RTO)", "37.51%", "5.28%"],
      ["Shipway ShipNotes, FY25 (RTO)", "about 26%", "under 2%"],
      ["Meesho prospectus, FY25 (orders not delivered)", "22.3%", "2.7%"],
      ["Meesho, April to September 2025 (orders not delivered)", "24.15%", "3.61%"],
    ] },
    { kind: "p", text: "Location matters too. In ClickPost's analysis of 35.8 million D2C orders in October and November 2025, 12.0% of Tier 3 orders came back as RTO against 6.6% in metros." },

    { kind: "h2", text: "What one RTO costs you" },
    { kind: "p", text: "When a COD order is refused, you pay to ship it out and to ship it back, and the product is stuck in transit for days. Shiprocket, for example, reverses the COD charge on an RTO shipment, but RTO freight is charged as per the courier." },
    { kind: "p", text: "A worked example with illustrative numbers. Use your own rate card for real figures:" },
    { kind: "table", headers: ["Item", "Delivered COD order", "COD order that comes back"], rows: [
      ["Order value", "₹1,000", "₹1,000"],
      ["Forward shipping (example)", "₹60", "₹60"],
      ["COD fee (₹30 or 1.5%, whichever higher)", "₹30", "₹0 if reversed"],
      ["Return shipping (example)", "—", "₹60"],
      ["Packaging lost (example)", "—", "₹15"],
      ["Revenue received", "₹1,000", "₹0"],
    ] },
    { kind: "p", text: "In this example, a returned order costs about ₹135 for nothing sold. If 30 out of every 100 COD orders come back, those 30 orders cost ₹4,050, which the 70 delivered orders have to cover: about ₹58 each, on top of their own shipping. That is why RTO, not the COD fee, is the main cost of COD." },

    { kind: "h2", text: "How to reduce RTO on Shopify" },
    { kind: "h3", text: "1. Limit COD where it fails most" },
    { kind: "p", text: "Shopify lets you show or hide manual payment methods such as COD for specific customers or regions, through its **Payment Customization Function API** or a third-party app. Common rules are hiding COD above a certain order value, for pincodes with high RTO, or for customers with past refused orders." },
    { kind: "h3", text: "2. Confirm COD orders before you ship" },
    { kind: "p", text: "Confirm each COD order by WhatsApp, SMS or call before dispatch, and cancel orders that aren't confirmed. Shipping aggregators also offer RTO risk scores: Shiprocket's RTO Score costs ₹2.49 per COD order." },
    { kind: "h3", text: "3. Give buyers a reason to prepay" },
    { kind: "p", text: "Razorpay names order verification, COD risk checks and **prepaid incentives** as the most effective ways to reduce RTO. Common incentives are a small prepaid discount, free shipping on prepaid orders, or a COD fee shown at checkout. Price them against the RTO cost you worked out above." },
    { kind: "h3", text: "4. Fix address and delivery problems" },
    { kind: "ul", items: [
      "Ask for a landmark and an alternate phone number at checkout.",
      "Act on non-delivery reports (NDR) the same day: call the buyer and reschedule.",
      "Track RTO by pincode, product and courier every month, and move volume away from couriers with high failed-delivery rates.",
    ] },

    { kind: "h2", text: "Should you turn COD off?" },
    { kind: "p", text: "Usually not completely. Razorpay notes that many D2C brands find a new customer's first purchase is almost always COD, and switches to prepaid as trust builds. Turning COD off can cut those first orders. A better approach is to keep COD for low-risk orders, limit it where RTO is high, and measure your COD RTO rate every month." },
    { kind: "p", text: "Pexeta sets up and runs Shopify stores for Indian brands, including payment rules, COD checks and courier reporting. See our [Shopify services](/services/shopify) or [talk to us](/contact)." },

    { kind: "faq", items: [
      { q: "Does Shopify charge a transaction fee on cash on delivery orders?", a: "No. Shopify's help center says transaction fees aren't charged on manual payment methods such as cash on delivery and bank transfers. Your courier usually charges its own COD handling fee." },
      { q: "What is a normal RTO rate for COD orders in India?", a: "There's no official figure. ClickPost reported 37.51% RTO on COD orders against 5.28% on prepaid orders across its D2C network in FY2026, and Shipway's FY25 analysis reported about 26% for COD against under 2% for prepaid." },
      { q: "Can I hide COD for some pincodes on Shopify?", a: "Yes. Shopify lets you restrict manual payment methods such as COD to specific customers or regions using its Payment Customization Function API or a third-party app." },
      { q: "Do I lose the COD fee when an order goes RTO?", a: "It depends on your courier or aggregator. Shiprocket, for example, reverses the COD charge on RTO shipments but charges RTO freight as per the courier." },
    ] },

    { kind: "sources", items: [
      { title: "Shopify Help Center: Shopify Payments", url: "https://help.shopify.com/manual/payments/shopify-payments", note: "No transaction fees on manual methods such as COD", follow: true },
      { title: "Shopify Help Center: Manual payment methods", url: "https://help.shopify.com/manual/payments/cash-on-delivery", note: "Restrict manual methods by customer or region", follow: true },
      { title: "ClickPost: E-commerce RTO statistics India", url: "https://www.clickpost.ai/blog/ecommerce-rto-statistics-india", note: "FY2026 COD vs prepaid RTO; Meesho FY25" },
      { title: "ClickPost: Failed delivery (NDR) statistics India", url: "https://www.clickpost.ai/blog/ndr-failed-delivery-statistics-india", note: "Meesho April–September 2025; Tier 3 vs metro" },
      { title: "Amazon Shipping: What is RTO and how to reduce it", url: "https://shipping.amazon.in/blog/what-is-rto-how-to-reduce-return-to-origin", note: "Shipway ShipNotes FY25 figures" },
      { title: "Amazon Shipping: True cost of shipping per order", url: "https://shipping.amazon.in/blog/true-cost-of-shipping-per-order-india", note: "COD remittance charge ₹30 or 1.5%" },
      { title: "Shiprocket Support: Passbook charges explained", url: "https://support.shiprocket.in/support/solutions/articles/43000614621-explaining-shiprocket-passbook-charges", note: "COD charge reversed on RTO" },
      { title: "Shiprocket Support: How much will RTO Score cost me?", url: "https://support.shiprocket.in/support/solutions/articles/152000000313-how-much-will-rto-score-cost-me-", note: "₹2.49 per COD order" },
      { title: "Razorpay: Cash on delivery in India", url: "https://razorpay.com/blog/cash-on-delivery/", note: "Prepaid incentives, verification; first orders often COD" },
    ] },
  ],
};
