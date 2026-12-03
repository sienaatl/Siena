"use client";

import siteData from "@/lib/site-data.json";

type RawItem = {
  name?: string | null;
  description?: string | null;
  price?: number | string | null;
  is_vegan?: boolean | null;
  is_gluten_free?: boolean | null;
};
type RawSection = { title?: string | null; subtitle?: string | null; items?: RawItem[] };
type RawTab = {
  id?: string | null;
  label?: string | null;
  description?: string | null;
  subsections?: RawSection[];
};

const CURRENCY = "USD";

function buildMenuSchema() {
  const tabs = (siteData.menuTabs ?? []) as RawTab[];

  const sections = tabs
    .filter((tab) => tab.id !== "weekend-brunch")
    .flatMap((tab) =>
      (tab.subsections ?? []).map((sec) => ({
        "@type": "MenuSection",
        name: [tab.label, sec.title].filter(Boolean).join(" — ") || sec.title,
        ...(sec.subtitle ? { description: sec.subtitle } : {}),
        hasMenuItem: (sec.items ?? [])
          .filter((i) => i.name)
          .map((i) => {
            const diets = [
              ...(i.is_vegan ? ["https://schema.org/VeganDiet"] : []),
              ...(i.is_gluten_free ? ["https://schema.org/GlutenFreeDiet"] : []),
            ];
            return {
              "@type": "MenuItem",
              name: i.name,
              ...(i.description ? { description: i.description } : {}),
              ...(i.price !== null && i.price !== undefined && i.price !== ""
                ? {
                    offers: {
                      "@type": "Offer",
                      price: String(i.price),
                      priceCurrency: CURRENCY,
                    },
                  }
                : {}),
              ...(diets.length === 1
                ? { suitableForDiet: diets[0] }
                : diets.length > 1
                  ? { suitableForDiet: diets }
                  : {}),
            };
          }),
      }))
    );

  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    "@id": "https://sienaatl.com/menus#menu",
    name: "Siena Restaurant & Bar Menus",
    url: "https://sienaatl.com/menus",
    inLanguage: "en-US",
    isPartOf: { "@id": "https://sienaatl.com/#restaurant" },
    hasMenuSection: sections,
  };
}

const MENU_JSON_LD = JSON.stringify(buildMenuSchema());

export default function MenuJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: MENU_JSON_LD }}
    />
  );
}
