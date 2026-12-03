import type { Metadata } from "next";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import { FAQS } from "./content";

export const metadata: Metadata = {
  title: "Late-Night Bar in Alpharetta | Open Until Midnight",
  description:
    "Looking for a late-night bar in Alpharetta? Siena is open until 12:00 AM Friday and Saturday with craft cocktails, wine, small plates, and free parking.",
  alternates: { canonical: "/late-night-bar-alpharetta" },
  openGraph: {
    title: "Late-Night Bar in Alpharetta | Open Until Midnight | Siena",
    description:
      "Open until midnight Friday and Saturday at 124 Devore Rd. Craft cocktails, Mediterranean small plates, Friday live music, and free on-site parking.",
    url: "https://sienaatl.com/late-night-bar-alpharetta",
    type: "website",
    images: [{ url: "https://sienaatl.com/assets/hero3.webp" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Late-Night Bar in Alpharetta | Siena Restaurant & Bar",
    description:
      "Open until 12:00 AM Friday and Saturday with craft cocktails, small plates, and free parking near Avalon.",
    images: ["https://sienaatl.com/assets/hero3.webp"],
  },
};

const plain = (html: string) => html.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

export default function Layout({ children }: { children: React.ReactNode }) {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: plain(f.a) },
    })),
  };

  return (
    <>
      <BreadcrumbSchema trail={[{ name: "Late-Night Bar in Alpharetta", path: "/late-night-bar-alpharetta" }]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      {children}
    </>
  );
}
