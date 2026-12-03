import type { Metadata } from "next";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import { FAQS } from "./content";

export const metadata: Metadata = {
  title: "Mediterranean & Italian Catering in Alpharetta",
  description:
    "Siena Restaurant & Bar offers Mediterranean and Italian catering in Alpharetta for corporate events, weddings, showers, and private parties. Request a custom quote.",
  alternates: { canonical: "/catering-alpharetta" },
  openGraph: {
    title: "Mediterranean & Italian Catering in Alpharetta | Siena",
    description:
      "Chef-driven Mediterranean and Italian catering in Alpharetta, Roswell, Johns Creek, and Milton. Mezze spreads, handmade pasta, grilled entrées, and desserts.",
    url: "https://sienaatl.com/catering-alpharetta",
    type: "website",
    images: [{ url: "https://sienaatl.com/assets/Siena_20.03.26-D-Feta.webp" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mediterranean & Italian Catering in Alpharetta | Siena",
    description:
      "Mediterranean and Italian catering in Alpharetta for corporate gatherings, celebrations, and private events.",
    images: ["https://sienaatl.com/assets/Siena_20.03.26-D-Feta.webp"],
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
      <BreadcrumbSchema trail={[{ name: "Catering in Alpharetta", path: "/catering-alpharetta" }]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      {children}
    </>
  );
}
