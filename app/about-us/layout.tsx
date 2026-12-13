import type { Metadata } from "next";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

export const metadata: Metadata = {
  title: { absolute: "About Siena | Mediterranean & Italian Restaurant in Alpharetta" },
  description:
    "The story behind Siena on Devore Rd: handmade pasta, mezze and seafood for sharing, Friday live music and free parking. Reserve a table.",
  openGraph: {
    title: "About Siena | Mediterranean & Italian Restaurant in Alpharetta",
    description:
      "The story behind Siena on Devore Rd: handmade pasta, mezze and seafood for sharing, Friday live music and free parking. Reserve a table.",
    url: "https://sienaatl.com/about-us",
    images: [{ url: "/assets/Siena_20.03.26-A-03.webp", alt: "Siena Restaurant interior" }],
  },
  alternates: { canonical: "https://sienaatl.com/about-us" },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BreadcrumbSchema trail={[{ name: "About Us", path: "/about-us" }]} />
      {children}
    </>
  );
}
