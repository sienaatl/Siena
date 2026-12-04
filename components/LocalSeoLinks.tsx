"use client";
import Link from "next/link";

const links = [
  ["Mediterranean Restaurant Alpharetta", "/mediterranean-restaurant-alpharetta"],
  ["Italian Restaurant Alpharetta", "/italian-restaurant-alpharetta"],
  ["Best Restaurants Alpharetta", "/best-restaurants-alpharetta"],
  ["New Restaurants Alpharetta", "/new-restaurants-alpharetta"],
  ["Downtown Alpharetta Restaurants", "/downtown-alpharetta-restaurants"],
  ["Tapas Restaurant Alpharetta", "/tapas-restaurant-alpharetta"],
  ["Fine Dining Alpharetta", "/fine-dining-restaurant-alpharetta"],
  ["Seafood Alpharetta", "/seafood-restaurant-alpharetta"],
  ["Holiday Parties Alpharetta", "/holiday-parties-alpharetta"],
  ["Cocktail Bar Alpharetta", "/cocktail-bar-alpharetta"],
  ["Late-Night Bar Alpharetta", "/late-night-bar-alpharetta"],
  ["Wine Bar Alpharetta", "/wine-bar-alpharetta"],
  ["Near Ameris Bank Amphitheatre", "/restaurants-near-ameris-bank-amphitheatre"],
  ["Near Avalon Alpharetta", "/restaurants-near-avalon-alpharetta"],
  ["Dinner in Alpharetta", "/dinner-alpharetta"],
  ["Vegetarian Alpharetta", "/vegetarian-restaurant-alpharetta"],
  ["Halal Restaurant Alpharetta", "/halal-restaurant-alpharetta"],
  ["Date Night Alpharetta", "/date-night-alpharetta"],
  ["Private Dining Alpharetta", "/private-dining-alpharetta"],
  ["Catering Alpharetta", "/catering-alpharetta"],
  ["Birthday Dinner Alpharetta", "/birthday-dinner-alpharetta"],
  ["Brunch Alpharetta", "/brunch-alpharetta"],
  ["Happy Hour Alpharetta", "/happy-hour-alpharetta"],
  ["Live Music in Alpharetta", "/live-music-fridays"],
  ["Mediterranean Restaurant Near Roswell", "/mediterranean-restaurant-near-roswell-ga"],
] as const;

export default function LocalSeoLinks() {
  return (
    <nav aria-label="Explore Siena dining experiences" className="siena-view-6">
      <div className="max-w-[1180px] mx-auto">
        <p className="siena-view-7">Explore Siena</p>
        <div className="siena-view-8">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="siena-ui-34">
              {label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
