import type { BlogPost } from "./types";

export const sellingOnZeptoGuide: BlogPost = {
  slug: "selling-on-zepto-guide",
  title: "How to Sell on Zepto: Brand Onboarding, Documents, Purchase Orders and GRNs",
  titleTag: "How to Sell on Zepto (2026): Onboarding, Documents, POs & GRNs",
  metaDescription:
    "Zepto reviews brands before they can supply stock. Where to apply, the documents Zepto asks for, how purchase orders, ASNs and GRNs work in the Brand Portal, the costs to get in writing, and where brands lose money after launch.",
  excerpt:
    "Zepto isn't an open marketplace: brands apply, get reviewed, and then supply stock against purchase orders. Here's the route in, the paperwork, and how to keep POs, GRNs and payments in line.",
  category: "Quick Commerce",
  author: "Pexeta Team",
  datePublished: "2026-12-07",
  dateModified: "2026-12-07",
  readMinutes: 6,
  keywords: [
    "how to sell on zepto",
    "zepto seller registration",
    "zepto brand onboarding",
    "zepto brand portal",
    "zepto purchase order grn",
  ],
  verifyNote:
    "Apply via brands.zepto.co.in; review of range, demand, supply capacity, reach; evaluation on catalogue width, quality, distinct value proposition (attributed to brand portal Nov 2026); documents incl. PAN, GSTIN, cancelled cheque, business and address proof, authorised signatory, TM certificate or authorisation/NOC, catalogue, FSSAI; commission and registration fee not published, vary by agreement; POs to fulfilment locations with quantity, location, deadline; ASN, invoices, e-invoices, e-way bills; appointment booking may need manual coordination; GRN via vendor reports; shortages, rejections (damage, expiry, barcode), SKU/EAN/MRP mismatch; debit notes/deductions: Unicommerce (25 Nov 2026). Vendor Portal OTP registration, profile fields, catalogue specs; Zepto says qualifying brands may be onboarded within 15 business days, up to ~45 days around big sale events (as reported, indicative); Brand Portal Terms of Use: view POs, track inventory, submit invoices, update product info, GRN status, create ASNs, schedule deliveries: Base (third-party, as reported). Brand portal is the most direct route: eChai. Growth Partner (dark store franchise) is a separate programme at franchise.zepto.co.in: eChai. Zepto marketplace shift Jan 2025 and platform services income: Inc42. Commission figures from agencies not quoted.",
  body: [
    { kind: "p", text: "Zepto delivers groceries and everyday products in minutes from dark stores. Like [Swiggy Instamart](/blog/selling-on-swiggy-instamart-guide), it **reviews brands before they can supply stock**, and then stocks its warehouses and dark stores through **purchase orders**. Here's how to get in, what to prepare and how to keep the paperwork clean once orders start." },

    { kind: "quote", text: "**In short:** apply through **Zepto's brand portal (brands.zepto.co.in)**. Zepto reviews your range, demand in your category and your ability to supply, then verifies your documents, agrees commercial terms and approves your catalogue. After that, it raises **purchase orders (POs)** for its fulfilment locations. You ship against each PO with an **ASN** and invoice, and what Zepto accepts is recorded in the **GRN**, which drives your payment." },

    { kind: "h2", text: "Step 1: Apply on the brand portal" },
    { kind: "p", text: "The brand portal is the route for brands that want to supply products. The separate Growth Partner programme is for people who want to run a dark store, not for selling products." },
    { kind: "p", text: "Zepto looks at **catalogue width, product quality and a distinct value proposition**, along with demand in your category, your supply capacity and the cities you can serve. Treat the application as a pitch." },

    { kind: "h2", text: "Step 2: Documents" },
    { kind: "table", headers: ["Document", "Notes"], rows: [
      ["PAN and GSTIN certificate", "In the name of the contracting business"],
      ["Cancelled cheque and bank details", "Same entity as the GSTIN"],
      ["Business registration and address proof", "As applicable to your entity type"],
      ["Authorised signatory details", "Including a signature copy"],
      ["Trademark certificate, or brand authorisation letter / NOC", "Distributors need the brand owner's authorisation on letterhead"],
      ["Product catalogue", "Names, pack sizes, images and descriptions to Zepto's cataloguing specs"],
      ["FSSAI and other category licences", "Food, supplements and other regulated categories"],
    ] },
    { kind: "p", text: "Food brands should check their licence tier first: see [FSSAI licence for selling food online](/blog/fssai-licence-selling-food-online-marketplaces) and [quick commerce listing documents](/blog/quick-commerce-listing-documents-compliance)." },

    { kind: "h2", text: "Step 3: Commercial terms and catalogue approval" },
    { kind: "p", text: "Terms are agreed with Zepto's category team and differ by brand and category. Zepto doesn't publish a standard commission or registration fee, so get these in writing before you commit stock:" },
    { kind: "ul", items: [
      "**Margin or commission** on each SKU",
      "**Storage, handling and replenishment** charges",
      "**Promotions and ads**: discount sharing and expected spend",
      "**Returns, damage and expiry**: who bears the loss",
      "**Payment terms**: settlement cycle and how deductions are raised",
    ] },
    { kind: "p", text: "As reported by third-party guides, Zepto says qualifying brands may be onboarded within about **15 business days**, longer around big sale events. Treat this as indicative." },

    { kind: "h2", text: "Step 4: Purchase orders, ASNs and GRNs" },
    { kind: "p", text: "Once you're live, Zepto raises POs for its fulfilment locations, not for individual customer orders. Each PO sets the quantity, the receiving location and the delivery deadline. The **Brand Portal** is where you view POs, track inventory, submit invoices, create **Advance Shipment Notifications (ASNs)**, schedule deliveries and check GRN status." },
    { kind: "ol", items: [
      "**Validate the PO**: quantities, location and delivery date.",
      "**Allocate and pack** the stock, with correct barcodes (EAN), MRP and shelf life.",
      "**Create the ASN** and prepare the invoice, e-invoice and e-way bill.",
      "**Book the delivery slot**; some brands still coordinate this manually.",
      "**Check the GRN** against your invoice and ASN once the stock is received.",
    ] },
    { kind: "p", text: "For running POs well, see our guides to [PO fill rates and dark stores](/blog/quick-commerce-po-fill-rates-dark-stores) and [city-wise stock planning](/blog/quick-commerce-stock-planning-city-wise)." },

    { kind: "h2", text: "Where brands lose money after launch" },
    { kind: "ul", items: [
      "**Short receipts**: fewer units accepted than you shipped.",
      "**Rejections** for damage, short shelf life or barcode problems. See [shelf-life rules and rejections](/blog/quick-commerce-shelf-life-rules-rejections).",
      "**Data mismatches** between your SKU, EAN or MRP and Zepto's catalogue.",
      "**Late or partial dispatches**, which lower your fill rate.",
      "**Debit notes and payment deductions** for shortages. Reconcile every deduction against the GRN, invoice and agreement.",
    ] },
    { kind: "p", text: "Model the full cost per unit before scaling: our [quick commerce margins and fees](/blog/quick-commerce-margins-fees-brands) guide shows how. Comparing platforms? See [quick commerce platforms compared](/blog/quick-commerce-platforms-compared-india)." },

    { kind: "faq", items: [
      { q: "How do I register as a seller on Zepto?", a: "Apply through Zepto's brand portal at brands.zepto.co.in. Zepto reviews your brand, verifies documents, agrees commercial terms and approves your catalogue before you supply stock." },
      { q: "What documents does Zepto need?", a: "PAN, GSTIN certificate, cancelled cheque and bank details, business registration and address proof, authorised signatory details, a trademark certificate or brand authorisation letter, a product catalogue, and an FSSAI licence or other licences for regulated categories." },
      { q: "How long does Zepto onboarding take?", a: "Third-party guides report Zepto saying qualifying brands may be onboarded within about 15 business days, and longer around big sale events. It is indicative, not guaranteed." },
      { q: "What is a GRN on Zepto?", a: "The Goods Receipt Note records how many units Zepto accepted against a purchase order. Compare it with your invoice and ASN, because shortages and rejections can lead to payment deductions." },
    ] },

    { kind: "sources", items: [
      { title: "Unicommerce: How to sell on Zepto in 2026 (25 November 2026)", url: "https://unicommerce.com/blog/how-to-sell-on-zepto/", note: "Brand portal route, review criteria, documents, POs, ASNs, GRNs, shortages and deductions" },
      { title: "Base: How to sell on Zepto in 2026", url: "https://base.com/en-IN/blog/?p=24062", note: "Vendor Portal registration, documents, indicative onboarding time, Brand Portal features as reported" },
      { title: "eChai: Zepto for Brands, partner onboarding", url: "https://echai.ventures/d2c/from/zepto", note: "brands.zepto.co.in as the direct route for brands" },
      { title: "eChai: Zepto Growth Partner programme", url: "https://echai.ventures/startingup/from/zepto-co-in", note: "Dark store franchise route, separate from brand onboarding" },
      { title: "Inc42: Can Zepto's revenue engine outrun quick commerce costs?", url: "https://inc42.com/?p=568649", note: "Shift to a marketplace model in January 2025" },
    ] },
  ],
};
