import type { BlogPost } from "./types";

export const woocommerceToShopifyMigrationIndia: BlogPost = {
  slug: "woocommerce-to-shopify-migration-india",
  title: "Moving From WooCommerce to Shopify: A Migration Checklist for Indian D2C Brands",
  titleTag: "WooCommerce to Shopify Migration India: Steps, Tools, Redirects, SEO",
  metaDescription:
    "How to move an Indian WooCommerce store to Shopify without losing orders or Google rankings: what Shopify's free Store Migration app moves and what it doesn't, migration apps for order history, customer account invites, 301 redirects, payment gateways and a launch-day checklist.",
  excerpt:
    "Shopify's free Store Migration app moves products and customers from WooCommerce, but not orders, collections, blog posts or redirects. Here's the full checklist we follow to move an Indian D2C store across without losing sales or search traffic.",
  category: "Marketplace Strategy",
  author: "Pexeta Team",
  datePublished: "2026-12-18",
  dateModified: "2026-12-18",
  readMinutes: 7,
  keywords: [
    "woocommerce to shopify migration",
    "migrate woocommerce to shopify india",
    "shopify store migration app",
    "shopify 301 redirects migration",
    "shopify customer account invite",
    "move wordpress store to shopify",
  ],
  verifyNote:
    "Shopify blog 'Store Migration app' (shopify.com/my/blog/store-migration-shopify-app, stored copy 17 Nov 2026): free Shopify-built app; supported sources incl. WooCommerce; imports titles, descriptions, variants, prices incl. compare-at, inventory, images, SKUs/barcodes, customer names/emails/phones/addresses; does NOT import orders, collections, menus, SEO data, blog posts/pages, reviews, apps; redirects, meta fields, canonicals manual; checklist: clean data, back up, change freeze, confirm tax/shipping/locations/apps/DNS, 90-day KPI baseline; QA products/customers/storefront. Shopify Help Center 'Migrate to Shopify' (help.shopify.com/manual/migrating-to-shopify): three routes CSV / apps / Partner; historical orders via migration apps or Order API; gift cards via apps or GiftCard API; verify price, weight, inventory after import. Third-party apps that move orders, reviews, blog posts and redirects: Shopify App Store listings (Cart2Cart, MigrationPro, AppsByB WooCommerce Importer). Passwords cannot be migrated; accounts deactivated; send account invites, bulk via app or Plus (Shopify Community; LitExtension; Matrixify). Shopify URL paths /products/handle, /collections/handle (Easy Redirects guide). Submit new sitemap in Search Console (Identixweb). India gateways: Shopify Payments not available in India, our gateway post. No predictions of traffic loss figures.",
  body: [
    { kind: "p", text: "Many Indian D2C brands start on WordPress and WooCommerce, then move to Shopify when the plugins, hosting and security updates start taking more time than selling. The move itself is where brands lose orders, customer logins and Google rankings if it's rushed. This is the checklist we follow." },

    { kind: "quote", text: "**In short:** Shopify's free **Store Migration** app moves **products and customers** from WooCommerce. It does **not** move orders, collections, menus, blog posts, reviews, SEO data or **URL redirects**. Customer **passwords can't be moved** on any platform, so customers need an account invite. Plan the redirects, payments and a short change freeze before you switch the domain." },

    { kind: "h2", text: "Three ways to migrate" },
    { kind: "table", headers: ["Route", "What it suits", "Watch out for"], rows: [
      ["CSV export and import", "Small catalogues, products and customers only", "Manual clean-up; some data can't be moved this way"],
      ["Shopify's Store Migration app (free)", "Moving products and customers quickly", "No orders, collections, blog posts, reviews or redirects"],
      ["Third-party migration app", "Order history, reviews, blog posts and redirects as well", "Paid plans; check what each app moves before you buy"],
      ["Shopify Partner or agency", "Large stores, custom fields, SEO-sensitive sites", "Cost; agree the redirect map and QA checklist upfront"],
    ] },

    { kind: "h2", text: "What the free Store Migration app moves" },
    { kind: "table", headers: ["Moves", "Doesn't move"], rows: [
      ["Product titles, descriptions and variants", "Orders and order history"],
      ["Prices, including compare-at prices", "Collections and navigation menus"],
      ["Inventory levels, SKUs and barcodes", "Blog posts and pages"],
      ["Product images", "Product reviews"],
      ["Customer names, emails, phone numbers and addresses", "SEO data, URL redirects and canonical tags"],
      ["", "Apps and integrations"],
    ] },
    { kind: "p", text: "Shopify's Help Center lists migration apps or its Order API for historical orders, and apps or the GiftCard API for gift cards and store credit. Several apps on the Shopify App Store move WooCommerce orders, reviews and blog posts, and set up redirects." },

    { kind: "h2", text: "Before you start" },
    { kind: "ol", items: [
      "**Clean the data.** Fix SKUs, product titles, variant names, customer emails, image file names and shipping weights. Duplicate SKUs and missing weights are the usual import errors.",
      "**Back up WooCommerce** fully, database and files.",
      "**Record a baseline.** Export 90 days of sales, traffic and conversion figures, and your top landing pages from Google Search Console.",
      "**List every URL** that gets traffic or links: products, categories, blog posts and pages. This becomes your redirect map.",
      "**List what isn't imported:** tax settings, shipping zones, fulfilment locations, apps, and the DNS records for your domain and email.",
    ] },

    { kind: "h2", text: "Moving the store" },
    { kind: "ol", items: [
      "Set up the Shopify store and theme on the temporary .myshopify.com address.",
      "Run the import with the Store Migration app or your chosen app. Then **check products** one by one for the top sellers: variant count, price, weight, inventory and images.",
      "**Rebuild collections and menus.** They don't come across with the free app.",
      "**Move blog posts and pages** with an app or by hand, keeping titles and meta descriptions.",
      "**Set up payments, shipping and taxes.** Shopify Payments isn't available in India, so connect an Indian gateway. See [Shopify payment gateways in India compared](/blog/shopify-payment-gateways-india-razorpay-payu-cashfree). If you offer COD, set rules for it first; see [what COD and RTO really cost](/blog/cod-rto-shopify-india).",
      "**Freeze changes** on WooCommerce (no new products or price edits) for the last few days before the switch, so nothing is lost between export and launch.",
    ] },

    { kind: "h2", text: "Protecting your Google rankings" },
    { kind: "p", text: "Shopify uses fixed paths such as **/products/product-handle** and **/collections/collection-handle**. Your WooCommerce URLs won't match them, so every old URL that has traffic or links needs a **301 redirect** to its new page. The free migration app doesn't create redirects; set them up in Shopify's URL redirects or with an app." },
    { kind: "ul", items: [
      "Redirect each product, category, blog post and page to its closest new page, not everything to the home page.",
      "Keep page titles and meta descriptions for your top pages.",
      "Submit the new sitemap in Google Search Console after launch and watch the coverage report.",
      "Compare traffic to your top landing pages against the baseline you recorded.",
    ] },

    { kind: "h2", text: "Customer accounts" },
    { kind: "p", text: "Passwords are encrypted, so no platform can export them. Customers come across as records with their accounts **not yet activated**. Send each customer an **account invite** so they can set a new password. Shopify Plus has bulk invites; on other plans, use an app or a CSV import tool that can send activation emails." },
    { kind: "p", text: "Tell customers before the switch, by email and WhatsApp, that the store is moving and they'll get an invite. It saves a flood of support messages." },

    { kind: "h2", text: "Launch day checklist" },
    { kind: "ul", items: [
      "Connect the domain and confirm SSL is active.",
      "Place real test orders: prepaid through each gateway, and COD if you offer it.",
      "Check GST on invoices, shipping rates by zone, and order notification emails.",
      "Test the store on mobile, including search, filters and checkout.",
      "Check the redirects for your top 50 URLs by hand.",
      "Reconnect Meta and Google tags and the product feeds for ads.",
    ] },

    { kind: "h2", text: "How Pexeta helps" },
    { kind: "p", text: "We plan and run Shopify migrations for Indian brands, including the redirect map, payments, COD rules and post-launch checks. See our [Shopify services](/services/shopify), or read [Shopify plans and pricing in India](/blog/shopify-plans-pricing-india-2026) to pick a plan first." },

    { kind: "faq", items: [
      { q: "Is Shopify's Store Migration app free?", a: "Yes. It's a free, Shopify-built app that imports products and customers from WooCommerce and other platforms." },
      { q: "Does the Store Migration app move my orders?", a: "No. It doesn't import orders, collections, menus, blog posts, reviews or redirects. Use a migration app or Shopify's Order API for order history." },
      { q: "Can I move customer passwords from WooCommerce to Shopify?", a: "No. Passwords are encrypted and can't be exported. Customers need an account invite to set a new password." },
      { q: "Will I lose my Google rankings when I move to Shopify?", a: "You can protect them by redirecting every old URL with traffic or links to its new page with a 301 redirect, keeping titles and meta descriptions, and submitting the new sitemap in Search Console." },
      { q: "Can I use Shopify Payments in India?", a: "No. Indian stores use a third-party gateway such as Razorpay, PayU or Cashfree." },
    ] },

    { kind: "sources", items: [
      { title: "Shopify: How to use the Store Migration app", url: "https://www.shopify.com/my/blog/store-migration-shopify-app", note: "What the free app imports and doesn't; checklist; redirects are manual" },
      { title: "Shopify Help Center: Migrate to Shopify", url: "https://help.shopify.com/manual/migrating-to-shopify", note: "CSV, apps or Partner; orders via apps or Order API; verify after import" },
      { title: "Shopify App Store: Cart2Cart WooCommerce Import", url: "https://apps.shopify.com/cart2cart-woocommerce-import", note: "App that moves products, customers, orders and reviews" },
      { title: "Shopify App Store: MigrationPro Store Migration", url: "https://apps.shopify.com/migrationpro-shopify-migration-app", note: "Moves orders, URLs and 301 redirects" },
      { title: "Shopify App Store: AppsByB WooCommerce Importer", url: "https://apps.shopify.com/storeimporter", note: "Moves blog posts and reviews, creates redirects" },
      { title: "Shopify Community: Importing customers and their passwords", url: "https://community.shopify.com/t/how-can-i-import-customers-and-their-passwords-to-a-new-platform/191987", note: "Passwords are not imported" },
      { title: "Shopify Community: Bulk account invites", url: "https://community.shopify.com/t/bulk-account-invite/192996", note: "Built-in bulk invites on Shopify Plus" },
      { title: "LitExtension: Sending account invites after migrating to Shopify", url: "https://litextension.com/faq/docs/shopping-cart-questions/how-to-send-an-individual-account-invite-or-bulk-account-invites-from-a-shopify-store", note: "Migrated accounts show as deactivated; invite steps" },
      { title: "Easy Redirects: Shopify migration guide", url: "https://help-shopcircle.freshdesk.com/support/solutions/articles/19000165344-easy-redirects-shopify-migration-guide", note: "Shopify URL structure for products and collections" },
      { title: "Identixweb: Shopify migration guide", url: "https://www.identixweb.com/a-complete-guide-on-how-to-migrate-to-shopify-in-2022", note: "Submit the new sitemap in Search Console" },
    ] },
  ],
};
