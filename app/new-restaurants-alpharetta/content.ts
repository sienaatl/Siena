import type { Block, Faq, Reviews } from "@/components/LandingPage";

/**
 * Copy and layout for /new-restaurants-alpharetta.
 *
 * Siena opened in December 2025, so the "new" framing is time-limited and the page
 * should be reviewed during 2027. Dishes and hours follow lib/site-data.json.
 */

export const H1 = "One of the New Restaurants in Alpharetta";
export const H1_SCRIPT = "opened december 2025";

export const MARQUEE = [
  "Opened December 2025",
  "Medi-Talian Kitchen",
  "Women-Led Team",
  "Alpharetta, Georgia",
];

export const INTRO = {
  icon: "/assets/icono_123.svg",
  heading: "Worth Being First To",
  script: "still finding its regulars",
  paras: [
    "Alpharetta gets new restaurants often, and most of them are a version of something already here. Siena Restaurant &amp; Bar opened in December 2025 at 124 Devore Rd, a few minutes from Avalon, and it is not. It is a Mediterranean and Italian dinner restaurant with a full cocktail bar, free on-site parking and live music on Fridays and Saturdays.",
    "The kitchen puts Italian and Mediterranean cooking on one menu and calls it Medi-talian. House-made pasta next to hummus. Lamb chops next to rigatoni. All of it <a href=\"/tapas-restaurant-alpharetta\">tapas-style</a>, so a table orders a spread and passes it around.",
  ],
  cta: { label: "SEE THE MENU", href: "/menus" },
};

export const BLOCKS: Block[] = [
  {
    kind: "split",
    bg: "green",
    heading: "What Opened Here",
    script: "the short version",
    image: "/assets/Siena_20.03.26-A-06.webp",
    alt: "The dining room and bar at Siena Restaurant & Bar, a new restaurant in Alpharetta, Georgia",
    paras: [
      "Siena is a women-led restaurant. Co-owner and manager Aida Lemma runs the floor. That is not a detail on a wall somewhere, it shows up in how the room feels and how the food arrives.",
      "The space is warm and a little dramatic. Bold lighting, room to talk, upscale without anyone being stiff about it. Nice jeans or your best outfit, both work.",
      "It opened in December 2025, and the kitchen is the reason to go rather than the novelty. <a href=\"/about-us\">More about how it started</a>.",
    ],
  },
  {
    kind: "gallery",
    bg: "black",
    icon: "/assets/icon_menu.svg",
    heading: "What to Order First",
    script: "if it is your first visit",
    intro:
      "Because everything is built for sharing, a first visit works best as a spread rather than one plate each. Order four or five things between two and you will have tasted most of what Siena does. <a href=\"/menus\">See the full menu</a>.",
    items: [
      {
        image: "/assets/menu/rigatoni-alla-vodka.webp",
        alt: "Rigatoni alla vodka with burrata at a new restaurant in Alpharetta",
        title: "THE PASTA",
        sub: "Made in house, worth the visit alone",
        href: "/italian-restaurant-alpharetta",
      },
      {
        image: "/assets/Siena_20.03.26-D-Feta.webp",
        alt: "Whipped feta with char-grilled bread at Siena in Alpharetta",
        title: "THE MEZZE",
        sub: "Hummus, whipped feta, crispy cauliflower",
        href: "/mediterranean-restaurant-alpharetta",
      },
      {
        image: "/assets/Siena_20.03.26-D-LambChop-01.webp",
        alt: "Grilled lamb chops at Siena Restaurant & Bar in Alpharetta",
        title: "LAMB CHOPS",
        sub: "The one people come back for",
        href: "/menus?tab=main-menu",
      },
    ],
  },
  {
    kind: "split",
    bg: "green",
    flip: true,
    heading: "Not the Usual New Opening",
    script: "two kitchens, one menu",
    image: "/assets/menu/chicken-tawook.webp",
    alt: "Chicken tawook with rice pilaf, a Mediterranean plate at a new Alpharetta restaurant",
    paras: [
      "Most places pick a lane. Italian or Mediterranean, one or the other. Siena runs both on the same menu and lets you order across them in one sitting.",
      "So a table can have rigatoni alla vodka and calamari fritti sitting next to hummus, chicken tawook and a watermelon and feta salad. Two food cultures that already share a coastline, an olive oil habit and a fondness for long meals.",
      "It sounds like it should not work. It does, and it is the reason first visits turn into second ones.",
    ],
  },
  {
    kind: "cards",
    bg: "black",
    icon: "/assets/iconoestrellas.svg",
    heading: "Before You Come",
    script: "three useful things",
    cards: [
      {
        title: "Book the Weekend for Music",
        desc: "Live music plays on Fridays from 7 to 10pm, with live guitar at Siena Saturday Social from 6 to 9pm. <a href=\"/live-music-fridays\">See the live music nights</a>.",
      },
      {
        title: "It Is Evenings",
        desc: "The kitchen opens at 4pm and runs to midnight on Friday and Saturday. Closed Monday. Siena does not currently serve lunch or brunch.",
      },
      {
        title: "Come Hungry",
        desc: "Sharing plates means ordering more things than feels sensible. That is the correct amount. <a href=\"/reservations\">Book a table</a>.",
      },
    ],
  },
  {
    kind: "split",
    bg: "green",
    heading: "Where It Sits",
    script: "on devore rd near avalon",
    image: "/assets/Siena_20.03.26-A-05.webp",
    alt: "The entrance and host stand at Siena Restaurant & Bar on Devore Rd in Alpharetta",
    paras: [
      "124 Devore Rd places Siena right alongside the top <a href=\"/downtown-alpharetta-restaurants\">downtown Alpharetta restaurants</a>, minutes from Avalon and the <a href=\"/restaurants-near-ameris-bank-amphitheatre\">Ameris Bank Amphitheatre</a>. It works as a stop before a show or after an afternoon out.",
      "It is a short drive from Roswell, Johns Creek, Milton and Cumming, which is part of why people comparing <a href=\"/best-restaurants-alpharetta\">Alpharetta restaurants</a> across North Atlanta already have Siena on their list.",
      "Parking is free and on site, and the entrance is step-free.",
    ],
  },
];

