import type { Block, Faq, Reviews } from "@/components/LandingPage";

/**
 * Copy and layout for /new-years-eve-alpharetta.
 *
 * Facts confirmed by the owner (Dec 2026): open New Year's Eve, Thursday December 31,
 * 4 PM to 1 AM; regular dinner menu (no set menu or ticket price); live entertainment;
 * midnight countdown with a champagne toast and party favors; reservations required.
 * Refresh the year and these details each December.
 */

export const H1 = "New Year's Eve 2026 in Alpharetta";
export const H1_SCRIPT = "count down at siena";

export const MARQUEE = [
  "Thursday, December 31",
  "4 PM to 1 AM",
  "Champagne Toast at Midnight",
  "Alpharetta, Georgia",
];

export const INTRO = {
  icon: "/assets/iconoestrellas.svg",
  heading: "Ring In 2027 at Siena",
  script: "dinner, music and midnight",
  paras: [
    "Looking for New Year's Eve dinner in Alpharetta? Siena Restaurant &amp; Bar is open Thursday, December 31 from 4 PM to 1 AM at 124 Devore Rd in downtown Alpharetta, an easy drive from Johns Creek, Milton, Cumming, Duluth, Sandy Springs and north Atlanta.",
    "Come early for a relaxed dinner from our full Mediterranean and Italian menu, or settle in for the night with live entertainment, a midnight countdown, party favors and a champagne toast as the clock turns to 2027. Reservations are required.",
  ],
  cta: { label: "RESERVE YOUR TABLE", href: "/reservations" },
};

export const BLOCKS: Block[] = [
  {
    kind: "split",
    bg: "green",
    heading: "How the Night Runs",
    script: "four to one",
    image: "/assets/events/1779116274229_qew7cz.webp",
    alt: "Cocktails beneath the lit Siena sign on New Year's Eve in Alpharetta",
    paras: [
      "Doors open at 4 PM and the kitchen serves our regular dinner menu, so you can order the dishes you already love: no set menu and no ticket price, you simply pay for what you order.",
      "Early tables suit families and anyone who wants dinner before a party elsewhere. Later tables carry you through live entertainment and into the countdown.",
      "At midnight the room raises a champagne toast together, with party favors on the tables. We stay open until 1 AM.",
    ],
  },
  {
    kind: "gallery",
    bg: "black",
    icon: "/assets/icon_menu.svg",
    heading: "What to Order",
    script: "the full menu is on",
    intro:
      "<a href=\"/tapas-restaurant-alpharetta\">Tapas-style sharing plates</a> make New Year's Eve easy for couples and groups alike. Start with mezze, share a pasta or two, then move to the grill. <a href=\"/menus\">See the full menu</a>.",
    items: [
      {
        image: "/assets/Siena_20.03.26-D-Feta.webp",
        alt: "Whipped feta with grilled bread for New Year's Eve dinner in Alpharetta",
        title: "TO START",
        sub: "Hummus, whipped feta, warm pita",
        href: "/mediterranean-restaurant-alpharetta",
      },
      {
        image: "/assets/menu/rigatoni-alla-vodka.webp",
        alt: "Rigatoni alla vodka for a New Year's Eve dinner at Siena",
        title: "PASTA",
        sub: "House-made Italian classics",
        href: "/italian-restaurant-alpharetta",
      },
      {
        image: "/assets/Siena_20.03.26-D-LambChop-01.webp",
        alt: "Grilled halal lamb chops at Siena in Alpharetta",
        title: "THE GRILL",
        sub: "Lamb chops, skewers, seafood",
        href: "/menus",
      },
    ],
  },
  {
    kind: "cards",
    bg: "green",
    icon: "/assets/iconoestrellas.svg",
    heading: "Who It Suits",
    script: "every kind of table",
    intro: "One room, a few different ways to spend the night.",
    cards: [
      {
        title: "Date Night",
        desc: "A table for two, cocktails and a champagne toast at midnight. See more <a href=\"/date-night-alpharetta\">date night ideas</a>.",
      },
      {
        title: "Friends and Groups",
        desc: "Sharing plates keep a big table together until the countdown. For larger parties, ask about <a href=\"/private-dining-alpharetta\">private dining and group dining</a>.",
      },
      {
        title: "Early Dinner",
        desc: "Come at 4 or 5 PM for a calm dinner before the night gets busy, then head on to wherever the evening takes you.",
      },
    ],
  },
  {
    kind: "split",
    bg: "black",
    flip: true,
    heading: "Book Ahead",
    script: "reservations required",
    image: "/assets/Siena_20.03.26-A-03.webp",
    alt: "Tables set along the windows in the dining room at Siena in Alpharetta, Georgia",
    paras: [
      "New Year's Eve is one of the busiest nights of the year, and reservations are required. Tables closest to midnight go first.",
      "<a href=\"/reservations\">Reserve online</a> or call the restaurant. For a group celebration or a private event, send the details through our <a href=\"/event-inquiry\">event inquiry form</a>.",
      "Free on-site parking at 124 Devore Rd, so nobody has to circle downtown Alpharetta at 11:45 PM.",
    ],
  },
];

export const FAQS: Faq[] = [
  {
    q: "Is Siena open on New Year's Eve?",
    a: "Yes. Siena Restaurant &amp; Bar is open Thursday, December 31, 2026 from 4 PM to 1 AM at 124 Devore Rd, Alpharetta, GA 30009.",
  },
  {
    q: "Is there a special New Year's Eve menu or ticket price?",
    a: "No. We serve our regular Mediterranean and Italian dinner menu all night, with no set menu and no ticket price. You pay for what you order. <a href=\"/menus\">See the menu</a>.",
  },
  {
    q: "What happens at midnight?",
    a: "We count down together with live entertainment, party favors on the tables and a champagne toast as 2027 arrives.",
  },
  {
    q: "Do I need a reservation for New Year's Eve?",
    a: "Yes, reservations are required on New Year's Eve. <a href=\"/reservations\">Reserve online</a> or call <a href=\"tel:+14049990373\">(404) 999-0373</a>. For groups and private events, use the <a href=\"/event-inquiry\">event inquiry form</a>.",
  },
  {
    q: "Where is Siena and is parking free?",
    a: "124 Devore Rd in downtown Alpharetta, with free on-site parking, minutes from Avalon and an easy drive from Johns Creek, Milton, Cumming, Duluth, Sandy Springs and north Atlanta.",
  },
];

/** Quotes taken verbatim from public Yelp reviews, names as the reviewers display them. */
export const REVIEWS: Reviews = {
  quotes: [
    {
      text: "The combination of incredible Mediterranean cuisine, attentive service, and live music creates a unique atmosphere",
      author: "Chelsea G.",
    },
    { text: "The lamb chops is very flavorful as well as humus n pita bread.", author: "Big O." },
  ],
};

export const PRACTICAL = [
  "Open December 31, 4 PM to 1 AM",
  "Reservations required",
  "Free on-site parking at 124 Devore Rd",
];

export const CLOSING = {
  heading: "Save Your Seat for Midnight",
  script: "see you in 2027",
  paras: [
    "Dinner from 4 PM, live entertainment, and a champagne toast at midnight in downtown Alpharetta.",
    "<a href=\"/reservations\">Reserve your New Year's Eve table</a> before the late slots go.",
  ],
};
