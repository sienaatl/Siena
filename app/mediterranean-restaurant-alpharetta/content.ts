import type { Block, Faq, Reviews } from "@/components/LandingPage";

/**
 * Copy and layout for /mediterranean-restaurant-alpharetta.
 *
 * Dishes, drinks and hours follow lib/site-data.json.
 */

export const H1 = "Mediterranean Restaurant in Downtown Alpharetta";
export const H1_SCRIPT = "built for sharing";

export const MARQUEE = [
  "Mezze and Sharing Plates",
  "Grilled Skewers",
  "Vegetarian Friendly",
  "Alpharetta, Georgia",
];

export const INTRO = {
  icon: "/assets/icono_about1.svg",
  heading: "Mediterranean Dinner, Made for Sharing",
  script: "medi-talian",
  paras: [
    "Siena serves Mediterranean food made for sharing: house-made dips, flame-grilled lamb and chicken, fresh <a href=\"/seafood-restaurant-alpharetta\">branzino</a> and handmade pasta. Join us for dinner Tuesday through Sunday from 4 PM at 124 Devore Rd, with free parking on site.",
    "Explore our <a href=\"/menus\">dinner and drinks menu</a>, plan a <a href=\"/date-night-alpharetta\">date night</a> or see the <a href=\"/gallery\">dining room and food photos</a> before you visit.",
  ],
  cta: { label: "SEE THE MENU", href: "/menus" },
};

export const BLOCKS: Block[] = [
  {
    kind: "split",
    bg: "green",
    heading: "Ingredients That Taste Like Themselves",
    script: "how the kitchen works",
    image: "/assets/menu/hummus-della-casa.webp",
    alt: "Hummus della Casa with chickpeas and grilled pita at Siena, a Mediterranean restaurant in Alpharetta",
    paras: [
      "Mediterranean food is built on fresh, simple things: olive oil, lemon, herbs, grilled meat and a lot of vegetables. The kitchen at Siena takes that idea and runs with it.",
      "The kitchen builds plates around bold, clean flavor, and co-owner and manager Aida Lemma keeps the room warm, leading the women-led team that opened Siena in December 2025.",
      "You get the best of two food cultures that already share a coastline, a love of olive oil and a habit of long, happy meals with good company. <a href=\"/about-us\">More about how Siena started</a>.",
    ],
  },
  {
    kind: "split",
    bg: "black",
    flip: true,
    heading: "Start With Mezze",
    script: "put it in the middle",
    image: "/assets/Siena_20.03.26-D-Feta.webp",
    alt: "Whipped feta with edible flowers and char-grilled bread at a Mediterranean restaurant in Alpharetta",
    paras: [
      "Put a few plates in the middle of the table. Try Hummus della Casa with crispy chickpeas, fire-roasted Baba Ghanoush, or Lavender Whipped Feta with honey and char-grilled focaccia.",
      "Add Polpo alla Griglia, our slow-braised octopus finished over an open flame.",
    ],
  },
  {
    kind: "gallery",
    bg: "green",
    icon: "/assets/icon_menu.svg",
    heading: "From the Grill and the Sea",
    script: "save room for dessert",
    intro:
      "Finish with Pistachio Baklava Cheesecake or Tiramisu della Casa. <a href=\"/menus\">See the full menu</a>.",
    items: [
      {
        image: "/assets/Siena_20.03.26-D-LambChop-01.webp",
        alt: "Lamb chops on the Mediterranean menu at Siena in Alpharetta",
        title: "LAMB CHOPS",
        sub: "48-hour marinade, flame-grilled, rice pilaf and tahini aioli",
        href: "/menus?tab=main-menu",
      },
      {
        image: "/assets/menu/chicken-tawook.webp",
        alt: "Chicken tawook with basmati rice pilaf at Siena, a Mediterranean restaurant in Alpharetta",
        title: "CHICKEN TAWOOK",
        sub: "48-hour yogurt marinade, open flame",
        href: "/menus?tab=main-menu",
      },
      {
        image: "/assets/menu/braised-lamb-shank.webp",
        alt: "Braised lamb shank with crispy onions at Siena Restaurant & Bar, Alpharetta",
        title: "BRAISED LAMB SHANK",
        sub: "Slow-braised four hours, creamy potato purée",
        href: "/menus?tab=main-menu",
      },
      {
        image: "/assets/menu/mediterranean-branzino-v2.webp",
        alt: "Mediterranean branzino at Siena in downtown Alpharetta",
        title: "MEDITERRANEAN BRANZINO",
        sub: "Roasted red pepper sauce, seasonal potatoes and greens",
        href: "/menus?tab=main-menu",
      },
      {
        image: "/assets/menu/pistachio-baklava-cheesecake.webp",
        alt: "Pistachio baklava cheesecake at Siena in downtown Alpharetta",
        title: "BAKLAVA CHEESECAKE",
        sub: "Pistachio knafeh butter and crushed pistachios",
        href: "/menus?tab=main-menu",
      },
    ],
  },
  {
    kind: "split",
    bg: "black",
    heading: "Eating Lighter, Without Losing Flavor",
    script: "and plenty meat-free",
    image: "/assets/menu/watermelon-feta-salad.webp",
    alt: "Watermelon and feta salad with arugula and pistachios at Siena in Alpharetta",
    paras: [
      "Mediterranean food has a reputation for being good for you, and there is truth in it. Vegetables, olive oil, grilled proteins, fresh herbs.",
      "The watermelon and feta salad is arugula, watermelon, feta and pistachios with a balsamic glaze, light and bright. The Mediterranean garden salad brings cucumber, cherry tomatoes, Kalamata olives and feta. Baba ghanoush, fire-roasted eggplant with tahini and lemon, is the other dip worth ordering.",
      "Between the dips, the whipped feta, the cauliflower, the salads and the two pastas, you can build a full meal without touching the meat menu. And because everything is shareable, mixed tables eat side by side with no fuss.",
    ],
  },
  {
    kind: "split",
    bg: "green",
    flip: true,
    heading: "Plan Your Evening",
    script: "upscale, not stiff",
    image: "/assets/Siena_20.03.26-A-04.webp",
    alt: "The bar at Siena Restaurant & Bar in Alpharetta, with orange leather stools and a stocked back bar",
    paras: [
      "Happy hour runs <a href=\"/happy-hour-alpharetta\">Tuesday–Thursday, 4–6 PM</a>. Live music plays <a href=\"/live-music-fridays\">Fridays, 7–10 PM</a>. Pair dinner with a Monaco or Lady Godiva from our <a href=\"/cocktail-bar-alpharetta\">signature cocktail list</a>.",
      "We're minutes from Avalon and Ameris Bank Amphitheatre, and a short drive from Milton, <a href=\"/mediterranean-restaurant-near-roswell-ga\">Roswell</a>, Johns Creek and Cumming.",
      "<a href=\"/reservations\">Reserve a table</a> for your evening.",
    ],
  },
  {
    kind: "cards",
    bg: "black",
    icon: "/assets/iconoestrellas.svg",
    heading: "Who It Suits",
    script: "find your night",
    cards: [
      {
        title: "Date Night",
        desc: "The lighting, the music and the shareable plates make it easy to relax and talk. <a href=\"/date-night-alpharetta\">More on date night</a>.",
      },
      {
        title: "Groups",
        desc: "Sharing plates were made for a full table. Order a spread and let everyone reach in. Near Avalon, so it works before or after a show.",
      },
      {
        title: "Celebrations",
        desc: "Birthdays, anniversaries and good news all fit. Siena also hosts <a href=\"/private-dining-alpharetta\">private dining</a>, and there is a <a href=\"/birthday-dinner-alpharetta\">birthday dinner</a> page if that is the occasion.",
      },
    ],
  },
];

