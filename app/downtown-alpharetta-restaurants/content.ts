import type { Block, Faq, Reviews } from "@/components/LandingPage";

/**
 * Copy and layout for /downtown-alpharetta-restaurants.
 *
 * Leans on location detail rather than the food pitch, to stay distinct from the
 * cuisine pages. Hours follow lib/site-data.json.
 */

export const H1 = "Downtown Alpharetta Restaurants: Siena";
export const H1_SCRIPT = "on devore road";

export const MARQUEE = [
  "124 Devore Road",
  "Minutes From Avalon",
  "Dinner on Devore Road",
  "Alpharetta, Georgia",
];

export const INTRO = {
  icon: "/assets/icono_findus.svg",
  heading: "In the Heart of Downtown Alpharetta",
  script: "dinner & cocktails on devore road",
  paras: [
    "Comparing downtown Alpharetta restaurants for dinner, drinks, or a weekend night out? Siena Restaurant &amp; Bar is located at 124 Devore Rd, Alpharetta, GA 30009, right in the downtown corridor and minutes from <a href=\"/restaurants-near-avalon-alpharetta\">Avalon</a> and the <a href=\"/restaurants-near-ameris-bank-amphitheatre\">Ameris Bank Amphitheatre</a>.",
    "Our kitchen brings coastal Mediterranean mezze and house-made Italian pasta to one shareable table, paired with a full <a href=\"/cocktail-bar-alpharetta\">craft cocktail bar</a> and <a href=\"/late-night-bar-alpharetta\">midnight Friday &amp; Saturday hours</a>. Explore why locals rank us among the <a href=\"/best-restaurants-alpharetta\">best Alpharetta restaurants</a> or join us for <a href=\"/happy-hour-alpharetta\">happy hour</a> Tuesday through Thursday, 4–6 PM.",
  ],
  cta: { label: "BOOK A TABLE", href: "/reservations" },
};

export const BLOCKS: Block[] = [
  {
    kind: "split",
    bg: "green",
    heading: "Getting Here",
    script: "and parking",
    image: "/assets/Siena_20.03.26-A-05.webp",
    alt: "The entrance and host stand at Siena Restaurant & Bar on Devore Road in downtown Alpharetta",
    paras: [
      "124 Devore Rd, Alpharetta, GA 30009. The address drops you at the door, and parking is free and on site rather than the usual downtown hunt.",
      "Avalon is minutes away, and so is the Ameris Bank Amphitheatre, which makes Siena a natural stop before a show or after an afternoon of shopping. Plenty of tables on a concert night are people doing exactly that.",
      "From further out it is a short drive from Roswell, Johns Creek, Milton and Cumming. The entrance is step-free and there is accessible parking near the door.",
    ],
  },
  {
    kind: "split",
    bg: "black",
    flip: true,
    heading: "What Kind of Evening",
    script: "it depends on the night",
    image: "/assets/Siena_20.03.26-A-06.webp",
    alt: "The dining room and bar at Siena, a downtown Alpharetta restaurant",
    paras: [
      "The room is warm and a little dramatic, with bold lighting that makes a Tuesday feel like an occasion. Upscale, but nobody is being formal about it.",
      "Midweek is calmer and easier to get into. Friday and Saturday run later, to midnight, with live music both nights: Fridays from 7 to 10pm, and live guitar at Siena Saturday Social from 6 to 9pm. <a href=\"/live-music-fridays\">See the live music nights</a>.",
      "Siena does not currently serve brunch. Dinner begins at 4pm Tuesday through Sunday, and <a href=\"/happy-hour-alpharetta\">happy hour</a> runs Tuesday through Thursday from 4 to 6pm.",
    ],
  },
  {
    kind: "gallery",
    bg: "green",
    icon: "/assets/icon_menus.svg",
    heading: "What Is on the Table",
    script: "pass it around",
    intro:
      "Everything is built for sharing, so a table orders a spread rather than one plate each. It suits downtown evenings where nobody wants to commit to a single thing. <a href=\"/menus\">See the full menu</a>.",
    items: [
      {
        image: "/assets/Siena_20.03.26-D-Feta.webp",
        alt: "Whipped feta with char-grilled bread at a downtown Alpharetta restaurant",
        title: "MEZZE",
        sub: "Hummus, whipped feta, cauliflower",
        href: "/mediterranean-restaurant-alpharetta",
      },
      {
        image: "/assets/menu/bucatini-al-pepe-nero.webp",
        alt: "Bucatini al pepe nero with burrata, house-made pasta in downtown Alpharetta",
        title: "PASTA",
        sub: "House-made, rigatoni and bucatini",
        href: "/italian-restaurant-alpharetta",
      },
      {
        image: "/assets/Siena_20.03.26-LS-SienaMargarita-01.webp",
        alt: "A bartender finishing a cocktail at the bar at Siena in downtown Alpharetta",
        title: "THE BAR",
        sub: "Twelve cocktails, thirty wines",
        href: "/happy-hour-alpharetta",
      },
    ],
  },
  {
    kind: "cards",
    bg: "black",
    icon: "/assets/iconoestrellas.svg",
    heading: "Good For",
    script: "downtown nights",
    cards: [
      {
        title: "Before a Show",
        desc: "The Ameris Bank Amphitheatre is minutes away. Book dinner early and allow time to drive, park and enter the venue. Call to confirm kitchen service before a late meal.",
      },
      {
        title: "Groups Who Disagree",
        desc: "Italian on one side of the menu, Mediterranean on the other, everything shareable. Nobody has to win the argument.",
      },
      {
        title: "A Night Out",
        desc: "Low lighting, a proper cocktail list and live music on Fridays and Saturdays. <a href=\"/date-night-alpharetta\">More on date night</a>.",
      },
    ],
  },
  {
    kind: "split",
    bg: "green",
    heading: "Who Runs It",
    script: "women-led",
    image: "/assets/events/1779117470689_4tnk9t.webp",
    alt: "Two members of the Siena team in chef coats at the restaurant in downtown Alpharetta",
    paras: [
      "Siena opened in December 2025 and is women-led. Co-owner and manager Aida Lemma runs the floor.",
      "You notice it in the details, from the welcome at the door to how plates arrive. <a href=\"/about-us\">More about how Siena started</a>, or see why it is one of the <a href=\"/new-restaurants-alpharetta\">newer rooms downtown</a>.",
    ],
  },
];

