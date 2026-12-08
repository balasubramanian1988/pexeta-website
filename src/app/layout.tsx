import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Analytics from "./analytics";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.pexeta.in"),
  other: { 'google-adsense-account': 'ca-pub-3978459730827197' },
  title: {
    default: "Pexeta.in | Amazon & Omnichannel E-commerce Growth Agency",
    template: "%s | Pexeta",
  },
  description:
    "Scale your brand across Amazon, Flipkart, Blinkit, and Zepto. Pexeta manages ₹5 Cr+ monthly revenue for 40+ brands.",
  openGraph: {
    title: "Pexeta.in | Amazon & Omnichannel E-commerce Growth Agency",
    description:
      "Scale your brand across Amazon, Flipkart, Blinkit, and Zepto. Pexeta manages ₹5 Cr+ monthly revenue for 40+ brands.",
    url: "https://www.pexeta.in",
    siteName: "Pexeta",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${jakarta.variable} ${inter.variable} antialiased`}>
        <Analytics />
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
