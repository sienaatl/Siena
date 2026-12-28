"use client";

import { RESTAURANT_FALLBACK as info } from "@/lib/restaurant";
import { FALLBACK_WEEKDAY_SCHEDULE } from "@/lib/hours";

const restaurantJsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Siena Restaurant & Bar",
  alternateName: ["Siena Restaurant", "Siena ATL"],
  description:
    "A chef-driven Mediterranean and Italian restaurant at 124 Devore Rd in downtown Alpharetta, serving handmade pasta, seafood, shareable plates and signature cocktails. Live music plays Fridays 7–10 PM and Saturdays 6–9 PM (Siena Saturday Social); happy hour is Tuesday–Thursday, 4–6 PM. Reservations and walk-ins welcome.",
  image: "https://sienaatl.com/assets/Siena_20.03.26-A-02.webp",
  logo: "https://sienaatl.com/assets/logo_beige.png",
  "@id": "https://sienaatl.com/#restaurant",
  url: "https://sienaatl.com/",
  telephone: info.phone.replace(/[^\d+]/g, ""),
  priceRange: "$$$",
  menu: "https://sienaatl.com/menus",
  hasMenu: { "@type": "Menu", "@id": "https://sienaatl.com/menus#menu", url: "https://sienaatl.com/menus" },
  servesCuisine: ["Italian", "Mediterranean"],
  acceptsReservations: "https://sienaatl.com/reservations",
  hasMap: info.maps_url,
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Free parking", value: true },
    { "@type": "LocationFeatureSpecification", name: "Wheelchair accessible entrance", value: true },
    { "@type": "LocationFeatureSpecification", name: "Outdoor seating", value: true },
    { "@type": "LocationFeatureSpecification", name: "Private dining", value: true },
    { "@type": "LocationFeatureSpecification", name: "Live music on Fridays and Saturdays", value: true },
    { "@type": "LocationFeatureSpecification", name: "Full cocktail bar", value: true },
  ],
  areaServed: ["Alpharetta", "Johns Creek", "Milton", "Cumming"].map((name) => ({
    "@type": "City",
    name,
    containedInPlace: { "@type": "State", name: "Georgia" },
  })),
  address: {
    "@type": "PostalAddress",
    streetAddress: "124 Devore Rd",
    addressLocality: "Alpharetta",
    addressRegion: "GA",
    postalCode: "30009",
    addressCountry: "US",
  },
  geo: { "@type": "GeoCoordinates", latitude: 34.0681987, longitude: -84.2991968 },
  openingHoursSpecification: Object.entries(FALLBACK_WEEKDAY_SCHEDULE)
    .filter(([, hours]) => !hours.closed)
    .map(([day, hours]) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][Number(day)],
      opens: hours.openTime,
      closes: hours.closeTime,
    })),
  currenciesAccepted: "USD",
  paymentAccepted: "Cash, Credit Card",
  sameAs: [
    "https://www.facebook.com/sienaatl/",
    "https://www.instagram.com/sienaatl/",
    "https://www.tiktok.com/@sienaatl",
    "https://www.threads.net/@sienaatl",
    info.maps_url,
    "https://www.opentable.com/r/siena-restaurant-alpharetta",
    "https://www.awesomealpharetta.com/dine/restaurant/siena-restaurant/",
  ],
  subjectOf: [
    {
      "@type": "NewsArticle",
      name: "Dining Out Tuesdays: Alpharetta's Siena",
      url: "https://www.fox5atlanta.com/news/dining-out-tuesdays-alpharettas-siena",
      publisher: { "@type": "Organization", name: "FOX 5 Atlanta" },
    },
    {
      "@type": "NewsArticle",
      name: "Siena brings Euro-style vibes to Alpharetta",
      url: "https://www.ajc.com/food-and-dining/2026/02/siena-brings-euro-style-vibes-to-alpharetta/",
      publisher: { "@type": "Organization", name: "The Atlanta Journal-Constitution" },
    },
  ],
  potentialAction: [
    {
      "@type": "ReserveAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: "https://sienaatl.com/reservations",
        actionPlatform: [
          "https://schema.org/DesktopWebPlatform",
          "https://schema.org/MobileWebPlatform",
        ],
      },
      result: { "@type": "FoodEstablishmentReservation", name: "Reserve a table at Siena" },
    },
    {
      "@type": "OrderAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: "https://order.toasttab.com/online/sienaatl",
        actionPlatform: [
          "https://schema.org/DesktopWebPlatform",
          "https://schema.org/MobileWebPlatform",
        ],
      },
      deliveryMethod: ["http://purl.org/goodrelations/v1#DeliveryModePickUp"],
    },
  ],
};

const JSON_LD_STRING = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    restaurantJsonLd,
    {
      "@type": "WebSite",
      "@id": "https://sienaatl.com/#website",
      url: "https://sienaatl.com/",
      name: "Siena Restaurant & Bar",
      publisher: { "@id": "https://sienaatl.com/#restaurant" },
      inLanguage: "en-US",
    },
  ],
});

export default function RestaurantJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON_LD_STRING }}
    />
  );
}