export const FAQS: Faq[] = [
  {
    q: "Where exactly in downtown Alpharetta is Siena?",
    a: "124 Devore Rd, Alpharetta, GA 30009, minutes from Avalon and the Ameris Bank Amphitheatre.",
  },
  {
    q: "Is there parking?",
    a: "Yes. On-site parking is free, so there is no downtown garage search. There is accessible parking near the entrance and the door is step-free.",
  },
  {
    q: "Can I walk from Avalon?",
    a: "It is a few minutes away by car and an easy trip either side of a show at the Ameris Bank Amphitheatre. Many tables on concert nights are doing exactly that.",
  },
  {
    q: "What are the hours?",
    a: "Closed Monday. Tuesday to Thursday 4pm to 10pm, Friday and Saturday 4pm to midnight, Sunday 4pm to 10pm. Siena does not currently serve brunch. Dinner begins at 4pm Tuesday through Sunday.",
  },
  {
    q: "Do I need a reservation?",
    a: "Friday and Saturday fill up, especially on live music nights, so booking ahead is sensible. Midweek is easier and the bar takes walk-ins when there is room. <a href=\"/reservations\">Book here</a>.",
  },
  {
    q: "Is it good for a group?",
    a: "Yes. The menu is tapas-style and made for passing around. Siena also handles <a href=\"/private-dining-alpharetta\">private dining and larger events</a>.",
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
    {
      text: "Food was great I had the Chicken tawook and rice it tasted very fresh and lite",
      author: "Eline P.",
    },
  ],
};

export const PRACTICAL = [
  "124 Devore Rd, in downtown Alpharetta",
  "Step-free entrance and accessible parking near the door",
  "Minutes from Avalon and the Ameris Bank Amphitheatre",
];

export const CLOSING = {
  heading: "Find Us Downtown",
  script: "devore road",
  paras: [
    "If you are standing in downtown Alpharetta deciding where to eat, this is the one with two kitchens on one menu and live music on Fridays and Saturdays.",
    "<a href=\"/reservations\">Book your table</a>, or come and take a seat at the bar.",
  ],
};
