"use client";
import Link from "next/link";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

export default function AlpharettaRestaurantWeekPage() {
  return (
    <main className="bg-[#f4eedd] text-[#1b312e]">
      <BreadcrumbSchema trail={[{ name: "2026 Restaurant Week Archive", path: "/alpharetta-restaurant-week" }]} />

      <section className="bg-[#1b312e] px-5 pb-20 pt-36 text-center text-white md:pb-28 md:pt-44">
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#e0b265]">October 10–17, 2026</p>
        <h1 className="mx-auto max-w-5xl text-5xl uppercase leading-none text-[#e0b265] md:text-7xl">
          Alpharetta Restaurant Week at Siena
        </h1>
        <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-white/85">
          This page records Restaurant Week, October 10–17, 2026. Those dates have passed and this is not a current offer. For your next visit, explore Siena’s current Mediterranean and Italian menu, cocktails and dinner reservations.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Link href="/reservations" className="bg-[#e0b265] px-7 py-3 font-semibold uppercase tracking-wider text-[#1b312e]">
            Reserve a Table
          </Link>
          <Link href="/menus" className="border border-[#e0b265] px-7 py-3 font-semibold uppercase tracking-wider text-[#e0b265]">
            View Menus
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-16 md:py-24">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-[#9a7410]">Dine Local</p>
            <h2 className="mt-3 text-4xl leading-tight md:text-5xl">Mediterranean dining in Alpharetta</h2>
            <p className="mt-6 text-lg leading-8">
              Siena brings together Mediterranean inspiration and Italian favorites at 124 Devore Rd in Alpharetta. Restaurant Week has ended, but you can still plan dinner, a date night or a celebration using the current menu and reservation calendar.
            </p>
            <p className="mt-4 text-base leading-8 text-[#1b312e]/85">
              Every evening Tuesday through Sunday starting at 4 PM, our kitchen serves warm shareable starters, house-made hummus and mezze, handmade pastas, Mediterranean seafood, grilled lamb chops and filet mignon kabobs. Pair dinner with handcrafted signature cocktails, Mediterranean and Italian wines, or zero-proof mocktails at our full bar.
            </p>
          </div>
          <div className="border border-[#1b312e]/20 p-7">
            <h2 className="text-3xl">Restaurant Week Details</h2>
            <p className="mt-5 leading-7"><strong>Dates:</strong> October 10–17, 2026</p>
            <p className="mt-2 leading-7"><strong>Location:</strong> Siena Restaurant &amp; Bar, 124 Devore Rd, Alpharetta, GA 30009</p>
            <p className="mt-2 leading-7"><strong>Phone:</strong> (404) 999-0373</p>
            <p className="mt-2 leading-7"><strong>Regular Hours:</strong> Tue–Thu &amp; Sun 4:00 PM – 10:00 PM; Fri–Sat 4:00 PM – 12:00 AM; Monday Closed</p>
            <p className="mt-2 leading-7"><strong>Parking:</strong> Free on-site parking lot</p>
            <p className="mt-5 leading-7 text-[#1b312e]/75">
              The October 2026 Restaurant Week dates have ended. No future Restaurant Week offer is announced on this page. Please use the current menu for dishes and prices.
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-10 border-t border-[#1b312e]/20 pt-12 md:grid-cols-3">
          <div>
            <h2 className="text-2xl font-semibold">Weekday Happy Hour</h2>
            <p className="mt-3 leading-7 text-[#1b312e]/85">
              Visit Tuesday through Thursday from 4:00 PM to 6:00 PM for happy hour at the bar and lounge. Enjoy curated cocktails, wine pours and shareable Mediterranean small plates in a relaxed downtown Alpharetta setting before dinner service picks up.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold">Live Music Fridays &amp; Late-Night Bar</h2>
            <p className="mt-3 leading-7 text-[#1b312e]/85">
              Every Friday evening from 7:00 PM to 10:00 PM, Siena hosts live acoustic and vocal performances in the dining room. On both Friday and Saturday nights, our cocktail bar remains open until midnight for after-dinner drinks, desserts and late-night bites.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold">Private Dining &amp; Celebrations</h2>
            <p className="mt-3 leading-7 text-[#1b312e]/85">
              Hosting a birthday dinner, anniversary, corporate dinner or holiday gathering in North Atlanta? Our team coordinates group tables and private dining menus tailored to your guest count, dietary preferences and timeline.
            </p>
          </div>
        </div>

        <div className="mt-16 border-t border-[#1b312e]/20 pt-12">
          <h2 className="text-3xl">Planning Your Next Visit to Siena</h2>
          <div className="mt-6 space-y-5 leading-7 text-[#1b312e]/85">
            <div>
              <h3 className="text-xl font-semibold text-[#1b312e]">Is the Alpharetta Restaurant Week menu still available?</h3>
              <p className="mt-1">No. The October 10–17, 2026 Restaurant Week event has concluded. Guests can explore our full year-round Mediterranean and Italian dinner menu, seasonal specials and cocktail list any evening Tuesday through Sunday.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-[#1b312e]">Do I need a reservation for dinner at Siena?</h3>
              <p className="mt-1">Reservations are recommended—especially for Friday live music, Saturday evenings and groups of four or more—though walk-in guests are always welcome at the bar and dining room based on availability.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-[#1b312e]">Where is Siena located and is parking free?</h3>
              <p className="mt-1">Siena Restaurant &amp; Bar is located at 124 Devore Rd, Alpharetta, GA 30009, right in downtown Alpharetta near Main Street, Avalon and Ameris Bank Amphitheatre, with free on-site parking for all guests.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-[#1b312e]">What makes Siena a favorite for Alpharetta diners year-round?</h3>
              <p className="mt-1">Even outside of Restaurant Week, guests visit Siena for a complete multi-course Mediterranean and Italian experience—starting with shareable hummus, warm pita, calamari and mezze before moving to handmade pastas, grilled branzino, lamb chops, chicken tawook and filet mignon kabobs. Pair dinner with house cocktails like the Monaco and Lady Godiva, coastal Mediterranean wines, tiramisu and pistachio baklava cheesecake in an upscale yet welcoming dining room.</p>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-[#1b312e]/20 pt-12">
          <h2 className="text-4xl">More ways to experience Siena</h2>
          <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 underline underline-offset-4">
            <Link href="/mediterranean-restaurant-alpharetta">Mediterranean Restaurant Alpharetta</Link>
            <Link href="/date-night-alpharetta">Date Night Alpharetta</Link>
            <Link href="/private-dining-alpharetta">Private Dining Alpharetta</Link>
            <Link href="/brunch-alpharetta">Brunch Alpharetta</Link>
            <Link href="/happy-hour-alpharetta">Happy Hour Alpharetta</Link>
            <Link href="/birthday-dinner-alpharetta">Birthday Dinner Alpharetta</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
