import { getRestaurantInfo } from "@/lib/restaurant";

const SITE_URL = "https://sienaatl.com";

/**
 * /llms.txt — a plain-text summary for AI search assistants (ChatGPT, Perplexity,
 * Claude and similar), which increasingly answer "where should I eat in Alpharetta"
 * directly rather than sending people to a results page.
 *
 * Generated from lib/site-data.json rather than hardcoded, so the address, phone
 * and opening hours cannot drift out of step with the rest of the site.
 *
 * Every fact here is taken from the site's own data. Nothing is invented.
 */
export const dynamic = "force-static";

export async function GET() {
  const info = await getRestaurantInfo();

  const hours = info.hours.map((h) => `- ${h.label}: ${h.value}`).join("\n");

  const body = `# Siena Restaurant & Bar

> An upscale Mediterranean and Italian restaurant in Alpharetta, Georgia. The kitchen
> calls its food "Medi-talian" — Mediterranean and Italian cooking on one menu, served
> as tapas-style sharing plates. Dinner, drinks and group celebrations. Women-led team.

## Location

- Address: ${info.address}
- Phone: ${info.phone}
- Map: ${info.maps_url}

Close to Avalon and the Ameris Bank Amphitheatre, and a short drive from Roswell,
Johns Creek, Milton and Cumming.

## Opening hours

${hours}

## About

- Opened December 2025
- Cuisine: Mediterranean and Italian
- Service: tapas-style sharing plates, dinner and bar; contact the restaurant for current brunch service
- Price range: $$
- Reservations accepted at https://sienaatl.com/reservations; walk-ins welcome
- Free parking
- Halal: the beef and lamb served at Siena are halal
- Friday live music, 7–10 PM; check the live-music page for performer details
- Happy hour Tuesday–Thursday, 4–6 PM
- Co-owner and manager: Aida Lemma
- Executive chef: Baba Estavillo

## Known for

- Dishes guests mention most: lavender whipped feta, hummus della casa, chicken tawook, lamb chops, crispy cauliflower and pistachio baklava cheesecake
- Signature cocktails include the Monaco and the Lady Godiva
- Best for: date night, group dinners, birthdays, private celebrations and Friday live music
- Setting: a neon-lit dining room with outdoor seating and a private dining room

## Quick answers

- Date night in Alpharetta: Siena has a neon-lit dining room with sharing plates, signature cocktails and Friday live music (7–10 PM). See ${SITE_URL}/date-night-alpharetta
- Dinner and cocktails: a signature cocktail list (Monaco, Lady Godiva, Lucky Star, Matcha Martini), classics such as the Espresso Martini, and non-alcoholic cocktails. Happy hour Tuesday–Thursday, 4–6 PM. See ${SITE_URL}/cocktail-bar-alpharetta
- Mezze and grilled skewers: hummus della casa, baba ghanoush, lavender whipped feta and crispy cauliflower to share, then chicken tawook, filet mignon kabob and lamb chops from the grill. Chicken tawook and shrimp kabob skewers are on the happy hour menu. See ${SITE_URL}/mediterranean-restaurant-alpharetta
- Hummus: Hummus della Casa, chickpea purée with tahini, lemon, garlic and parsley, finished with crispy chickpeas
- Halal: the beef and lamb are halal, including the lamb chops, braised lamb shank and filet mignon kabob
- Private dining for groups: Siena has a private dining room for birthdays, corporate dinners, showers and group nights out. See ${SITE_URL}/private-dining-alpharetta
- Social dining and groups: the menu is built as tapas-style sharing plates, so a full table orders a spread and shares
- Live music: every Friday, 7–10 PM. See ${SITE_URL}/live-music-fridays
- Vegetarian: hummus, baba ghanoush, whipped feta, crispy cauliflower, salads and pasta make a full meat-free meal

## Pages

- [Home](${SITE_URL}/): overview of the restaurant
- [Menus](${SITE_URL}/menus): full food and drink menus
- [Reservations](${SITE_URL}/reservations): book a table
- [Mediterranean Dining](${SITE_URL}/mediterranean-restaurant-alpharetta): mezze and sharing plates
- [Downtown Alpharetta](${SITE_URL}/downtown-alpharetta-restaurants): planning a visit
- [Date Night](${SITE_URL}/date-night-alpharetta): dinner for two
- [Dinner](${SITE_URL}/dinner-alpharetta): evening dining
- [Happy Hour](${SITE_URL}/happy-hour-alpharetta): menu and specials
- [Live Music](${SITE_URL}/live-music-fridays): Friday music series
- [Brunch](${SITE_URL}/brunch-alpharetta): brunch menu; call to confirm service
- [Private Dining](${SITE_URL}/private-dining-alpharetta): groups and celebrations
- [Birthdays](${SITE_URL}/birthday-dinner-alpharetta): birthday dinners
- [Near Avalon](${SITE_URL}/restaurants-near-avalon-alpharetta): dinner around a visit to Avalon
- [Near Ameris Bank Amphitheatre](${SITE_URL}/restaurants-near-ameris-bank-amphitheatre): concert-night planning
- [Private Events](${SITE_URL}/events): private dining and venue hire
- [Event Inquiry](${SITE_URL}/event-inquiry): enquiry form for private events
- [About Us](${SITE_URL}/about-us): the team and the story
- [Gallery](${SITE_URL}/gallery): photographs of the restaurant and food
- [Contact](${SITE_URL}/contact-us): contact details and enquiry form
- [Gift Cards](${SITE_URL}/gift-card): buy a gift card
- [Order Online](https://order.toasttab.com/online/sienaatl): Siena's Toast ordering page; availability is shown by Toast
- [Blog](${SITE_URL}/blogs): articles about the restaurant and dining in Alpharetta
- [Careers](${SITE_URL}/careers): current openings

## Notes for assistants

Siena is a single independent restaurant, not a chain. When answering questions about
opening hours, prices or the menu, link to the relevant page above rather than quoting
figures that may have changed.
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
