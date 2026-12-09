"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import EventsSlider from "@/components/EventsSlider";
import TestimonialsSlider from "@/components/TestimonialsSlider";
import ViewOurSpace from "@/components/ViewOurSpace";

const steps = [
  {
    num: "01",
    title: "Reach Out",
    desc: "Share your preferred date, guest count, and occasion with our team.",
  },
  {
    num: "02",
    title: "We Plan Together",
    desc: "Discuss space, menu options, and availability with our team.",
  },
  {
    num: "03",
    title: "You Celebrate",
    desc: "Confirm the arrangements with our team before making plans. An inquiry is not a confirmed booking.",
  },
];

const amenities = [
  "Birthday dinners",
  "Anniversary celebrations",
  "Corporate and team dinners",
  "Client dinners",
  "Showers and family gatherings",
  "Milestone celebrations",
];

export default function Events() {
  return (
    <main>
      {/* HERO */}
      <section className="relative w-full h-[400px] md:h-[45vh] overflow-hidden">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
        >
          <Image src="/assets/pages/Events/Events-Hero-optimized.jpg" alt="Events at Siena" fill className="object-cover object-[50%_40%]" priority sizes="100vw" />
        </motion.div>
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4 pt-14 md:pt-16">
          <motion.div
            className="flex items-center gap-3 mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="w-10 md:w-16 h-px bg-gradient-to-r from-transparent to-[#e0b265]/80" />
            <span className="text-[#e0b265] text-[11px] tracking-[0.4em]">✦</span>
            <div className="w-10 md:w-16 h-px bg-gradient-to-l from-transparent to-[#e0b265]/80" />
          </motion.div>
          <motion.h1
            className="text-[#e0b265] text-[38px] sm:text-[50px] md:text-[82px] lg:text-[104px] leading-none tracking-[0.06em] uppercase"
            style={{ fontFamily: "'Palmore-Light', serif" }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            Events at Siena Alpharetta
          </motion.h1>
          <motion.div
            className="flex items-center gap-3 mt-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
          >
            <div className="w-10 md:w-16 h-px bg-gradient-to-r from-transparent to-[#e0b265]/80" />
            <span className="text-[#e0b265] text-[11px] tracking-[0.4em]">✦</span>
            <div className="w-10 md:w-16 h-px bg-gradient-to-l from-transparent to-[#e0b265]/80" />
          </motion.div>
        </div>
      </section>

      {/* MARQUEE */}
      <section className="w-full bg-[#030302] py-5 overflow-hidden">
        <style>{`
          @keyframes mq-ev { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
          .mq-ev { display:flex; width:max-content; animation:mq-ev 22s linear infinite; }
        `}</style>
        <div className="mq-ev">
          {[0, 1].map((r) => (
            <div key={r} className="flex items-center">
              <span className="text-white text-[15px] font-semibold tracking-[0.2em] uppercase px-8 whitespace-nowrap">PRIVATE DINNERS</span>
              <img src="/assets/star.svg" alt="decorative star" className="w-5 h-5 flex-shrink-0" />
              <span className="text-white text-[15px] font-semibold tracking-[0.2em] uppercase px-8 whitespace-nowrap">CORPORATE GATHERINGS</span>
              <img src="/assets/star.svg" alt="decorative star" className="w-5 h-5 flex-shrink-0" />
              <span className="text-white text-[15px] font-semibold tracking-[0.2em] uppercase px-8 whitespace-nowrap">COCKTAIL RECEPTIONS</span>
              <img src="/assets/star.svg" alt="decorative star" className="w-5 h-5 flex-shrink-0" />
              <span className="text-white text-[15px] font-semibold tracking-[0.2em] uppercase px-8 whitespace-nowrap">MILESTONE CELEBRATIONS</span>
              <img src="/assets/star.svg" alt="decorative star" className="w-5 h-5 flex-shrink-0" />
            </div>
          ))}
        </div>
      </section>

      {/* INTRO + EVENTS SLIDER */}
      <section
        className="relative w-full pt-[80px] pb-[80px] overflow-hidden"
        data-bg="/assets/update_homepage_something_esp.webp"
        style={{
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="w-full max-w-[1180px] mx-auto px-4">
          <div className="flex flex-col items-center text-center pb-[30px]">
            <motion.img
              src="/assets/icon6.svg"
              alt=""
              className="w-[60px] md:w-[75px]"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            />
            <div className="relative inline-block">
              <motion.h2
                className="text-white text-[34px] sm:text-[46px] md:text-[80px] lg:text-[95px] leading-[0.9] tracking-[0.06em] uppercase"
                style={{ fontFamily: "'Palmore-Light', serif" }}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
              >
                Host Your Event
              </motion.h2>
              <motion.span
                className="absolute left-1/2 top-[105%] -translate-x-1/2 -translate-y-[12%] w-full text-[#e0b265] text-[26px] sm:text-[34px] md:text-[60px] lg:text-[85px] leading-none"
                style={{
                  fontFamily: "'AguafinaScript-Regular', cursive",
                  textShadow: "3px 3px 0 #1b312e,-3px -3px 0 #1b312e,3px -3px 0 #1b312e,-3px 3px 0 #1b312e,0 3px 0 #1b312e,0 -3px 0 #1b312e,3px 0 0 #1b312e,-3px 0 0 #1b312e",
                }}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: 0.35, ease: "easeOut" }}
              >
                at Siena
              </motion.span>
            </div>
            <motion.p
              className="text-white/80 text-lg md:text-xl leading-[140%] max-w-[780px] mt-12 md:mt-24"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.5, ease: "easeOut" }}
            >
              Siena hosts group dinners and private celebrations in Alpharetta. Share your preferred date, guest count, and occasion so our team can discuss space, menu options, and availability. An inquiry is not a confirmed booking.
            </motion.p>
            <p className="text-white/80 mt-5">
              <Link href="/menus" className="underline">View our current menu</Link> or call <a href="tel:+14049990373" className="underline">(404) 999-0373</a> to discuss your gathering.
            </p>
            <motion.a
              href="/event-inquiry"
              className="group bg-[#e0b265] text-[#1b312e] px-4 md:px-9 mt-[30px] py-2 font-normal text-[14px] md:text-[15px] leading-[24px] flex items-center gap-2 border border-transparent hover:bg-white hover:text-[#1b312e] hover:border-white transition"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.65, ease: "easeOut" }}
            >
              INQUIRE ABOUT AN EVENT
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M15.3025 11.0285L2 11.0285L2 8.97146L15.3025 8.97146L11.1214 4.45436L12.4872 3L19 10L12.4872 17L11.1214 15.5456L15.3025 11.0285Z" fill="#1b312e" />
              </svg>
            </motion.a>
          </div>
        </div>
        <div className="w-full max-w-[1180px] mx-auto mt-6">
          <EventsSlider />
        </div>
        <p className="text-white/70 text-sm leading-relaxed text-center max-w-[780px] mx-auto mt-8 px-4">
          Looking for a past seasonal event? Read our{" "}
          <Link href="/alpharetta-restaurant-week" className="text-[#e0b265] underline underline-offset-4 hover:text-white">
            October 2026 Restaurant Week archive
          </Link>. The October 10–17 event has ended; visit our{" "}
          <Link href="/menus" className="text-[#e0b265] underline underline-offset-4 hover:text-white">current menu</Link>{" "}
          to plan your next dinner.
        </p>
      </section>

      {/* DIVIDER — gold strip of diamonds */}
      <div aria-hidden="true" className="siena-diamond-strip" />

      <ViewOurSpace />

      {/* DIVIDER */}
      <section className="relative w-full h-[58px]">
        <img src="/assets/divisor_negro.svg" alt="decorative divider" className="absolute inset-0 w-full h-full object-cover" />
      </section>

      {/* HOW IT WORKS */}
      <section
        className="relative w-full py-[80px] overflow-hidden"
        style={{ backgroundColor: "#030302" }}
      >
        <div className="w-full max-w-[1180px] mx-auto px-4">
          <div className="flex flex-col items-center text-center mb-14">
            <motion.img
              src="/assets/icono_123.svg"
              alt=""
              className="w-[60px] md:w-[75px]"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            />
            <div className="relative inline-block">
              <motion.h2
                className="text-[#e0b265] text-[34px] sm:text-[46px] md:text-[80px] lg:text-[95px] leading-[0.9] tracking-[0.06em] uppercase"
                style={{ fontFamily: "'Palmore-Light', serif" }}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
              >
                How It Works
              </motion.h2>
              <motion.span
                className="pointer-events-none absolute left-1/2 top-full -translate-x-1/2 -translate-y-[20%] md:-translate-y-[35%] text-[#e0b265] text-[22px] sm:text-[28px] md:text-[60px] lg:text-[85px] leading-none whitespace-nowrap"
                style={{ fontFamily: "'AguafinaScript-Regular', cursive" }}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: 0.35, ease: "easeOut" }}
              >
                simple &amp; seamless
              </motion.span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 mt-16 md:mt-20">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                className="flex flex-col items-center md:items-start text-center md:text-left p-6 md:p-8 border-t border-[#e0b265]/20 md:border-t-0 md:border-l first:border-t-0 first:border-l-0"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: i * 0.15, ease: "easeOut" }}
                whileHover={{ y: -5, transition: { duration: 0.22 } }}
              >
                <span
                  className="text-[#e0b265] text-[36px] md:text-[64px] leading-none mb-3"
                  style={{ fontFamily: "'Palmore-Light', serif" }}
                >
                  {step.num}
                </span>
                <div className="w-8 h-[2px] bg-[#e0b265] mb-4" />
                <h3
                  className="text-[#e0b265] text-[28px] md:text-[32px] leading-tight mb-3"
                  style={{ fontFamily: "'Palmore-Light', serif" }}
                >
                  {step.title}
                </h3>
                <p className="text-white/70 text-[15px] md:text-[16px] leading-[1.7]">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* DIVIDER */}
      <section className="relative w-full h-[40px] md:h-[58px] overflow-hidden bg-[#f4eedd]">
        <img src="/assets/divisor_beige.svg" alt="decorative divider" className="absolute inset-0 w-full h-full object-cover" />
      </section>

      {/* WHAT WE OFFER */}
      <section
        className="relative w-full py-[80px] overflow-hidden"
        style={{ backgroundColor: "#1b312e" }}
      >
        <div className="w-full max-w-[1180px] mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">

            <motion.div
              className="flex-1"
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="relative overflow-hidden">
                <img
                  src="/assets/pages/Events/what-we-offer-optimized.jpg"
                  alt="Siena event space"
                  className="w-full h-[300px] md:h-[480px] object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-4 border border-[#e0b265]/50 pointer-events-none" />
              </div>
            </motion.div>

            <motion.div
              className="flex-1 flex flex-col gap-6"
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <img src="/assets/icon6.svg" alt="event planning icon" className="w-[55px] md:w-[65px]" />
              <h2
                className="text-[#e0b265] text-[30px] sm:text-[38px] md:text-[56px] leading-none tracking-[0.06em] uppercase"
                style={{ fontFamily: "'Palmore-Light', serif" }}
              >
                What We Offer
              </h2>
              <div className="w-10 h-[2px] bg-[#e0b265]" />
              <ul className="flex flex-col gap-3">
                {amenities.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-white/80 text-[15px] md:text-[16px] leading-[1.6]">
                    <span className="w-[6px] h-[6px] rounded-full bg-[#e0b265] flex-shrink-0 mt-[9px]" />
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href="/event-inquiry"
                className="group bg-[#e0b265] text-[#1b312e] px-4 md:px-9 py-2 mt-2 font-normal text-[14px] md:text-[15px] leading-[24px] flex items-center gap-2 w-fit border border-transparent hover:bg-white hover:text-[#1b312e] transition"
              >
                INQUIRE NOW
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M15.3025 11.0285L2 11.0285L2 8.97146L15.3025 8.97146L11.1214 4.45436L12.4872 3L19 10L12.4872 17L11.1214 15.5456L15.3025 11.0285Z" fill="#1b312e" />
                </svg>
              </a>
            </motion.div>

          </div>

          <div className="mx-auto mt-16 max-w-5xl border-t border-white/15 pt-12 text-white/80 leading-7 space-y-5">
            <h2 className="text-2xl md:text-3xl text-[#e0b265]">Private Events, Group Dining &amp; Catering in Alpharetta</h2>
            <p>
              Whether you are planning an executive boardroom dinner, a milestone birthday celebration, a bridal or baby shower, an engagement toast, an anniversary gathering, or a seasonal holiday party, Siena Restaurant &amp; Bar makes group hosting effortless at 124 Devore Rd in Alpharetta, GA 30009. Our warm, European-inspired dining room and full cocktail bar sit just minutes from Downtown Alpharetta, Avalon, Windward, and GA-400, with complimentary on-site parking for all of your guests.
            </p>
            <p>
              Because Executive Chef Baba Estavillo&apos;s kitchen cooks in a generous Mediterranean and Italian sharing-plate tradition, group menus feel abundant, interactive, and seamless to serve. Hosts commonly build a custom progression starting with Lavender Whipped Feta, Hummus della Casa, Baba Ghanoush, Cavolfiore Croccante, and Calamari Fritti Siena, followed by handmade pastas like Rigatoni alla Vodka and Bucatini al Pepe Nero, grilled entrées including Chicken Tawook, Salmon Limone, Mediterranean Branzino, Braised Lamb Shank, and Lamb Chops, and house desserts such as Pistachio Baklava Cheesecake and Tiramisu della Casa.
            </p>
            <p>
              Vegetarian, vegan, and gluten-free friendly guests are naturally well cared for across our menu, and our bar team can tailor welcome cocktails, a curated wine selection from our thirty-bottle list, or zero-proof pairings for your evening. Hosting on a Friday? Live music plays from 7:00 PM to 10:00 PM and adds instant atmosphere to your celebration. Prefer to host at your office, home, or an outside venue in Alpharetta, Roswell, Johns Creek, Milton, or Cumming? Explore our{" "}
              <Link href="/catering-alpharetta" className="text-[#e0b265] underline">Mediterranean &amp; Italian catering in Alpharetta</Link> or{" "}
              <Link href="/private-dining-alpharetta" className="text-[#e0b265] underline">private dining guide</Link>, then submit your date and estimated headcount through our{" "}
              <Link href="/event-inquiry" className="text-[#e0b265] underline">event inquiry form</Link> or call (404) 999-0373.
            </p>
            <h3 className="text-xl text-[#e0b265] pt-2">Event Planning Details at a Glance</h3>
            <p>
              Our women-led hospitality team coordinates every detail directly—from flexible table layouts for intimate ten-person dinners to larger celebratory clusters across the dining room, custom printed menus, pacing for toasts and speeches, and dedicated service staff. We recommend submitting your inquiry at least two weeks in advance for weekend evenings and earlier for spring showers, graduations, and November–December holiday parties. Dinner service runs Tuesday through Thursday and Sunday from 4:00 PM to 10:00 PM, and Friday and Saturday from 4:00 PM to 12:00 AM, with Tuesday–Thursday Happy Hour from 4:00 PM to 6:00 PM for casual corporate mixers and after-work receptions.
            </p>
            <h3 className="text-xl text-[#e0b265] pt-2">Sample Group Menu Progression</h3>
            <p>
              <strong>First Course (Shareable Mezze &amp; Antipasti):</strong> Tables open with warm pita and house-made Lavender Whipped Feta, Hummus della Casa, Baba Ghanoush, crispy Cavolfiore Croccante, and Calamari Fritti Siena so guests can graze immediately upon arrival while sipping welcome drinks.
            </p>
            <p>
              <strong>Second Course (Handmade Pasta &amp; Grilled Entrées):</strong> Choose a curated mix of Rigatoni alla Vodka, Bucatini al Pepe Nero, Chicken Tawook, Salmon Limone, Mediterranean Branzino, Braised Lamb Shank, and Lamb Chops—served either family-style down the center of the table or individually plated to match the formality of your event.
            </p>
            <p>
              <strong>Sweet Finish &amp; Bar Pairings:</strong> Close the night with Pistachio Baklava Cheesecake, Tiramisu della Casa, and espresso or digestifs. Our bar team can customize signature welcome cocktails, curated red and white wine pairings from our thirty-bottle cellar, and zero-proof botanical drinks for guests who prefer non-alcoholic options.
            </p>
            <h3 className="text-xl text-[#e0b265] pt-2">Private Event FAQs</h3>
            <p>
              <strong>What types of events work best at Siena?</strong> Corporate client dinners, executive team celebrations, milestone birthdays, wedding rehearsal dinners, bridal and baby showers, anniversary toasts, graduation dinners, and seasonal holiday parties all fit naturally in our Alpharetta dining room.
            </p>
            <p>
              <strong>Is there parking for large groups?</strong> Yes. Siena has a complimentary surface parking lot right outside 124 Devore Rd with step-free accessible spaces near the entrance, making arrival simple for guests traveling from Downtown Alpharetta, Avalon, Roswell, Johns Creek, Milton, and Cumming.
            </p>
            <p>
              <strong>Can we arrange live music or off-site catering?</strong> Friday evenings feature live music from 7:00 PM to 10:00 PM built right into the atmosphere, and if you are hosting at an office, home, or outside venue, our kitchen provides custom Mediterranean and Italian catering trays for pickup or coordinated drop-off across North Fulton.
            </p>
            <p>
              <strong>How do we confirm availability and pricing?</strong> Share your preferred date, approximate guest count, and event style through our event inquiry form or call (404) 999-0373. Co-owner Aida Lemma and our events team will reply promptly with custom menu options, seating arrangements, and transparent pricing.
            </p>
            <h3 className="text-xl text-[#e0b265] pt-2">Why Hosts Across North Fulton Choose Siena</h3>
            <p>
              <strong>Central Alpharetta Access Without Parking Stress:</strong> Sitting just off Haynes Bridge Road five minutes from Downtown Alpharetta and Avalon, 124 Devore Rd gives guests easy access from GA-400, Roswell, Johns Creek, Milton, and Cumming—with complimentary surface parking steps from the front door and wheelchair-accessible entry.
            </p>
            <p>
              <strong>Scratch-Made Menu Built for Dietary Variety:</strong> Feeding a mixed group of meat lovers, seafood fans, vegetarians, vegans, and gluten-free diners is effortless when Executive Chef Baba Estavillo&apos;s kitchen prepares Mediterranean mezze, roasted vegetables, fresh salads, handmade pastas, grilled chicken, branzino, salmon, and lamb from scratch every evening.
            </p>
            <p>
              <strong>Warm Atmosphere &amp; Dedicated Women-Led Coordination:</strong> From intimate anniversary tables and rehearsal dinners to corporate client evenings and seasonal holiday receptions, you work directly with our hospitality leadership from your first inquiry through the final dessert course—ensuring attentive pacing, polished cocktails, and a memorable night for every guest.
            </p>
            <p>
              <strong>Flexible Timing for Weeknights &amp; Weekends:</strong> Tuesday through Thursday evenings (including Happy Hour from 4:00 PM to 6:00 PM) offer a relaxed, easy-to-book window for North Fulton corporate dinners, client appreciation receptions, and team milestones, while Friday nights (with live music from 7:00 PM to 10:00 PM) and Saturday evenings (open until midnight) bring high-energy weekend celebration vibes.
            </p>
            <p>
              <strong>Simple Next Steps:</strong> Submit your preferred date, estimated guest count, and any dietary or seating preferences through our online event inquiry form—or call our Alpharetta hospitality desk directly at (404) 999-0373—and our team will send a tailored proposal promptly.
            </p>
          </div>
        </div>
      </section>

      
    </main>
  );
}
