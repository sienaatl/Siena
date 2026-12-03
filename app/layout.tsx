import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import Header from "../components/header";
import Footer from "../components/footer";
import ScrollToTop from "../components/ScrollToTop";
import LazyBackgrounds from "../components/LazyBackgrounds";
import LocalSeoLinks from "../components/LocalSeoLinks";
import RestaurantJsonLd from "../components/RestaurantJsonLd";

const GTM_ID = "GTM-N593KQGJ";
// GTM in turn loads Facebook Pixel, Google Ads, Doubleclick, etc. — none of
// it is needed before the user does anything, and Lighthouse's TBT window
// covers the trace all the way to network-quiet, so even a lazyOnload script
// (fires on window 'load') was still landing inside the measured window and
// tanking desktop TBT. Instead we only insert the real GTM/TikTok script
// tags on the user's first interaction, with a 5s idle fallback so page-view
// tracking still fires for visitors who never interact. loadGTM preserves any
// confirmation events queued before the tag manager is ready.


export const viewport: Viewport = {
  themeColor: "#1B312E",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://sienaatl.com"),
  title: {
    default: "Siena Restaurant Alpharetta | Mediterranean & Italian",
    template: "%s | Siena",
  },
  description:
    "Siena Restaurant in Alpharetta serves Mediterranean and Italian food, handmade pasta, seafood and crafted cocktails. Free parking. Reserve a table.",
  keywords: [
    "Siena Restaurant",
    "Italian Restaurant Alpharetta",
    "Mediterranean Restaurant Alpharetta",
    "Mediterranean Italian Restaurant",
    "Restaurants in Alpharetta GA",
    "Mediterranean Food Alpharetta",
    "Date Night Alpharetta",
    "Private Dining Alpharetta",
  ],
  authors: [{ name: "Siena Restaurant" }],
  creator: "Siena Restaurant",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sienaatl.com",
    siteName: "Siena Restaurant",
    title: "Siena Restaurant Alpharetta | Mediterranean & Italian",
    description:
      "Siena Restaurant in Alpharetta serves Mediterranean and Italian food, handmade pasta, seafood and crafted cocktails. Free parking. Reserve a table.",
    images: [{ url: "/assets/Siena_20.03.26-A-02.webp", width: 1200, height: 630, alt: "Siena Restaurant in Alpharetta, Georgia" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Siena Restaurant Alpharetta | Mediterranean & Italian",
    description: "Siena Restaurant in Alpharetta serves Mediterranean and Italian food, handmade pasta, seafood and crafted cocktails. Free parking. Reserve a table.",
    images: ["/assets/Siena_20.03.26-A-02.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  alternates: { canonical: "https://sienaatl.com" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* The @font-face rules live in globals.css, so these are only discovered
            after the stylesheet parses. Preloading the two fonts used above the
            fold pulls that forward and cuts the swap flash. */}
        <link rel="preload" href="/fonts/Urbanist-Variable.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/Fraunces-Variable.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <RestaurantJsonLd />
        {/* Microsoft Clarity tracking code */}
        <Script
          id="clarity-script"
          strategy="afterInteractive"
          src="/scripts/siena-clarity.js"
        />
      </head>
      <body>
        {/* Attaches interaction listeners (cheap) that don't themselves fetch
            anything; the actual GTM/TikTok script tags load on first
            interaction or a 5s fallback — see /scripts/siena-analytics.js. */}
        <Script id="deferred-analytics" strategy="afterInteractive" src="/scripts/siena-analytics.js" />
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        <Header />
        {children}
        <LocalSeoLinks />
        <Footer />
        <ScrollToTop />

        <LazyBackgrounds />
      </body>
    </html>
  );
}
