"use client";
import Image from "next/image";
import Link from "next/link";
import { getRestaurantInfo, RESTAURANT_FALLBACK, type RestaurantInfo } from "@/lib/restaurant";
import { useEffect, useState } from "react";

const marqueePhrases = [
  "LIVE MUSIC EVERY FRIDAY",
  "NEW ARTIST EVERY WEEK",
  "MEDITERRANEAN-ITALIAN DINING",
  "HANDCRAFTED COCKTAILS",
  "SIENA SATURDAY SOCIAL",
];

export default function LiveMusicFridays() {
  const [info, setInfo] = useState<RestaurantInfo>(RESTAURANT_FALLBACK);
  useEffect(() => {
    getRestaurantInfo().then(setInfo);
  }, []);

  return (
    <main>
      {/* HERO */}
      <section className="relative w-full h-[600px] md:h-[86vh] overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/assets/Siena_20.03.26-A-05.webp"
            alt="Live music evenings at Siena Restaurant & Bar in Alpharetta"
            fill
            className="object-cover object-center"
            preload
            sizes="100vw"
          />
        </div>
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4 pt-14 md:pt-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 md:w-16 h-px bg-gradient-to-r from-transparent to-[#e0b265]/80" />
            <span className="text-[#e0b265] text-[11px] tracking-[0.4em]">✦</span>
            <div className="w-10 md:w-16 h-px bg-gradient-to-l from-transparent to-[#e0b265]/80" />
          </div>

          <div className="text-[#e0b265] text-[11px] font-semibold tracking-[0.35em] uppercase mb-3">
            Great Food · Crafted Cocktails · Live Music
          </div>

          <h1
            className="text-[#e0b265] text-[34px] sm:text-[46px] md:text-[80px] lg:text-[104px] leading-none tracking-[0.04em] uppercase"
            style={{ fontFamily: "'Palmore-Light', serif" }}
          >
            Live Music Fridays
          </h1>

          <p className="text-white/80 text-[16px] md:text-[19px] leading-[1.7] max-w-[640px] mt-6">
            Dinner with live music in downtown Alpharetta: Fridays 7–10 PM, plus live guitar at Siena Saturday Social,
            Saturdays 6–9 PM.
          </p>

          <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 mt-7 text-white/70 text-[12px] tracking-[0.2em] uppercase">
            <span className="border-l-2 border-[#e0b265] pl-3">Every Friday</span>
            <span className="border-l-2 border-[#e0b265] pl-3">7 PM – 10 PM</span>
            <span className="border-l-2 border-[#e0b265] pl-3">Downtown Alpharetta</span>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <Link
              href="/reservations"
              className="bg-[#e0b265] text-[#1b312e] px-4 md:px-9 py-3 text-[13px] md:text-[14px] tracking-[0.1em] uppercase border border-[#e0b265] hover:bg-white transition"
            >
              Reserve a table
            </Link>
            <a
              href={`tel:${info.phone.replace(/\D/g, "")}`}
              className="group bg-transparent text-white px-4 md:px-9 py-3 font-normal text-[13px] md:text-[14px] tracking-[0.1em] uppercase flex items-center gap-2 border border-white/50 hover:border-[#e0b265] hover:text-[#e0b265] transition"
            >
              Call {info.phone}
            </a>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <section className="w-full bg-[#030302] py-5 overflow-hidden">
        <style>{`
          @keyframes mq-lmf { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
          .mq-lmf { display:flex; width:max-content; animation:mq-lmf 24s linear infinite; }
        `}</style>
        <div className="mq-lmf">
          {[0, 1].map((r) => (
            <div key={r} className="flex items-center">
              {marqueePhrases.map((phrase) => (
                <div key={phrase} className="flex items-center">
                  <span className="text-white text-[15px] font-semibold tracking-[0.2em] uppercase px-8 whitespace-nowrap">
                    {phrase}
                  </span>
                  <img src="/assets/star.svg" alt="decorative star" className="w-5 h-5 flex-shrink-0" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* INTRO */}
      <section className="relative w-full py-[80px] md:py-[100px] overflow-hidden" style={{ backgroundColor: "#1b312e" }}>
        <div className="w-full max-w-[1180px] mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-14 lg:gap-20">
            <div className="flex-1 flex flex-col">
              <img
                src="/assets/icono_123.svg"
                alt=""
                className="w-[55px] md:w-[65px] mb-4"
              />
              <h2
                className="text-[#e0b265] text-[34px] md:text-[46px] lg:text-[54px] leading-[1.1] tracking-[0.03em] uppercase mb-2"
                style={{ fontFamily: "'Palmore-Light', serif" }}
              >
                Dinner Deserves
                <br />a Soundtrack
              </h2>
              <span
                className="text-[#e0b265] text-[30px] md:text-[38px] leading-none block mb-8"
                style={{ fontFamily: "'AguafinaScript-Regular', cursive" }}
              >
                every friday night
              </span>

              <p className="text-white/75 text-[15px] md:text-[17px] leading-[1.8] max-w-[520px]">
                From date night to cocktails with friends, Friday evenings at Siena bring together soulful live
                performances, Mediterranean-Italian plates and warm hospitality in downtown Alpharetta. Pair dinner
                with a Monaco or Lady Godiva from our <Link href="/cocktail-bar-alpharetta" className="text-[#e0b265] underline underline-offset-4">signature cocktail list</Link>.
                Music runs 7–10 PM; free parking and walk-ins welcome. Visiting from Johns Creek or Milton? Reserve a table before you arrive.
              </p>
              <p className="text-white/75 text-[15px] md:text-[17px] leading-[1.8] max-w-[520px] mt-4">
                Start with shareable Mediterranean mezze, house-made hummus and warm bread, then explore handmade
                Italian pastas, fresh grilled seafood, tender lamb and filet mignon kabobs. After the last set wraps at 10 PM,
                our <Link href="/late-night-bar-alpharetta" className="text-[#e0b265] underline underline-offset-4">bar stays open until midnight</Link> so you can linger over an espresso martini, dessert or nightcap without rushing out the door.
              </p>
            </div>

            <div className="flex-1 w-full">
              <div className="relative overflow-hidden group h-[360px] md:h-[480px]">
                <Image
                  src="/assets/hero3.webp"
                  alt="Live music evenings at Siena Restaurant & Bar"
                  fill
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  className="object-cover shadow-xl transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-4 border border-[#e0b265]/50 pointer-events-none" />
                <div className="absolute bottom-6 left-6 right-6 bg-[#1b312e]/90 p-4 md:p-6 backdrop-blur-sm">
                  <p className="text-white text-[22px] md:text-[28px] leading-none" style={{ fontFamily: "'Palmore-Light', serif" }}>
                    Live Every Friday
                  </p>
                  <span className="text-[#e0b265] text-[18px] md:text-[24px]" style={{ fontFamily: "'AguafinaScript-Regular', cursive" }}>
                    an evening to remember
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SATURDAY SOCIAL */}
      <section id="saturday-social" className="w-full bg-[#030302] px-4 py-[70px] text-center md:py-[90px]">
        <div className="mx-auto max-w-[760px]">
          <h2 className="text-[#e0b265] text-[34px] md:text-[46px] leading-[1.1] tracking-[0.03em] uppercase" style={{ fontFamily: "'Palmore-Light', serif" }}>
            Siena Saturday Social
          </h2>
          <p className="mt-3 text-[13px] uppercase tracking-[0.2em] text-white/75">Every Saturday · 6 PM – 9 PM</p>
          <p className="mt-6 text-[15px] leading-[1.8] text-white/80 md:text-[17px]">
            Settle in for live guitar, Mediterranean-Italian dinner and cocktails in Alpharetta. Bring your date or
            gather your friends, and <Link href="/reservations" className="text-[#e0b265] underline underline-offset-4">reserve your Saturday table</Link>.
          </p>
        </div>
      </section>

      {/* PLAN YOUR EVENING */}
      <section
        className="relative w-full overflow-hidden"
        data-bg="/assets/dark-green-wall-backdrop-grunge-background-texture.jpg"
        style={{
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="w-full max-w-[1180px] mx-auto px-4 py-[70px] md:py-[110px]">
          <div
            className="relative overflow-hidden p-8 md:p-14"
            data-bg="/assets/pattern-dark.png"
            style={{ backgroundColor: "#1e3833", backgroundSize: "160px", backgroundRepeat: "repeat" }}
          >
            <div className="absolute inset-3 border border-[#e0b265]/20 pointer-events-none" />
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
              <div>
                <div className="text-[#e0b265] text-[11px] font-semibold tracking-[0.3em] uppercase mb-3">
                  Plan Your Evening
                </div>
                <h2
                  className="text-white text-[38px] md:text-[52px] leading-[1.02] uppercase mb-2"
                  style={{ fontFamily: "'Palmore-Light', serif" }}
                >
                  Friday, elevated.
                </h2>
                <span
                  className="text-[#e0b265] text-[22px] md:text-[28px] leading-none block mb-7"
                  style={{ fontFamily: "'AguafinaScript-Regular', cursive" }}
                >
                  book your night
                </span>
                <a
                  href="/reservations"
                  className="group bg-[#e0b265] text-[#1b312e] px-4 md:px-9 py-3 font-normal text-[13px] md:text-[14px] tracking-[0.1em] uppercase inline-flex items-center gap-2 border border-transparent hover:bg-white hover:text-[#1b312e] transition w-fit"
                >
                  Reserve a Table
                </a>
              </div>
              <div className="grid grid-cols-2 gap-8 md:gap-10">
                <div>
                  <p className="text-[#e0b265] text-[12px] font-semibold tracking-[0.3em] uppercase mb-3">When</p>
                  <div className="w-8 h-[2px] bg-[#e0b265]/40 mb-3" />
                  <p className="text-white text-[16px] leading-[1.7]" style={{ fontFamily: "'Palmore-Light', serif" }}>Every Friday<br />7:00 PM – 10:00 PM</p>
                </div>
                <div>
                  <p className="text-[#e0b265] text-[12px] font-semibold tracking-[0.3em] uppercase mb-3">Where</p>
                  <div className="w-8 h-[2px] bg-[#e0b265]/40 mb-3" />
                  <p className="text-white text-[16px] leading-[1.7]" style={{ fontFamily: "'Palmore-Light', serif" }}>{info.address}</p>
                </div>
                <div>
                  <p className="text-[#e0b265] text-[12px] font-semibold tracking-[0.3em] uppercase mb-3">Dining</p>
                  <div className="w-8 h-[2px] bg-[#e0b265]/40 mb-3" />
                  <p className="text-white text-[16px] leading-[1.7]" style={{ fontFamily: "'Palmore-Light', serif" }}>Mediterranean-Italian cuisine and handcrafted cocktails.</p>
                </div>
                <div>
                  <p className="text-[#e0b265] text-[12px] font-semibold tracking-[0.3em] uppercase mb-3">Reservations</p>
                  <div className="w-8 h-[2px] bg-[#e0b265]/40 mb-3" />
                  <p className="text-white text-[16px] leading-[1.7]" style={{ fontFamily: "'Palmore-Light', serif" }}>Recommended. Walk-ins welcomed based on availability.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8 text-white/80">
            <div className="border border-white/10 bg-[#1b312e]/90 p-7">
              <h3 className="text-[#e0b265] text-xl uppercase tracking-wider mb-3">What Kind of Music Plays?</h3>
              <p className="text-[15px] leading-7">
                Each Friday features rotating local vocalists and acoustic musicians performing curated sets designed to complement dinner conversation—lively enough to set the mood while keeping your table comfortable for talking, toasting and celebrating.
              </p>
            </div>
            <div className="border border-white/10 bg-[#1b312e]/90 p-7">
              <h3 className="text-[#e0b265] text-xl uppercase tracking-wider mb-3">Cover Charge &amp; Seating</h3>
              <p className="text-[15px] leading-7">
                There is no cover charge for Live Music Fridays at Siena. Simply reserve a dinner table online or join us at the full bar for cocktails and small plates. Because Friday 7–9 PM tables fill quickly, booking ahead is strongly recommended.
              </p>
            </div>
            <div className="border border-white/10 bg-[#1b312e]/90 p-7">
              <h3 className="text-[#e0b265] text-xl uppercase tracking-wider mb-3">Parking &amp; Late-Night Hours</h3>
              <p className="text-[15px] leading-7">
                Siena offers free on-site parking at 124 Devore Rd in downtown Alpharetta, minutes from Main Street, Avalon, Roswell, Milton and Johns Creek. Doors open at 4:00 PM on Fridays and the cocktail bar stays open until midnight.
              </p>
            </div>
          </div>

          <div className="mt-12 border border-white/10 bg-[#1b312e]/90 p-8 md:p-10 text-white/85">
            <h2 className="text-[#e0b265] text-3xl uppercase tracking-wider mb-6" style={{ fontFamily: "'Palmore-Light', serif" }}>
              Friday Dinner, Cocktails &amp; Frequently Asked Questions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-[15px] leading-7">
              <div>
                <h3 className="text-white font-semibold text-lg mb-2">What dishes pair best with Live Music Fridays?</h3>
                <p>
                  Guests love opening the table with warm pita, house-made hummus, crispy calamari and shareable Mediterranean mezze before moving to handmade Italian pastas, grilled branzino, tender lamb chops, chicken tawook or filet mignon kabobs. Everything on our full dinner menu is served throughout the evening.
                </p>
                <h3 className="text-white font-semibold text-lg mt-6 mb-2">Can we come just for drinks and appetizers at the bar?</h3>
                <p>
                  Yes. Walk-in guests are welcome at our full cocktail bar for handcrafted signatures like the Monaco and Lady Godiva, curated Mediterranean and Italian wines, zero-proof mocktails and small plates. On Friday and Saturday nights the bar stays open until midnight.
                </p>
              </div>
              <div>
                <h3 className="text-white font-semibold text-lg mb-2">When should we book a Friday table?</h3>
                <p>
                  Because live music runs from 7:00 PM to 10:00 PM, seating between 6:30 PM and 8:30 PM fills earliest. We recommend reserving online a few days ahead—or calling (404) 999-0373 for birthday dinners, anniversaries and groups of six or more.
                </p>
                <h3 className="text-white font-semibold text-lg mt-6 mb-2">Explore More Evenings at Siena</h3>
                <p>
                  Visit our <Link href="/menus" className="text-[#e0b265] underline underline-offset-4">dinner and cocktail menus</Link>, plan a <Link href="/date-night-alpharetta" className="text-[#e0b265] underline underline-offset-4">date night in Alpharetta</Link>, join us for <Link href="/happy-hour-alpharetta" className="text-[#e0b265] underline underline-offset-4">Tuesday–Thursday happy hour (4–6 PM)</Link>, or inquire about <Link href="/private-dining-alpharetta" className="text-[#e0b265] underline underline-offset-4">private dining</Link>.
                </p>
                <p className="mt-4">
                  Siena Restaurant &amp; Bar is located at 124 Devore Rd, Alpharetta, GA 30009, offering Mediterranean and Italian dinner Tuesday through Thursday and Sunday from 4:00 PM to 10:00 PM, and Friday through Saturday from 4:00 PM to 12:00 AM (closed Mondays). Vegetarian, seafood and gluten-conscious dishes are prepared fresh nightly, with outdoor seating, a wheelchair-accessible entrance and free on-site parking for guests arriving from downtown Alpharetta, Avalon, Roswell, Milton and Johns Creek. Reserve online or call (404) 999-0373 for Friday tables, birthday dinners, anniversaries and private group celebrations. Our hospitality team is happy to note special occasions, dietary needs or seating preferences when you book ahead.
                </p>
                <p className="mt-4">
                  If you are coming from a workday in Alpharetta or Milton, arrive early for a relaxed 5:30 PM or 6:00 PM seating so you can enjoy shared mezze, warm bread and a first round of cocktails as the music begins at 7:00 PM. Couples celebrating anniversaries and groups of friends kicking off the weekend love pairing handmade Italian pastas, Mediterranean branzino, seared salmon or grilled lamb chops with coastal European wines by the bottle. After the live acoustic set finishes at 10:00 PM, linger in the lounge with tiramisu, espresso martinis or nightcaps until midnight. Walk-in seating is always available at the bar first-come, first-served, and our full dinner menu is served all evening so late arrivals never miss out on a full meal.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
