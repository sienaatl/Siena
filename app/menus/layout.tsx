import type { Metadata } from "next";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import MenuJsonLd from "@/components/MenuJsonLd";

export const metadata: Metadata = {
  title: { absolute: "Siena Restaurant Menu | Mediterranean & Italian, Alpharetta" },
  description:
    "Browse the Siena Restaurant menu in Alpharetta: Mediterranean and Italian dinner, pasta, seafood, small plates and cocktails. Happy hour Tue–Thu, 4–6 PM.",
  openGraph: {
    title: "Siena Restaurant Alpharetta Menu | Mediterranean Dinner Menu",
    description:
      "Browse the Siena Restaurant menu in Alpharetta: Mediterranean and Italian dinner, pasta, seafood, small plates and cocktails. Happy hour Tue–Thu, 4–6 PM.",
    url: "https://sienaatl.com/menus",
    images: [{ url: "/assets/Siena_20.03.26-PS-NarissaChickenLolipapas.webp", alt: "Siena menu dishes" }],
  },
  keywords: [
    "Siena Restaurant Alpharetta Menu",
    "Best Menu for Mediterranean Food",
    "Alpharetta Restaurants Menu",
    "Best Mediterranean Restaurants Menu",
    "Mediterranean Tapas Dishes",
    "Mediterranean Dinner Menu",
  ],
  alternates: { canonical: "https://sienaatl.com/menus" },
};

export default function MenuLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BreadcrumbSchema trail={[{ name: "Menus", path: "/menus" }]} />
      <MenuJsonLd />
      {children}
    </>
  );
}
