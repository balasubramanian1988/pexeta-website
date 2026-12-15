import type { BlogPost } from "./types";

export const shopifyPaymentGatewaysIndia: BlogPost = {
  slug: "shopify-payment-gateways-india-razorpay-payu-cashfree",
  title: "Shopify Payment Gateways in India: Razorpay vs PayU vs Cashfree (2026)",
  titleTag: "Best Payment Gateway for Shopify India: Razorpay vs PayU vs Cashfree Fees (2026)",
  metaDescription:
    "Shopify Payments isn't available in India, so every store pays a gateway fee plus Shopify's third-party transaction fee. Compare Razorpay, PayU and Cashfree rates, new-merchant offers and settlement, with a worked ₹1,000 order.",
  excerpt:
    "Indian Shopify stores can't use Shopify Payments, so each prepaid order carries two fees: the gateway's and Shopify's own. Here is what Razorpay, PayU and Cashfree publish, what a ₹1,000 order really costs on each Shopify plan, and how to choose.",
  category: "Marketplace Strategy",
  author: "Pexeta Team",
  datePublished: "2026-12-15",
  dateModified: "2026-12-15",
  readMinutes: 6,
  keywords: [
    "shopify payment gateway india",
    "best payment gateway for shopify india",
    "razorpay vs cashfree vs payu",
    "shopify transaction fee india",
    "razorpay shopify charges",
    "cashfree shopify",
    "payu shopify",
  ],
  verifyNote:
    "Shopify Help Center (Shopify Payments page; billing cycles page): third-party transaction fees apply when a third-party provider is used; not charged on manual payment methods incl. COD, bank deposits, POS, test and draft orders; not refunded on order refunds. Shopify Payments not available in India (Shopify community staff; Cashfree blog; Razorpay blog). Plan third-party fees per Shopify India pricing as listed by Cashfree blog: Basic 2%, Grow 1%, Advanced 0.6%, Plus 0.2%. Plan prices from earlier post (Basic ₹1,499/mo yearly, Grow ₹5,599, Advanced ₹22,680). PayGlocal: 18% GST on Shopify charges. Razorpay (own blog/pricing): 2% + 18% GST on domestic cards, UPI, netbanking, wallets; credit card on UPI 2.15%; international/Amex/Diners/EMI 3%; no setup or AMC; new merchants activated on/after 1 Jul 2026: 0% platform fee for 90 days or ₹5 lakh GMV, GST still applies, ₹199 KYC fee may apply (startupik). Cashfree charges page (fetched 14 Dec 2026): 1.95% standard; Amex/Diners 2.95%, corporate 2.25%, intl 2.99%; offer 0% up to ₹20 lakh GMV till 31 Mar 2027 for new merchants (not those transacting before 21 Jul 2026), domestic only, GST applies; T+1 settlement; instant 0.30%. PayU (echai/analyticsinsight/wise citing payu.in): 2% domestic cards, netbanking, wallets, BNPL; 3% EMI, Amex, Diners, international; UPI varies; no setup or AMC; T+2 per pricing FAQ (startupik). Grow break-even by us: (5,599-1,499)=4,100 x 1.18 = 4,838 / (1% x 1.18) = Rs 4.1 lakh/month. Worked example arithmetic: ₹1,000 × 2% = ₹20 gateway + ₹3.60 GST; Shopify 2% = ₹20 + ₹3.60 GST = ₹47.20.",
  body: [
    { kind: "p", text: "If you run a Shopify store in India, you can't use Shopify Payments, Shopify's own checkout payments service. Every prepaid order goes through a third-party gateway such as Razorpay, PayU or Cashfree, and that triggers two charges: the gateway's fee, and a **third-party transaction fee** from Shopify. Both add 18% GST. This guide shows what each gateway publishes and what a typical order really costs." },

    { kind: "quote", text: "**In short:** Razorpay and PayU charge **2%** on most domestic payments and Cashfree **1.95%**, all plus 18% GST. On top, Shopify charges **2% on Basic, 1% on Grow and 0.6% on Advanced**. On a ₹1,000 prepaid order on the Basic plan, that adds up to about **₹47**. Cash on delivery orders carry no Shopify transaction fee. Razorpay and Cashfree both run zero-fee offers for new merchants." },

    { kind: "h2", text: "Why Indian Shopify stores pay two fees" },
    { kind: "p", text: "Where Shopify Payments is available, stores using it don't pay Shopify's third-party transaction fee. India is not one of those countries, so the fee applies to every online payment that goes through an external gateway. Shopify's help center says the fee is **not charged on manual payment methods** such as cash on delivery and bank deposits, and is **not refunded** when you refund an order." },
    { kind: "table", headers: ["Shopify plan", "Monthly price (yearly billing)", "Shopify fee per order with a third-party gateway"], rows: [
      ["Basic", "₹1,499", "2%"],
      ["Grow", "₹5,599", "1%"],
      ["Advanced", "₹22,680", "0.6%"],
      ["Plus", "Custom", "0.2%"],
    ] },

    { kind: "h2", text: "Razorpay vs PayU vs Cashfree: published rates" },
    { kind: "p", text: "All three offer a free Shopify integration, no setup fee and no annual maintenance charge on their standard plans. Rates below are before 18% GST." },
    { kind: "table", headers: ["", "Razorpay", "PayU", "Cashfree"], rows: [
      ["Domestic cards, net banking, wallets", "2%", "2%", "1.95%"],
      ["UPI", "2% platform fee", "Varies by business type", "1.95% (listed under domestic modes)"],
      ["Amex, Diners", "3%", "3%", "2.95%"],
      ["International cards", "3%", "3%", "2.99%"],
      ["EMI", "3%", "3%", "1.5% to 2.2% by type"],
      ["Standard settlement", "Standard settlement free; instant at extra cost", "T+2", "T+1; instant at 0.30%"],
      ["New-merchant offer", "0% for 90 days or first ₹5 lakh, whichever comes first", "Not published on the standard plan", "0% on first ₹20 lakh of domestic sales, till 31 March 2027"],
    ] },
    { kind: "p", text: "The offers have conditions. Razorpay's applies to merchants activated on or after 1 July 2026, and GST is still charged. Cashfree's is for new merchants only (not those who were transacting before 21 July 2026), covers domestic payments only, and excludes Amex, Diners, corporate cards, EMI and pay later. After either offer ends, the standard rate applies." },

    { kind: "h2", text: "What a ₹1,000 prepaid order really costs" },
    { kind: "p", text: "Take a ₹1,000 order paid by UPI or card through a gateway charging 2%:" },
    { kind: "table", headers: ["Charge", "Basic plan", "Grow plan", "Advanced plan"], rows: [
      ["Gateway fee (2%)", "₹20.00", "₹20.00", "₹20.00"],
      ["GST on gateway fee (18%)", "₹3.60", "₹3.60", "₹3.60"],
      ["Shopify third-party fee", "₹20.00 (2%)", "₹10.00 (1%)", "₹6.00 (0.6%)"],
      ["GST on Shopify fee (18%)", "₹3.60", "₹1.80", "₹1.08"],
      ["**Total**", "**₹47.20 (4.7%)**", "**₹35.40 (3.5%)**", "**₹30.68 (3.1%)**"],
    ] },
    { kind: "p", text: "On the Basic plan, Shopify's fee is as large as the gateway's own, so the plan you're on matters as much as the gateway you pick. Grow costs ₹4,100 a month more than Basic (yearly billing), and both carry 18% GST, so its 1% lower fee pays for itself at about ₹4.1 lakh of prepaid online sales a month." },

    { kind: "h2", text: "How to choose" },
    { kind: "ol", items: [
      "**Check your payment mix.** If most customers pay by UPI and domestic cards, the headline domestic rate matters most. If many pay by EMI, Amex or international cards, compare those rates instead.",
      "**Use the new-merchant offer if you qualify.** A new store can save the whole gateway fee on its first ₹5 lakh (Razorpay) or ₹20 lakh (Cashfree) of eligible sales.",
      "**Look at settlement speed.** T+1 or T+2 makes a difference to cash flow when you are paying for ads and stock every week.",
      "**Test the checkout yourself.** Place a real UPI and card order on mobile before going live, and watch your payment success rate in the first weeks. A failed payment costs more than any rate difference.",
      "**Ask for custom pricing as you grow.** All three offer custom rates to higher-volume businesses.",
    ] },
    { kind: "p", text: "COD orders avoid both fees but bring a much higher return-to-origin rate, which we cover in [Shopify vs selling only on Amazon](/blog/shopify-vs-amazon-only-indian-brands-own-store). If you want us to set up your store, gateways and checkout, see our [Shopify services](/services/shopify)." },

    { kind: "faq", items: [
      { q: "Is Shopify Payments available in India?", a: "No. Indian Shopify stores must use a third-party payment gateway such as Razorpay, PayU or Cashfree, which means Shopify's third-party transaction fee applies to online payments." },
      { q: "How much does Shopify charge per order in India?", a: "With a third-party gateway, Shopify charges 2% per order on Basic, 1% on Grow, 0.6% on Advanced and 0.2% on Plus, in addition to your gateway's own fee. 18% GST applies to both." },
      { q: "Does Shopify charge a transaction fee on cash on delivery orders?", a: "No. Shopify's help center says third-party transaction fees are not charged on manual payment methods such as cash on delivery and bank deposits." },
      { q: "Which is cheapest: Razorpay, PayU or Cashfree?", a: "On published standard rates, Cashfree's 1.95% is slightly lower than the 2% charged by Razorpay and PayU on most domestic payments. For new stores, the zero-fee offers from Razorpay (first ₹5 lakh or 90 days) and Cashfree (first ₹20 lakh, till 31 March 2027) matter more than the headline rate." },
    ] },

    { kind: "sources", items: [
      { title: "Shopify Help Center: Shopify Payments", url: "https://help.shopify.com/en/manual/payments/shopify-payments", note: "No transaction fees on manual payment methods such as COD" },
      { title: "Shopify Help Center: Billing cycles and thresholds", url: "https://help.shopify.com/manual/your-account/your-invoice/cycles-and-thresholds", note: "Third-party fees not charged on manual payments, not refunded on refunds" },
      { title: "Cashfree: Shopify international payments in India", url: "https://www.cashfree.com/blog/shopify-international-payments-india/", note: "Shopify Payments not available in India; fee by Shopify plan" },
      { title: "Shopify India: Pricing plans", url: "https://www.shopify.in/pricing", note: "Plan prices" },
      { title: "Razorpay: Payment gateway pricing explained", url: "https://razorpay.com/blog/razorpay-payment-gateway-pricing-explained/", note: "2% + GST domestic rates, no setup fee or AMC" },
      { title: "Razorpay: 90-day 0% platform fee offer", url: "https://razorpay.com/blog/?p=27910", note: "Offer terms for merchants activated on or after 1 July 2026" },
      { title: "Cashfree: Payment gateway charges", url: "https://www.cashfree.com/payment-gateway-charges/", note: "1.95% standard rate, card and EMI rates, offer terms, settlement" },
      { title: "eChai Ventures: PayU pricing", url: "https://echai.ventures/d2c/r/payu-pricing--t5-d2c-r080", note: "PayU's published standard plan rates" },
      { title: "Startupik: Payment gateways for startups in India", url: "https://startupik.com/payment-gateway-for-startups-in-india/", note: "Settlement timing by gateway" },
      { title: "PayGlocal: Shopify price in India guide", url: "https://payglocal.in/blog/shopify-price-india-guide", note: "18% GST on Shopify charges" },
    ] },
  ],
};
