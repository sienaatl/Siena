import type { Block, Faq, Reviews } from "@/components/LandingPage";

export const H1 = "Brunch in Alpharetta? Try Early Weekend Dinner";
export const H1_SCRIPT = "join us for dinner";
export const MARQUEE = ["Dinner from 4 PM", "Tuesday through Sunday", "Mediterranean & Italian", "Alpharetta, Georgia"];
export const INTRO = {
  icon: "/assets/icon_menus.svg",
  heading: "Siena Currently Serves Dinner",
  script: "plan an evening visit",
  paras: [
    "Siena Restaurant &amp; Bar does not currently serve lunch or brunch. Our regular dinner service begins at 4 PM Tuesday through Sunday, and we are closed on Mondays.",
    "If you were hoping for a weekend gathering over Mediterranean plates and cocktails, an early 4 PM Saturday or Sunday dinner at Siena gives you the same relaxed, unhurried pace with our full kitchen and bar open. Visit us at 124 Devore Rd, Alpharetta, GA 30009 for shareable hummus and mezze, handmade pasta, fresh seafood, grilled lamb and handcrafted cocktails.",
  ],
  cta: { label: "VIEW THE DINNER MENU", href: "/menus" },
};
export const BLOCKS: Block[] = [{
  kind: "cards", bg: "green", heading: "Plan Your Evening", script: "at Siena",
  cards: [
    { title: "Early Weekend Dinner", desc: "Doors open at 4 PM Saturday and Sunday—ideal for a relaxed late-afternoon table over shared mezze, wine and cocktails. Explore our <a href=\"/dinner-alpharetta\">dinner options</a> and <a href=\"/date-night-alpharetta\">date-night dining</a>, then <a href=\"/reservations\">reserve a table</a>." },
    { title: "Friday Live Music &amp; Bar", desc: "<a href=\"/live-music-fridays\">Live Music Fridays</a> runs from 7 to 10 PM with no cover charge, and our <a href=\"/cocktail-bar-alpharetta\">cocktail bar</a> stays open until midnight on Friday and Saturday nights." },
    { title: "Private Dining &amp; Groups", desc: "Planning a birthday, anniversary, bridal shower dinner or group celebration? <a href=\"/private-dining-alpharetta\">Ask about private dining</a> with your preferred date and guest count." },
  ],
}];
export const FAQS: Faq[] = [
  { q: "Does Siena serve brunch or lunch?", a: "No. Siena Restaurant &amp; Bar does not currently serve lunch or brunch. Regular dinner service starts at 4 PM Tuesday through Sunday, with our full Mediterranean and Italian menu available as soon as doors open." },
  { q: "What are Siena’s dinner and bar hours?", a: "Tuesday, Wednesday, Thursday and Sunday: 4:00 PM – 10:00 PM. Friday and Saturday: 4:00 PM – 12:00 AM. Closed Mondays. Weekday happy hour runs Tuesday through Thursday from 4:00 PM to 6:00 PM." },
  { q: "What can we order for an early weekend dinner?", a: "Guests love starting with warm pita, house-made hummus and shareable Mediterranean appetizers before moving to handmade Italian pastas, grilled branzino and seafood, lamb chops, chicken tawook and filet mignon kabobs, paired with signature cocktails or wine." },
  { q: "How can I reserve dinner or a group table?", a: "<a href=\"/reservations\">Reserve online</a> or call <a href=\"tel:+14049990373\">(404) 999-0373</a>. For a group celebration or private dining event, send a request through our <a href=\"/event-inquiry\">event inquiry form</a>." },
  { q: "Where is Siena Restaurant & Bar and is parking free?", a: "124 Devore Rd, Alpharetta, GA 30009, right in downtown Alpharetta with free on-site parking for all guests—minutes from Main Street, Avalon, Roswell, Milton and Johns Creek." },
];

/** Quotes taken verbatim from public Yelp reviews, names as the reviewers display them. */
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

export const PRACTICAL = ["No lunch or brunch currently", "Dinner from 4 PM Tuesday through Sunday", "124 Devore Rd, Alpharetta, GA 30009"];
export const CLOSING = {
  heading: "Make Dinner Plans", script: "reserve your evening",
  paras: ["Explore our current dinner menu and book your preferred date.", "Questions? <a href=\"tel:+14049990373\">Call (404) 999-0373</a>."],
};
