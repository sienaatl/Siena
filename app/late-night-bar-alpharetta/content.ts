import type { Block, Faq, Reviews } from "@/components/LandingPage";

/**
 * Copy and layout for /late-night-bar-alpharetta.
 *
 * Distinct from /cocktail-bar-alpharetta (which covers the full drink program) and
 * /happy-hour-alpharetta (early evening). Focused on Friday & Saturday midnight hours,
 * after-concert / after-dinner drinks near Avalon and Ameris Bank Amphitheatre, and
 * late-evening small plates. Every drink and dish named is verified in lib/site-data.json.
 */

export const H1 = "Late-Night Bar in Alpharetta";
export const H1_SCRIPT = "open until midnight";

export const MARQUEE = [
  "Open Until 12 AM Fri & Sat",
  "Craft Cocktails & Wine",
  "Live Music Fridays",
  "Free On-Site Parking",
];

export const INTRO = {
  icon: "/assets/icono_123.svg",
  heading: "Alpharetta After Ten",
  script: "no rush to leave",
  paras: [
    "Most kitchens and lounges in North Fulton start stacking chairs by 9:30 PM. Siena Restaurant &amp; Bar stays open until midnight every Friday and Saturday at 124 Devore Rd—minutes from <a href=\"/restaurants-near-avalon-alpharetta\">Avalon</a> and the Ameris Bank Amphitheatre.",
    "Whether you are looking for a nightcap after a show, a second round after dinner, or an upscale spot where you can actually hear your table, pull up a seat at the bar. Walk-ins are welcome as space allows.",
  ],
  cta: { label: "VIEW LIBATIONS", href: "/menus?tab=libations" },
};

export const BLOCKS: Block[] = [
  {
    kind: "gallery",
    bg: "green",
    icon: "/assets/icon_menus.svg",
    heading: "Late-Night Pours",
    script: "built for the second round",
    intro:
      "Twelve house cocktails, three zero-proof cocktails, thirty wines, and sixty-three spirits—poured with the same care at 11 PM as at 5 PM. <a href=\"/menus?tab=libations\">Browse the full bar menu</a>.",
    items: [
      {
        image: "/assets/Siena_20.03.26-LS-TiramisuEspressoMartini.webp",
        alt: "Espresso martini poured at Siena, a late-night bar in Alpharetta",
        title: "ESPRESSO MARTINI",
        sub: "Vodka, espresso, coffee liqueur, Baileys",
        href: "/menus?tab=libations",
      },
      {
        image: "/assets/Siena_20.03.26-PS-SienaMargarita-01.webp",
        alt: "Siena Margarita served late at Siena Restaurant & Bar in Alpharetta",
        title: "SIENA MARGARITA",
        sub: "Tequila blanco, crème de cassis, agave",
        href: "/menus?tab=libations",
      },
      {
        image: "/assets/Siena_20.03.26-LS-MatchaMartini-01.webp",
        alt: "Matcha martini with Haku vodka at a late-night bar in Alpharetta",
        title: "MATCHA MARTINI",
        sub: "Haku vodka, matcha, salted vanilla",
        href: "/menus?tab=libations",
      },
    ],
  },
  {
    kind: "split",
    bg: "black",
    heading: "Friday & Saturday Until 12 AM",
    script: "how the weekend runs",
    image: "/assets/Siena_20.03.26-A-06.webp",
    alt: "The dimly lit bar at Siena Restaurant & Bar in Alpharetta on a weekend night",
    paras: [
      "On Fridays, <a href=\"/live-music-fridays\">Live Music Fridays</a> runs from 7:00 PM to 10:00 PM, setting up an energetic room that stays open for cocktails, wine, and conversation until midnight.",
      "Saturdays stay open until 12:00 AM as well—ideal for late dinner plans, <a href=\"/date-night-alpharetta\">date night</a>, or stopping in after a concert at <a href=\"/restaurants-near-ameris-bank-amphitheatre\">Ameris Bank Amphitheatre</a> without fighting downtown parking.",
      "Tuesday through Thursday and Sunday, the bar and dining room stay open until 10:00 PM (closed Mondays).",
    ],
  },
  {
    kind: "split",
    bg: "green",
    flip: true,
    heading: "Small Plates & Desserts",
    script: "worth ordering late",
    image: "/assets/Siena_20.03.26-D-Feta.webp",
    alt: "Lavender Whipped Feta and small plates served at Siena in Alpharetta",
    paras: [
      "Late-night drinks are better with real food on the table. Share Mediterranean and Italian small plates like Lavender Whipped Feta, Hummus della Casa, Cavolfiore Croccante (crispy cauliflower), or Calamari Fritti Siena.",
      "If you are stopping by for a nightcap and something sweet, pair an espresso martini or cognac with Pistachio Baklava Cheesecake, Tiramisu della Casa, or Pistachio Crème Brûlée. <a href=\"/menus\">See the full menu</a>.",
    ],
  },
  {
    kind: "cards",
    bg: "black",
    icon: "/assets/iconoestrellas.svg",
    heading: "Why Guests Finish the Night Here",
    script: "easy logistics",
    cards: [
      {
        title: "Free On-Site Parking",
        desc: "No valet lines or parking decks. Pull right into our lot at 124 Devore Rd, minutes from Avalon and Downtown Alpharetta.",
      },
      {
        title: "Full Bar & Zero-Proof",
        desc: "Signature cocktails like Monaco and Lady Godiva, sixty-three spirits, thirty wines, and crafted zero-proof drinks (Night Bloom, Amalfi Beach, Magenta).",
      },
      {
        title: "Walk-Ins Welcome",
        desc: "Pull up a bar seat anytime space allows, or reserve a table online if you are bringing a group after a show or dinner.",
      },
    ],
  },
];