export const FAQS: Faq[] = [
  {
    q: "When did Siena open?",
    a: "December 2025, at 124 Devore Rd in Alpharetta, GA 30009.",
  },
  {
    q: "Is there a new Mediterranean restaurant in Alpharetta?",
    a: "Yes. Siena Restaurant & Bar opened in December 2025 at 124 Devore Rd, serving Mediterranean and Italian dinner Tuesday through Sunday from 4pm. <a href=\"/mediterranean-restaurant-alpharetta\">See the Mediterranean dishes</a>.",
  },
  {
    q: "What kind of food is it?",
    a: "Italian and Mediterranean on one menu, which the team calls Medi-talian. House-made pasta, mezze, grilled skewers and sharing plates. Popular first orders are the rigatoni alla vodka, hummus, calamari fritti and the lamb chops.",
  },
  {
    q: "Do I need to book?",
    a: "For Friday and Saturday evenings, yes. Those fill quickly, especially on live music nights. Midweek is easier and there is usually room at the bar. <a href=\"/reservations\">Book a table here</a>.",
  },
  {
    q: "What are the opening hours?",
    a: "Closed Monday. Tuesday to Thursday 4pm to 10pm, Friday and Saturday 4pm to midnight, Sunday 4pm to 10pm. Siena does not currently serve brunch.",
  },
  {
    q: "Is it expensive?",
    a: "It is upscale but built for sharing, so a table of four ordering a spread usually works out better value than four separate mains. There is also a happy hour menu Tuesday through Thursday from 4 to 6pm.",
  },
  {
    q: "What is there to do nearby?",
    a: "Avalon and the Ameris Bank Amphitheatre are both minutes away, so Siena works either side of a show or a day out.",
  },
];

/** Quotes taken verbatim from public Yelp reviews, names as the reviewers display them. */
export const REVIEWS: Reviews = {
  quotes: [
    {
      text: "The combination of incredible Mediterranean cuisine, attentive service, and live music creates a unique atmosphere",
      author: "Chelsea G.",
    },
    {
      text: "Food was great I had the Chicken tawook and rice it tasted very fresh and lite",
      author: "Eline P.",
    },
    { text: "The lamb chops is very flavorful as well as humus n pita bread.", author: "Big O." },
  ],
};

export const PRACTICAL = [
  "Opened December 2025, women-led kitchen and team",
  "Step-free entrance and accessible parking near the door",
  "Minutes from Avalon and the Ameris Bank Amphitheatre",
];

export const CLOSING = {
  heading: "Come and Try It",
  script: "before everyone else does",
  paras: [
    "New restaurants in Alpharetta come and go. This one is worth getting to early, while you can still get a Friday table without planning a fortnight ahead.",
    "<a href=\"/reservations\">Book your table</a> and order more than you think you need.",
  ],
};
