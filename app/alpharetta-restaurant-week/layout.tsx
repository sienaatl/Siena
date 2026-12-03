import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "2026 Restaurant Week Archive",
  description:
    "Archive of Siena’s October 10–17, 2026 Restaurant Week page. The event has ended; see our current menu and dinner reservations.",
  alternates: { canonical: "https://sienaatl.com/alpharetta-restaurant-week" },
  openGraph: {
    title: "2026 Restaurant Week Archive | Siena",
    description:
      "Archive of Siena’s October 10–17, 2026 Restaurant Week page. The event has ended; see our current menu and dinner reservations.",
    url: "https://sienaatl.com/alpharetta-restaurant-week",
    type: "website",
    images: [{ url: "/assets/Siena_20.03.26-A-02.webp", width: 1200, height: 630, alt: "Siena Restaurant & Bar in Alpharetta" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "2026 Restaurant Week Archive | Siena",
    description:
      "Archive of Siena’s October 10–17, 2026 Restaurant Week page. The event has ended; see our current menu and dinner reservations.",
    images: ["/assets/Siena_20.03.26-A-02.webp"],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
