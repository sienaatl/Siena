import type { Block, Faq, Reviews } from "@/components/LandingPage";

/**
 * Copy and layout for /catering-alpharetta.
 *
 * Distinct from /private-dining-alpharetta (in-house private dining & group tables).
 * Targets high-intent "Mediterranean catering Alpharetta" and "Italian catering Alpharetta"
 * searches, routing inquiries through /event-inquiry so the team can tailor menus,
 * headcounts, and logistics. Every dish named is verified in lib/site-data.json.
 */

export const H1 = "Mediterranean & Italian Catering in Alpharetta";
export const H1_SCRIPT = "brought to your table";

export const MARQUEE = [
  "Corporate & Office Events",
  "Weddings & Showers",
  "Mezze, Pasta & Grill",
  "Alpharetta & North Fulton",
];

export const INTRO = {
  icon: "/assets/icon_aboutus.svg",
  heading: "Chef-Driven Food for Your Event",
  script: "medi-talian catering",
  paras: [
    "Looking for Mediterranean or Italian catering in Alpharetta? Siena Restaurant &amp; Bar brings the same scratch-made spreads, handmade pasta, wood-fired meats, and desserts served in our Devore Road dining room to your office, home, or venue.",
    "Because our kitchen cooks in a generous sharing-plate style under Executive Chef Baba Estavillo, the menu translates naturally to events—easy to serve, crowd-pleasing across dietary preferences, and built to look as good on a buffet or dining table as it tastes.",
  ],
  cta: { label: "REQUEST A CATERING QUOTE", href: "/event-inquiry" },
};

export const BLOCKS: Block[] = [
  {
    kind: "cards",
    bg: "black",
    icon: "/assets/iconoestrellas.svg",
    heading: "Events We Cater",
    script: "across north fulton",
    intro:
      "We work directly with hosts and event planners across Alpharetta, Roswell, Johns Creek, Milton, and Cumming to tailor menus by headcount and format.",
    cards: [
      {
        title: "Corporate & Executive Events",
        desc: "Boardroom dinners, client appreciation evenings, team milestones, and holiday receptions with reliable timing and effortless setup.",
      },
      {
        title: "Weddings, Showers & Rehearsals",
        desc: "Bridal showers, baby showers, engagement parties, and rehearsal spreads anchored by colorful mezze, pasta, and desserts.",
      },
      {
        title: "Private Home Celebrations",
        desc: "Milestone birthdays, anniversaries, graduations, and family gatherings where you want restaurant-caliber food without spending the day in the kitchen.",
      },
    ],
  },
  {
    kind: "gallery",
    bg: "green",
    icon: "/assets/icon_menu.svg",
    heading: "Signature Catering Favorites",
    script: "built for sharing",
    intro:
      "Every catering menu is customized around your guests. Popular choices draw straight from our live Mediterranean and Italian dinner menu. <a href=\"/menus\">Explore our full menu</a>.",
    items: [
      {
        image: "/assets/Siena_20.03.26-D-Feta.webp",
        alt: "Lavender Whipped Feta and mezze spreads for Mediterranean catering in Alpharetta",
        title: "MEZZE & ANTIPASTI",
        sub: "Lavender Whipped Feta, Hummus & Baba Ghanoush",
        href: "/menus",
      },
      {
        image: "/assets/menu/cavolfiore-croccante.webp",
        alt: "Cavolfiore Croccante crispy cauliflower for event catering in Alpharetta",
        title: "SHAREABLE STARTERS",
        sub: "Cavolfiore Croccante & Calamari Fritti Siena",
        href: "/menus",
      },
      {
        image: "/assets/menu/bucatini-al-pepe-nero.webp",
        alt: "Handmade pasta trays for Italian catering in Alpharetta",
        title: "PASTA & ENTRÉES",
        sub: "Rigatoni alla Vodka, Bucatini, Chicken Tawook & Lamb",
        href: "/menus",
      },
    ],
  },
  {
    kind: "split",
    bg: "black",
    heading: "Flexible for Every Guest",
    script: "dietary-friendly menus",
    image: "/assets/Siena_20.03.26-A-02.webp",
    alt: "Warm dining room at Siena Restaurant & Bar in Alpharetta, Georgia",
    paras: [
      "Mediterranean and Italian cooking makes it simple to feed a mixed crowd without making anyone feel like an afterthought. House-made Hummus della Casa, Baba Ghanoush, Moussaka Fredda, Cavolfiore Croccante, and fresh salads cover <a href=\"/vegetarian-restaurant-alpharetta\">vegetarian</a>, vegan, and gluten-free friendly guests naturally.",
      "Pair those starters with hearty mains—Chicken Tawook, Salmon Limone, Mediterranean Branzino, Braised Lamb Shank, Lamb Chops, or handmade pastas—and finish with Pistachio Baklava Cheesecake or Tiramisu della Casa.",
      "Prefer to host your group at the restaurant instead? See our <a href=\"/private-dining-alpharetta\">private dining and group events page</a>.",
    ],
  },
  {
    kind: "split",
    bg: "green",
    flip: true,
    heading: "How Catering Inquiries Work",
    script: "simple from the start",
    image: "/assets/Siena_20.03.26-A-03.webp",
    alt: "Event table setup at Siena Restaurant & Bar in Alpharetta",
    paras: [
      "Share your event date, estimated guest count, location, and any dietary notes through our <a href=\"/event-inquiry\">event inquiry form</a> or call us at (404) 999-0373.",
      "Co-owner Aida Lemma and our hospitality team will follow up directly with menu recommendations, pricing, and pickup or delivery details tailored to your schedule.",
      "We recommend reaching out at least one to two weeks ahead for larger gatherings, especially during spring celebrations and the <a href=\"/holiday-parties-alpharetta\">holiday party season</a>.",
    ],
  },
  {
    kind: "cards",
    bg: "black",
    icon: "/assets/icon_aboutus.svg",
    heading: "Catering Formats & Service Areas",
    script: "alpharetta & north fulton",
    intro:
      "Prepared fresh in our kitchen at 124 Devore Rd, Alpharetta, GA 30009 and tailored to your event schedule, headcount, and serving style.",
    cards: [
      {
        title: "Pickup & Drop-Off Catering",
        desc: "Convenient scheduled pickup from our Alpharetta kitchen or coordinated drop-off for offices, residences, and local event venues.",
      },
      {
        title: "Family-Style & Buffet Spreads",
        desc: "Generous trays of mezze, handmade pasta, grilled meats, seafood, and desserts designed for easy serving and memorable presentation.",
      },
      {
        title: "North Fulton Coverage",
        desc: "Serving Downtown Alpharetta, Avalon, Windward, Roswell, Johns Creek, Milton, and Cumming with direct coordination from our team.",
      },
    ],
  },
];

