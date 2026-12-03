import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mediterranean Restaurant Near Roswell, GA",
  description:
    "Looking for Mediterranean dining near Roswell? Visit Siena in neighboring Alpharetta for Mediterranean and Italian cuisine, cocktails and date nights.",
  alternates: { canonical: "https://sienaatl.com/mediterranean-restaurant-near-roswell-ga" },
  openGraph: {
    title: "Mediterranean Restaurant Near Roswell, GA | Siena",
    description:
      "A Mediterranean and Italian dining destination in neighboring Alpharetta for guests from Roswell and North Atlanta.",
    url: "https://sienaatl.com/mediterranean-restaurant-near-roswell-ga",
    type: "website",
    images: [{ url: "/assets/Siena_20.03.26-A-02.webp", width: 1200, height: 630, alt: "Siena Restaurant & Bar in Alpharetta" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mediterranean Restaurant Near Roswell, GA | Siena",
    description:
      "A Mediterranean and Italian dining destination in neighboring Alpharetta for guests from Roswell and North Atlanta.",
    images: ["/assets/Siena_20.03.26-A-02.webp"],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
