import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Birthday Dinner in Alpharetta, GA",
  description: "Celebrate a birthday dinner at Siena in Alpharetta with Mediterranean-inspired cuisine, cocktails, wine and an elevated atmosphere.",
  alternates: { canonical: "https://sienaatl.com/birthday-dinner-alpharetta" },
  openGraph: {
    title: "Birthday Dinner in Alpharetta | Siena",
    description: "Celebrate birthdays and special occasions at Siena in Alpharetta, Georgia.",
    url: "https://sienaatl.com/birthday-dinner-alpharetta",
    type: "website",
    images: [{ url: "/assets/Siena_20.03.26-A-02.webp", width: 1200, height: 630, alt: "Siena Restaurant & Bar in Alpharetta" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Birthday Dinner in Alpharetta | Siena",
    description: "Celebrate birthdays and special occasions at Siena in Alpharetta, Georgia.",
    images: ["/assets/Siena_20.03.26-A-02.webp"],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