export const FAQS: Faq[] = [
  {
    q: "How late is the bar open at Siena in Alpharetta?",
    a: "Siena Restaurant &amp; Bar is open until 12:00 AM (midnight) on Friday and Saturday, and until 10:00 PM Tuesday through Thursday and Sunday. We are closed on Mondays.",
  },
  {
    q: "Do I need a reservation for late-night drinks?",
    a: "No. Walk-in guests are welcome at the bar whenever seats are available. If you prefer a guaranteed table for a group on Friday or Saturday night, you can <a href=\"/reservations\">book online</a>.",
  },
  {
    q: "Is Siena close to Ameris Bank Amphitheatre and Avalon for after-show drinks?",
    a: "Yes. We are at 124 Devore Rd, Alpharetta, GA 30009—just minutes from both Avalon and Ameris Bank Amphitheatre, with free on-site parking.",
  },
  {
    q: "Do you have live music on weekends?",
    a: "Yes. <a href=\"/live-music-fridays\">Live Music Fridays</a> runs every Friday from 7:00 PM to 10:00 PM, and the bar stays open until midnight.",
  },
  {
    q: "Are there non-alcoholic cocktails available late at night?",
    a: "Yes. We serve crafted zero-proof cocktails including Night Bloom, Amalfi Beach, and Magenta alongside our full cocktail, wine, and spirits list.",
  },
];

export const REVIEWS: Reviews = {
  quotes: [
    {
      text: "The combination of incredible Mediterranean cuisine, attentive service, and live music creates a unique atmosphere",
      author: "Chelsea G.",
    },
    {
      text: "The lamb chops is very flavorful as well as humus n pita bread.",
      author: "Big O.",
    },
    {
      text: "Food was great I had the Chicken tawook and rice it tasted very fresh and lite",
      author: "Eline P.",
    },
  ],
};

export const PRACTICAL = [
  "Open until 12:00 AM Friday & Saturday (10:00 PM Tue–Thu & Sun; closed Mondays)",
  "Walk-ins welcome at the bar as seating allows",
  "Free on-site parking & step-free entrance at 124 Devore Rd",
];

export const CLOSING = {
  heading: "Stay for One More",
  script: "open until midnight",
  paras: [
    "Craft cocktails, small plates, and an upscale room that does not rush you out on Friday and Saturday nights.",
    "<a href=\"/reservations\">Reserve a table</a> ahead of time or walk right up to the bar.",
  ],
};
