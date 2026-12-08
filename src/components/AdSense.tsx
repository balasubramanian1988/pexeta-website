"use client";
// components/AdSense.tsx: Google AdSense for blog pages only.
// The site-wide <meta name="google-adsense-account"> tag (root layout) and public/ads.txt
// let AdSense verify the site. The ad script loads only where <AdSenseScript /> is rendered (the blog).
import Script from "next/script";
import { useEffect } from "react";

export const ADSENSE_CLIENT = "ca-pub-3978459730827197";

// After the site is approved, create a display ad unit in AdSense (Ads > By ad unit)
// and paste its data-ad-slot number here. While this is empty, no manual slot renders;
// Auto ads, if switched on for the site in AdSense, can still place ads on blog pages.
export const BLOG_AD_SLOT = "";

export function AdSenseScript() {
  return (
    <Script
      id="adsense"
      async
      strategy="afterInteractive"
      crossOrigin="anonymous"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
    />
  );
}

export function AdSlot({ slot = BLOG_AD_SLOT }: { slot?: string }) {
  useEffect(() => {
    if (!slot) return;
    try {
      const w = window as unknown as { adsbygoogle?: unknown[] };
      (w.adsbygoogle = w.adsbygoogle || []).push({});
    } catch {
      /* ad blocked or script not ready */
    }
  }, [slot]);

  if (!slot) return null;
  return (
    <div className="ad-slot" style={{ margin: "32px 0", textAlign: "center" }}>
      <div style={{ fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", color: "#94a3b8", marginBottom: 6 }}>
        Advertisement
      </div>
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