export const FAQS: Faq[] = [
  {
    q: "What areas does Siena cater in?",
    a: "We serve Alpharetta and surrounding North Fulton communities including Roswell, Johns Creek, Milton, and Cumming from our kitchen at 124 Devore Rd, Alpharetta, GA 30009.",
  },
  {
    q: "What types of food can we include in a catering order?",
    a: "Catering menus are customized around our Mediterranean and Italian menu—including mezze spreads (Hummus della Casa, Baba Ghanoush, Lavender Whipped Feta), shareable starters, handmade pastas (Rigatoni alla Vodka, Bucatini al Pepe Nero), grilled entrées (Chicken Tawook, Salmon Limone, Lamb Chops), and desserts like Pistachio Baklava Cheesecake and Tiramisu della Casa.",
  },
  {
    q: "Can you accommodate vegetarian, vegan, or gluten-free guests?",
    a: "Yes. Our Mediterranean and Italian menu includes plenty of vegetarian, vegan, and gluten-free friendly options. Let us know about any allergies or dietary requirements when submitting your inquiry.",
  },
  {
    q: "How far in advance should we book catering?",
    a: "We recommend submitting your <a href=\"/event-inquiry\">catering inquiry</a> at least 7–14 days before your event (and earlier for holiday parties or large corporate groups) so our kitchen can plan custom menus and availability.",
  },
  {
    q: "Can we host our event at Siena instead of off-site catering?",
    a: "Yes. We also host private dinners, corporate events, birthdays, and celebrations inside our Alpharetta dining room. Visit our <a href=\"/private-dining-alpharetta\">private dining page</a> or submit an inquiry to compare options.",
  },
];

export const REVIEWS: Reviews = {
  quotes: [
    {
      text: "The combination of incredible Mediterranean cuisine, attentive service, and live music creates a unique atmosphere",
      author: "Chelsea G.",
    },
    { text: "The lamb chops is very flavorful as well as humus n pita bread.", author: "Big O." },
    {
      text: "Food was great I had the Chicken tawook and rice it tasted very fresh and lite",
      author: "Eline P.",
    },
  ],
};

export const PRACTICAL = [
  "Custom Mediterranean & Italian catering menus for Alpharetta, Roswell, Johns Creek & Milton",
  "Vegetarian, vegan, and gluten-free friendly selections available",
  "Direct coordination with our women-led hospitality team at (404) 999-0373",
];

export const CLOSING = {
  heading: "Plan Your Catering Menu",
  script: "tell us about your event",
  paras: [
    "Tell us your date, guest count, and what you have in mind, and our team will put together a Mediterranean and Italian catering spread your guests will talk about.",
    "<a href=\"/event-inquiry\">Submit a catering inquiry</a> or call us at (404) 999-0373.",
  ],
};