export const FAQS: Faq[] = [
  {
    q: "Is parking available at Siena?",
    a: "Yes. Free parking is available at Siena, 124 Devore Rd, Alpharetta, GA 30009. <a href=\"/contact-us\">Find directions and contact details</a> before your visit.",
  },
  {
    q: "What kind of Mediterranean food does Siena serve?",
    a: "Mezze and sharing plates alongside grilled skewers. Hummus della Casa, baba ghanoush, lavender whipped feta, crispy cauliflower, chicken tawook, lamb chops, braised lamb shank and the watermelon and feta salad. Italian dishes and house-made pasta sit on the same menu.",
  },
  {
    q: "Is there much for vegetarians?",
    a: "Yes. Between the hummus, baba ghanoush, whipped feta, crispy cauliflower, the salads and the pastas you can build a full meal without meat. Because everything is shareable, mixed groups eat together easily.",
  },
  {
    q: "Do I need to book?",
    a: "Reservations are recommended for Friday and Saturday dinner. Walk-ins are welcome subject to availability. <a href=\"/reservations\">Book a table here</a>.",
  },
  {
    q: "Where is Siena located in Alpharetta?",
    a: "124 Devore Rd, Alpharetta, GA 30009, in downtown Alpharetta near Avalon and the Ameris Bank Amphitheatre. A short drive from Roswell, Johns Creek, Milton and Cumming.",
  },
  {
    q: "What are the opening hours?",
    a: "Closed Monday. Tuesday to Thursday 4pm to 10pm, Friday and Saturday 4pm to midnight, Sunday 4pm to 10pm.",
  },
  {
    q: "Is there live music?",
    a: "Live music plays on <a href=\"/live-music-fridays\">Friday nights</a> from 7 to 10pm, with a different act each week, alongside the full cocktail, wine and spirits list.",
  },
];

/** Quotes taken verbatim from public Yelp reviews, names as the reviewers display them. */
export const REVIEWS: Reviews = {
  quotes: [
    {
      text: "Food was great I had the Chicken tawook and rice it tasted very fresh and lite",
      author: "Eline P.",
    },
    { text: "The lamb chops is very flavorful as well as humus n pita bread.", author: "Big O." },
    {
      text: "The combination of incredible Mediterranean cuisine, attentive service, and live music creates a unique atmosphere",
      author: "Chelsea G.",
    },
  ],
};

export const PRACTICAL = [
  "Step-free entrance and accessible parking near the door",
  "Minutes from Avalon and the Ameris Bank Amphitheatre",
  "Free parking and walk-ins welcome",
];

export const CLOSING = {
  heading: "Come and See Us",
  script: "the table is set",
  paras: [
    "Ready for a Mediterranean restaurant in Alpharetta where the plates go in the middle and the night runs long? Siena is a few minutes from <a href=\"/restaurants-near-avalon-alpharetta\">Avalon</a>.",
    "<a href=\"/reservations\">Book your table</a> and come share a spread of mezze, skewers and something from the bar.",
  ],
};
