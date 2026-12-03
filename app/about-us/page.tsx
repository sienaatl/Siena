"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";


export default function AboutUs() {
  return (
    <main>

      {/* HERO  section*/}
      <section className="relative w-full h-[400px] md:h-[45vh] overflow-hidden">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
        >
          <Image
            src="/assets/pages/About-us/AboutusHero-aerial.jpg"
            alt="About Siena"
            fill
            className="object-cover object-center"
            preload
            sizes="100vw"
          />
        </motion.div>
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(3,3,2,0.6)_0%,rgba(3,3,2,0.28)_45%,rgba(3,3,2,0.72)_100%)]" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4 pt-14 md:pt-16">
          <motion.div
            className="flex items-center gap-4 mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="w-12 md:w-24 h-px bg-gradient-to-r from-transparent to-[#e0b265]/80" />
            <span className="text-[#e0b265] text-[11px] tracking-[0.4em]">✦</span>
            <div className="w-12 md:w-24 h-px bg-gradient-to-l from-transparent to-[#e0b265]/80" />
          </motion.div>
          <motion.h1
            className="text-[#e0b265] text-[30px] sm:text-[42px] md:text-[62px] lg:text-[80px] max-w-[1000px] leading-[0.95] tracking-[0.04em] uppercase"
            style={{ fontFamily: "'Palmore-Light', serif" }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            ABOUT SIENA RESTAURANT ALPHARETTA
          </motion.h1>
          <motion.div
            className="flex items-center gap-4 mt-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
          >
            <div className="w-12 md:w-24 h-px bg-gradient-to-r from-transparent to-[#e0b265]/80" />
            <span className="text-[#e0b265] text-[11px] tracking-[0.4em]">✦</span>
            <div className="w-12 md:w-24 h-px bg-gradient-to-l from-transparent to-[#e0b265]/80" />
          </motion.div>
        </div>
      </section>

      {/* MARQUEE */}
      <section className="w-full bg-[#030302] py-5 overflow-hidden">
        <style>{`
          @keyframes mq-au { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
          .mq-au { display:flex; width:max-content; animation:mq-au 22s linear infinite; }
        `}</style>
        <div className="mq-au">
          {[0, 1, 2, 3].map((r) => (
            <div key={r} className="flex items-center">
              <span className="text-white text-[15px] font-semibold tracking-[0.2em] uppercase px-8 whitespace-nowrap">
                MEDITERRANEAN INSPIRED
              </span>
              <img src="/assets/star.svg" alt="decorative star" className="w-5 h-5 flex-shrink-0" />
              <span className="text-white text-[15px] font-semibold tracking-[0.2em] uppercase px-8 whitespace-nowrap">
                ALPHARETTA, GEORGIA
              </span>
              <img src="/assets/star.svg" alt="decorative star" className="w-5 h-5 flex-shrink-0" />
              <span className="text-white text-[15px] font-semibold tracking-[0.2em] uppercase px-8 whitespace-nowrap">
                CHEF-DRIVEN CUISINE
              </span>
              <img src="/assets/star.svg" alt="decorative star" className="w-5 h-5 flex-shrink-0" />
              <span className="text-white text-[15px] font-semibold tracking-[0.2em] uppercase px-8 whitespace-nowrap">
                AUTHENTIC FLAVORS
              </span>
              <img src="/assets/star.svg" alt="decorative star" className="w-5 h-5 flex-shrink-0" />
            </div>
          ))}
        </div>
      </section>

      {/* OUR STORY */}
      <section className="relative w-full overflow-hidden" style={{ backgroundColor: "#1b312e" }}>
        <div className="w-full max-w-[600px] mx-auto px-4 py-[80px] md:py-[100px] flex flex-col items-center text-center">

          {/* Icon */}
          <motion.img
            src="/assets/icon_aboutus.svg"
            alt="Our Story"
            className="w-[80px] md:w-[95px] mb-4"
            animate={{ y: [0, -6, 0] }}
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
          />

          {/* Section title */}
          <div className="relative inline-block mb-[60px] md:mb-[80px]">
            <motion.h2
              className="text-[#e0b265] text-[34px] sm:text-[46px] md:text-[80px] lg:text-[95px] leading-[0.9] tracking-[0.06em] uppercase"
              style={{ fontFamily: "'Palmore-Light', serif" }}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
            >
              Our Story
            </motion.h2>
            <motion.span
              className="pointer-events-none absolute left-1/2 top-full -translate-x-1/2 -translate-y-[20%] md:-translate-y-[35%] text-[#e0b265] text-[22px] sm:text-[28px] md:text-[60px] lg:text-[85px] leading-none whitespace-nowrap"
              style={{
                fontFamily: "'AguafinaScript-Regular', cursive",
                textShadow: "2px 2px 0 #1b312e,-2px -2px 0 #1b312e,2px -2px 0 #1b312e,-2px 2px 0 #1b312e",
              }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.35, ease: "easeOut" }}
            >
              the beginning
            </motion.span>
          </div>

          {/* Text */}
          <motion.div
            className="flex flex-col gap-5"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <p className="text-white/80 text-[16px] md:text-[18px] leading-[1.8]">
              Siena Restaurant &amp; Bar brings Mediterranean and Italian dining to
              124 Devore Road in Alpharetta, Georgia. Our menu brings together mezze,
              handmade pasta, seafood and small plates to share. Come for dinner with friends,
              a date night or a celebration around the table.
            </p>
            <p className="text-white/70 text-[16px] md:text-[18px] leading-[1.8]">
              Our name takes inspiration from the Tuscan city of Siena. We carry that
              warmth into the dining room, with food made for sharing and time to enjoy
              the people at your table. Explore our <Link href="/menus" className="text-[#e0b265] underline">current menu</Link>{" "}
              to choose your dishes and drinks.
            </p>
            <p className="text-white/70 text-[16px] md:text-[18px] leading-[1.8]">
              Join us for <Link href="/happy-hour-alpharetta" className="text-[#e0b265] underline">happy hour Tuesday–Thursday, 4–6 PM</Link>,
              or <Link href="/live-music-fridays" className="text-[#e0b265] underline">Friday live music from 7–10 PM</Link>.
              Free parking is available. Walk-ins are welcome when there is room, and you can{" "}
              <Link href="/reservations" className="text-[#e0b265] underline">reserve a table</Link> before you visit.
            </p>
          </motion.div>

          <div className="w-full mt-10 text-left text-white/80 text-base leading-relaxed space-y-5">
            <h2 className="text-[#e0b265] text-2xl">Plan your visit to Siena</h2>
            <div>
              <h3 className="text-[#e0b265] text-lg mb-2">What can we order?</h3>
              <p>Start with small plates such as hummus or whipped feta. Choose handmade pasta,
                lamb chops or seafood for dinner. Our Mediterranean and Italian menu works for
                a meal to share or a main dish of your own. <Link href="/menus" className="text-[#e0b265] underline">Browse current dishes and prices</Link>.</p>
            </div>
            <div>
              <h3 className="text-[#e0b265] text-lg mb-2">When should we come?</h3>
              <p>Siena serves dinner Tuesday through Sunday and is closed on Mondays.
                Happy hour is Tuesday–Thursday, 4–6 PM. Friday live music runs 7–10 PM.
                Check our <Link href="/contact-us" className="text-[#e0b265] underline">hours and directions</Link> before traveling.</p>
            </div>
            <div>
              <h3 className="text-[#e0b265] text-lg mb-2">Can we plan a group dinner?</h3>
              <p>Yes. Send your date and guest count through our <Link href="/event-inquiry" className="text-[#e0b265] underline">event inquiry form</Link>.
                The team can discuss space and availability for your gathering.
                Browse <Link href="/gallery" className="text-[#e0b265] underline">Siena restaurant photos</Link> to see the dining room before you ask.</p>
            </div>
          </div>

          {/* Image */}
          <motion.div
            className="group w-full mt-12 relative overflow-hidden shadow-lg"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          >
            <img
              src="/assets/hero5.webp"
              alt="Siena Restaurant interior"
              className="w-full h-[340px] md:h-[420px] object-cover transition-transform duration-700 group-hover:scale-110"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-500 pointer-events-none" />
            <div className="absolute inset-4 border border-[#e0b265] pointer-events-none" />
          </motion.div>

        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="relative w-full overflow-hidden bg-[#030302]">
        <div className="w-full max-w-[1180px] mx-auto px-4 py-[80px] md:py-[100px]">

          {/* Section title */}
          <div className="flex flex-col items-center text-center mb-[70px] md:mb-[90px]">
            <div className="relative inline-block">
              <motion.h2
                className="text-[#e0b265] text-[34px] sm:text-[46px] md:text-[80px] lg:text-[95px] leading-[0.9] tracking-[0.06em] uppercase"
                style={{ fontFamily: "'Palmore-Light', serif" }}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
              >
                Our Philosophy
              </motion.h2>
              <motion.span
                className="pointer-events-none absolute left-1/2 top-full -translate-x-1/2 -translate-y-[20%] md:-translate-y-[35%] text-[#e0b265] text-[22px] sm:text-[28px] md:text-[60px] lg:text-[85px] leading-none whitespace-nowrap"
                style={{
                  fontFamily: "'AguafinaScript-Regular', cursive",
                  textShadow:
                    "2px 2px 0 #030302,-2px -2px 0 #030302,2px -2px 0 #030302,-2px 2px 0 #030302",
                }}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: 0.35, ease: "easeOut" }}
              >
                how we cook
              </motion.span>
            </div>
          </div>

          {/* 3 Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mt-4">

            {[
              {
                title: "Sourced with Intention",
                desc:
                  "Our menu brings vegetables, herbs, seafood and pasta to the table. Explore the current menu to see the ingredients in each dish.",
              },
              {
                title: "Crafted with Precision",
                desc:
                  "We bring Mediterranean and Italian cooking together. Start with small plates to share, then choose pasta, seafood or a grilled main.",
              },
              {
                title: "Served with Heart",
                desc:
                  "We want you to feel welcome at the table. Tell our team about dietary needs or your occasion so we can help you plan your meal.",
              },
            ].map((card, i) => (
              <motion.div
                key={i}
                className="border border-white/10 bg-white/5 p-8 flex flex-col gap-4"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: i * 0.15, ease: "easeOut" }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
              >
                <span className="text-[#e0b265] text-[32px] leading-none select-none">✦</span>
                <h3
                  className="text-[#e0b265] text-[22px] md:text-[24px] leading-tight tracking-wide uppercase"
                  style={{ fontFamily: "'Palmore-Light', serif" }}
                >
                  {card.title}
                </h3>
                <p className="text-white/60 text-[15px] md:text-[16px] leading-[1.75]">
                  {card.desc}
                </p>
              </motion.div>
            ))}

          </div>
        </div>
      </section>

      {/* THE SPACE */}
      <section className="relative w-full overflow-hidden" style={{ backgroundColor: "#1b312e" }}>
        <div className="w-full max-w-[1180px] mx-auto px-4 py-[80px] md:py-[100px]">

          <div className="flex flex-col md:flex-row gap-10 md:gap-16 items-center">

            {/* Left: image */}
            <motion.div
              className="group flex-1 w-full relative overflow-hidden shadow-lg"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
            >
              <img
                src="/assets/hero6.webp"
                alt="Siena dining room"
                className="w-full h-[340px] md:h-[500px] object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-500 pointer-events-none" />
              <div className="absolute inset-4 border border-[#e0b265] pointer-events-none" />
            </motion.div>

            {/* Right: text */}
            <motion.div
              className="flex-1"
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              {/* Section title */}
              <div className="relative inline-block mb-[60px] md:mb-[72px]">
                <motion.h2
                  className="text-[#e0b265] text-[34px] sm:text-[46px] md:text-[75px] lg:text-[90px] leading-[0.9] tracking-[0.06em] uppercase"
                  style={{ fontFamily: "'Palmore-Light', serif" }}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
                >
                  The Space
                </motion.h2>
                <motion.span
                  className="pointer-events-none absolute left-0 top-full -translate-y-[15%] md:-translate-y-[30%] text-[#e0b265] text-[22px] sm:text-[28px] md:text-[50px] lg:text-[68px] leading-none whitespace-nowrap"
                  style={{
                    fontFamily: "'AguafinaScript-Regular', cursive",
                    textShadow: "2px 2px 0 #1b312e,-2px -2px 0 #1b312e,2px -2px 0 #1b312e,-2px 2px 0 #1b312e",
                  }}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.7, delay: 0.35, ease: "easeOut" }}
                >
                  dine in beauty
                </motion.span>
              </div>

              <p className="text-white/80 text-[16px] md:text-[18px] leading-[1.8] mb-5">
                Step inside and feel the warmth of rich textures, soft candlelight, and Mediterranean accents
                that evoke the timeless beauty of the Old World — reimagined in the heart of Alpharetta.
              </p>
              <p className="text-white/70 text-[16px] md:text-[18px] leading-[1.8] mb-8">
                Every corner is an invitation to slow down and savor the moment — whether it&apos;s a special
                occasion, a date night, or simply a meal worth remembering.
              </p>

              <a
                href="/reservations"
                className="group bg-[#e0b265] text-[#1b312e] px-4 md:px-9 py-2 font-normal text-[14px] md:text-[15px] leading-[20px] md:leading-[24px] inline-flex items-center gap-2 border border-transparent hover:bg-white hover:text-[#1b312e] hover:border-white transition"
              >
                RESERVE A TABLE
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 20 20" fill="none">
                  <path
                    d="M15.3025 11.0285L2 11.0285L2 8.97146L15.3025 8.97146L11.1214 4.45436L12.4872 3L19 10L12.4872 17L11.1214 15.5456L15.3025 11.0285Z"
                    className="fill-[#1b312e] transition-colors duration-300"
                  />
                </svg>
              </a>
            </motion.div>

          </div>
        </div>
      </section>

      {/* CULINARY ROOTS & HOSPITALITY */}
      <section className="w-full px-5 py-14" style={{ backgroundColor: "#142117" }}>
        <div className="mx-auto max-w-4xl text-white/80 leading-7 space-y-4">
          <h2 className="text-2xl md:text-3xl text-[#e0b265]">Our Kitchen, Hospitality &amp; Alpharetta Roots</h2>
          <p>
            Siena Restaurant &amp; Bar was created to bring the unhurried rhythm of Mediterranean and Italian dining to North Fulton. Located at 124 Devore Rd in Alpharetta, GA 30009, our women-led hospitality team and Executive Chef Baba Estavillo built Siena around a simple conviction: great restaurants feel both refined and deeply welcoming, where every plate is cooked from scratch and every guest is greeted like a regular.
          </p>
          <p>
            Our kitchen bridges coastal Mediterranean brightness with comforting Italian technique. Meals naturally start with shareable spreads and tapas—Lavender Whipped Feta, Hummus della Casa, Baba Ghanoush, Cavolfiore Croccante, and Calamari Fritti Siena—before moving into handmade pastas like Rigatoni alla Vodka and Bucatini al Pepe Nero, alongside wood-grilled Chicken Tawook, Salmon Limone, Mediterranean Branzino, Braised Lamb Shank, and Lamb Chops. Our menu welcomes vegetarian, vegan, and gluten-free friendly diners, and finishes with house-made desserts like Pistachio Baklava Cheesecake and Tiramisu della Casa.
          </p>
          <p>
            Beyond the kitchen, Siena is a neighborhood gathering place throughout the week. Stop in Tuesday through Thursday from 4:00 PM to 6:00 PM for Happy Hour, enjoy Live Music Fridays from 7:00 PM to 10:00 PM, linger over signature cocktails until midnight on Fridays and Saturdays, or partner with our team for private dining and off-site catering across Alpharetta, Roswell, Johns Creek, and Milton. Complimentary on-site parking is available right outside our doors. Call (404) 999-0373 or reserve online anytime.
          </p>
          <h3 className="text-xl text-[#e0b265] pt-3">Frequently Asked Questions About Siena</h3>
          <p>
            <strong>What kind of cuisine does Siena serve?</strong> Siena pairs coastal Mediterranean flavors—fresh herbs, roasted eggplant, whipped feta, grilled meats, and whole Mediterranean seafood—with handmade Italian pastas and classic sauces, all prepared from scratch for sharing or multi-course dining.
          </p>
          <p>
            <strong>Who leads Siena&apos;s kitchen and hospitality team?</strong> Siena is proudly women-led in the heart of Alpharetta, with Executive Chef Baba Estavillo guiding our scratch culinary program and co-owner Aida Lemma overseeing guest hospitality, private dining, and custom event menus.
          </p>
          <p>
            <strong>Is Siena good for date nights, families, and groups?</strong> Yes. Couples love our candlelit tables, cocktail bar, and Friday live music; families appreciate our welcoming staff, shareable plates, and Bambini kids menu; and groups of eight or more can coordinate custom sharing menus for birthdays, anniversaries, showers, and corporate dinners.
          </p>
          <p>
            <strong>Where do guests park, and do we need a reservation?</strong> Free on-site parking is located right outside 124 Devore Rd with step-free accessible spaces near the entrance. Reservations are recommended for Friday and Saturday evenings, while walk-ins are always welcome at our dining room and bar as seating allows.
          </p>
        </div>
      </section>

      {/* PHOTO STRIP */}
      <section className="w-full overflow-hidden">
        <style>{`
          @keyframes strip-au { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
          .strip-au { display:flex; width:max-content; animation:strip-au 35s linear infinite; }
        `}</style>
        <div className="strip-au">
          {[0, 1].map((r) => (
            <div key={r} className="flex">
              {[3, 6, 10, 14, 20, 26].map((n) => (
                <div key={n} className="flex-shrink-0 h-[220px] md:h-[300px] w-[220px] md:w-[300px] overflow-hidden group">
                  <img
                    src={`/assets/gallery${n}.webp`}
                    alt=""
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* DIVISOR STRIPE */}
      <section className="relative w-full h-[28px] overflow-hidden bg-[#030302]">
        <img
          src="/assets/divisor_estrella3.svg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover scale-y-125"
        />
      </section>

      

    </main>
  );
}
