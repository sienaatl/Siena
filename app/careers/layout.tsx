import type { Metadata } from "next";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "Hiring Servers, Bartenders & Cooks in Alpharetta",
  description:
    "Join Siena's women-led team in Alpharetta. Hiring hosts, servers, bartenders and kitchen staff year-round, with steady evening shifts and free parking. Apply today.",
  openGraph: {
    title: "Hiring Servers, Bartenders & Cooks in Alpharetta | Siena",
    description:
      "Join Siena's women-led team in Alpharetta. Hiring hosts, servers, bartenders and kitchen staff year-round, with steady evening shifts and free parking. Apply today.",
    url: "https://sienaatl.com/careers",
    images: [{ url: "/assets/Siena_20.03.26-P-01.webp", alt: "Siena Restaurant team" }],
  },
  alternates: { canonical: "https://sienaatl.com/careers" },
};

export default function CareersLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BreadcrumbSchema trail={[{ name: "Careers", path: "/careers" }]} />
      {children}
    </>
  );
}
