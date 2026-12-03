"use client";
import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import Link from "next/link";

const images: string[] = [];

for (let i = 1; i <= 43; i++) {
  if (i !== 24) {
    images.push(`/assets/gallery${i}.webp`);
  }
}

for (let i = 45; i <= 186; i++) {
  images.push(`/assets/gallery${i}.webp`);
}

const TOTAL = images.length;
// Show this many images on first render; user loads more on demand.
const INITIAL_BATCH = 16;
const LOAD_MORE_BATCH = 32;

export default function Gallery() {
  const [visible, setVisible] = useState(INITIAL_BATCH);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const isLightboxOpen = lightbox !== null;

  const prev = useCallback(
    () => setLightbox((l) => (l !== null ? (l - 1 + TOTAL) % TOTAL : null)),
    []
  );
  const next = useCallback(
    () => setLightbox((l) => (l !== null ? (l + 1) % TOTAL : null)),
    []
  );

  useEffect(() => {
    if (!isLightboxOpen) return;
    const trigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "Tab") {
        const buttons = dialogRef.current?.querySelectorAll<HTMLButtonElement>("button");
        if (buttons?.length) {
          const first = buttons[0];
          const last = buttons[buttons.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      trigger?.focus();
    };
  }, [isLightboxOpen, prev, next]);

  const displayedImages = images.slice(0, visible);
  const hasMore = visible < TOTAL;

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
          <Image
            src="/assets/Siena_20.03.26-A-02.webp"
            alt="Gallery"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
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
            className="text-[#e0b265] text-[28px] sm:text-[38px] md:text-[52px] lg:text-[68px] max-w-[1000px] leading-[0.95] tracking-[0.04em] uppercase"
            style={{ fontFamily: "'Palmore-Light', serif" }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            SIENA RESTAURANT PHOTOS IN ALPHARETTA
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
          @keyframes mq-gal { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
          .mq-gal { display:flex; width:max-content; animation:mq-gal 22s linear infinite; }
          @keyframes gal-fade { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }
          .gal-item { animation: gal-fade 0.5s ease both; }
        `}</style>
        <div className="mq-gal">
          {[0, 1].map((r) => (
            <div key={r} className="flex items-center">
              <span className="text-white text-[15px] font-semibold tracking-[0.2em] uppercase px-8 whitespace-nowrap">MEDITERRANEAN FLAVORS</span>
              <img src="/assets/star.svg" alt="decorative star" className="w-5 h-5 flex-shrink-0" />
              <span className="text-white text-[15px] font-semibold tracking-[0.2em] uppercase px-8 whitespace-nowrap">CRAFTED WITH PASSION</span>
              <img src="/assets/star.svg" alt="decorative star" className="w-5 h-5 flex-shrink-0" />
              <span className="text-white text-[15px] font-semibold tracking-[0.2em] uppercase px-8 whitespace-nowrap">ELEVATED ATMOSPHERE</span>
              <img src="/assets/star.svg" alt="decorative star" className="w-5 h-5 flex-shrink-0" />
              <span className="text-white text-[15px] font-semibold tracking-[0.2em] uppercase px-8 whitespace-nowrap">UNFORGETTABLE MOMENTS</span>
              <img src="/assets/star.svg" alt="decorative star" className="w-5 h-5 flex-shrink-0" />
            </div>
          ))}
        </div>
      </section>

      {/* SECTION HEADER */}
      <section className="w-full pt-[70px] pb-[40px] px-4 md:px-6" style={{ backgroundColor: "#1b312e" }}>
        <div className="flex flex-col items-center text-center">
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
              A Visual Story
            </motion.h2>
            <motion.span
              className="pointer-events-none absolute left-1/2 top-full -translate-x-1/2 -translate-y-[20%] md:-translate-y-[35%] text-[#e0b265] text-[22px] sm:text-[28px] md:text-[60px] lg:text-[85px] leading-none whitespace-nowrap"
              style={{
                fontFamily: "'AguafinaScript-Regular', cursive",
                textShadow: `2px 2px 0 #1b312e,-2px -2px 0 #1b312e,2px -2px 0 #1b312e,-2px 2px 0 #1b312e`,
              }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.35, ease: "easeOut" }}
            >
              crafted
            </motion.span>
          </div>
          <motion.p
            className="text-white/80 text-[16px] md:text-[18px] lg:text-xl leading-[140%] max-w-[600px] mt-12 md:mt-24"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.5, ease: "easeOut" }}
          >
            Take a look inside Siena Restaurant &amp; Bar in Alpharetta. Explore
            photographs of our dining room, dishes, cocktails and gatherings, then
            picture your own evening here. Select a photograph for a closer look,
            or load more images to continue browsing. For current dishes and prices,
            use our menu; photographs may show items from earlier menus or events.
          </motion.p>
          <p className="text-white/80 text-base leading-relaxed max-w-[650px] mt-6">
            Ready to visit? <Link className="text-[#e0b265] underline" href="/menus">Explore dinner and drinks</Link>, browse the <Link className="text-[#e0b265] underline" href="/menus?tab=wines">wine list</Link> or <Link className="text-[#e0b265] underline" href="/reservations">reserve a table</Link> at
            124 Devore Road. For Friday music, check our <Link className="text-[#e0b265] underline" href="/live-music-fridays">live music page</Link>.
            Planning a birthday, celebration or business dinner? <Link className="text-[#e0b265] underline" href="/event-inquiry">Ask our event team</Link> about
            your date and group before choosing a space. Free parking is available,
            and walk-ins are welcome when there is room. For more dining inspiration,
            read our <Link className="text-[#e0b265] underline" href="/blogs/hidden-gems-among-alpharetta">Alpharetta dining story</Link>.
          </p>
          <p className="text-white/80 text-base leading-relaxed max-w-[650px] mt-6">
            Come for <Link className="text-[#e0b265] underline" href="/happy-hour-alpharetta">happy hour Tuesday–Thursday, 4–6 PM</Link>,
            then stay for dinner. The gallery gives you a feel for the room and the food.
            Check the menu for current dishes and drinks, and share your preferred date
            with us when planning a group visit.
          </p>
        </div>
      </section>

      {/* MASONRY GRID */}
      <section className="w-full pb-[60px] px-3 md:px-6" style={{ backgroundColor: "#1b312e" }}>
        <div className="w-full max-w-[1180px] mx-auto">
          {/* CSS column masonry — no per-item JS animation observers */}
          <div className="columns-2 md:columns-3 lg:columns-4 gap-2 md:gap-3 lg:gap-4">
            {displayedImages.map((src, i) => (
              <button
                type="button"
                key={src}
                aria-label={`View Siena Restaurant photo ${i + 1}`}
                className="gal-item block w-full text-left break-inside-avoid mb-2 md:mb-3 lg:mb-4 group relative overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-[#e0b265] focus-visible:outline-offset-2"
                style={{ animationDelay: `${Math.min(i % 8, 7) * 0.04}s` }}
                onClick={() => setLightbox(i)}
              >
                <img
                  src={src}
                  alt={`Siena ${i + 1}`}
                  loading={i < 12 ? "eager" : "lazy"}
                  decoding="async"
                  width={400}
                  height={300}
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#1b312e]/0 group-hover:bg-[#1b312e]/30 transition-colors duration-400 flex items-center justify-center">
                  <div className="w-9 h-9 border border-[#f4eedd] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                    <span aria-hidden="true" className="text-[#f4eedd] text-lg leading-none">+</span>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Load more button */}
          {hasMore && (
            <div className="flex justify-center mt-10">
              <button
                onClick={() => setVisible((v) => Math.min(v + LOAD_MORE_BATCH, TOTAL))}
                className="group bg-[#e0b265] text-[#1b312e] px-8 py-3 text-[13px] tracking-[0.15em] uppercase flex items-center gap-2 hover:bg-white transition"
              >
                Load More Photos
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 20 20" fill="none">
                  <path d="M10 2v16M2 10l8 8 8-8" stroke="#1b312e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          )}

          <div className="mx-auto mt-14 max-w-4xl border-t border-white/15 pt-10 text-white/80 leading-7 space-y-4">
            <h2 className="text-2xl text-[#e0b265]">Inside Siena Restaurant &amp; Bar in Alpharetta</h2>
            <p>
              Our photo gallery captures the atmosphere, dishes, and craftsmanship you will experience at 124 Devore Rd in Alpharetta, GA 30009. From warm candlelit tables and lush green-and-gold interiors to our lively cocktail bar, every corner of the dining room is designed for unhurried Mediterranean and Italian hospitality—equally welcoming for a Tuesday Happy Hour, a romantic Saturday date night, or a milestone celebration with family and friends.
            </p>
            <p>
              On the culinary side, Executive Chef Baba Estavillo&apos;s scratch kitchen plates vibrant shareable spreads including Lavender Whipped Feta, Hummus della Casa, Baba Ghanoush, crispy Cavolfiore Croccante, and Calamari Fritti Siena alongside handmade Rigatoni alla Vodka, Bucatini al Pepe Nero, Chicken Tawook, Salmon Limone, Mediterranean Branzino, Braised Lamb Shank, and Lamb Chops. At the bar, twelve house cocktails and a thirty-bottle wine list pair naturally with small plates and desserts such as Pistachio Baklava Cheesecake and Tiramisu della Casa.
            </p>
            <p>
              Every Friday evening from 7:00 PM to 10:00 PM, live music fills the dining room, and on Fridays and Saturdays our bar and kitchen stay open until midnight. Complimentary on-site parking is available right outside our doors, minutes from Downtown Alpharetta, Avalon, and the Ameris Bank Amphitheatre. Browse our{" "}
              <Link href="/menus" className="text-[#e0b265] underline">current dinner and drinks menu</Link>,{" "}
              <Link href="/reservations" className="text-[#e0b265] underline">reserve a table online</Link>, or explore{" "}
              <Link href="/private-dining-alpharetta" className="text-[#e0b265] underline">private dining</Link> and{" "}
              <Link href="/catering-alpharetta" className="text-[#e0b265] underline">catering in Alpharetta</Link>.
            </p>
            <h3 className="text-xl text-[#e0b265] pt-3">What You Will Experience at Siena</h3>
            <p>
              <strong>Warm, European-Inspired Dining Room:</strong> Deep emerald walls, brushed gold accents, warm pendant lighting, and generous table spacing give Siena an inviting coastal-European elegance that feels equally right for a relaxed weeknight dinner or a dressed-up anniversary celebration.
            </p>
            <p>
              <strong>Scratch-Made Mediterranean &amp; Italian Plates:</strong> Every photo of our food reflects real dishes served nightly—whipped spreads finished with olive oil and herbs, crisp golden calamari and cauliflower, handmade pastas tossed to order, fire-kissed lamb chops and chicken tawook, and plated desserts crafted in house.
            </p>
            <p>
              <strong>Signature Cocktail Bar &amp; Curated Wine List:</strong> Pull up a seat at the bar for Tuesday–Thursday Happy Hour (4:00 PM–6:00 PM), sip one of twelve house cocktails like our espresso martini or citrus-forward Mediterranean pours, or stay late until midnight on Fridays and Saturdays with live music every Friday from 7:00 PM to 10:00 PM.
            </p>
            <p>
              <strong>Celebrations, Private Dinners &amp; Catering:</strong> Our gallery also highlights real birthdays, corporate dinners, showers, and holiday gatherings hosted at 124 Devore Rd. Use our event inquiry form or call (404) 999-0373 to start planning your own evening.
            </p>
            <p>
              <strong>Convenient Alpharetta Location &amp; Hours:</strong> Located at 124 Devore Rd, Alpharetta, GA 30009 with complimentary surface parking and step-free access, Siena is five minutes from Downtown Alpharetta and Avalon and ten minutes from Ameris Bank Amphitheatre. We serve dinner Tuesday–Thursday and Sunday from 4:00 PM to 10:00 PM, and Friday–Saturday from 4:00 PM to 12:00 AM (closed Mondays).
            </p>
            <p>
              <strong>Dining Room &amp; Culinary Highlights:</strong> Whether you are sharing Lavender Whipped Feta and Calamari Fritti Siena at the bar, savoring Rigatoni alla Vodka or Mediterranean Branzino in the main dining room, or celebrating with Pistachio Baklava Cheesecake and Tiramisu della Casa, every visit reflects our commitment to scratch Mediterranean and Italian cooking and warm women-led hospitality.
            </p>
            <p>
              <strong>Plan Your Evening from These Photos:</strong> Seen a dish or cocktail that caught your eye? Explore our full live menu for current ingredients and pricing, check out Tuesday–Thursday Happy Hour from 4:00 PM to 6:00 PM, or reserve a table for Friday Live Music (7:00 PM–10:00 PM) and late-night drinks until midnight on Fridays and Saturdays.
            </p>
            <p>
              <strong>Share Your Siena Moments:</strong> Dining with us at 124 Devore Rd? Follow and tag @sienaatl on Instagram, Facebook, and TikTok—or call (404) 999-0373 if you are planning a birthday, anniversary, corporate dinner, or off-site catering spread in Alpharetta, Roswell, Johns Creek, or Milton.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#030302] px-6 py-14">
        <div className="max-w-4xl mx-auto text-white/80 text-base leading-relaxed">
          <h2 className="text-[#e0b265] text-3xl mb-8">From photos to dinner plans</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-[#e0b265] text-xl mb-3">Food to share</h3>
              <p>Our Mediterranean and Italian menu includes tapas-style small plates, pasta and grilled dishes.
                Start with hummus or whipped feta, then choose lamb chops, seafood or pasta.
                <Link href="/menus" className="text-[#e0b265] underline"> Check the current menu</Link> for dishes and prices.</p>
            </div>
            <div>
              <h3 className="text-[#e0b265] text-xl mb-3">A night at Siena</h3>
              <p>Visit us at 124 Devore Road in Alpharetta. Come for dinner, cocktails or
                <Link href="/live-music-fridays" className="text-[#e0b265] underline"> Friday live music, 7–10 PM</Link>.
                Free parking is available. Reserve ahead, or walk in when there is room.</p>
            </div>
            <div>
              <h3 className="text-[#e0b265] text-xl mb-3">Your group and date</h3>
              <p>Use the photos to explore the dining room, then tell our team about your
                guest count and preferred date. Photos show past dishes and gatherings;
                they do not confirm space or menu availability. <Link href="/event-inquiry" className="text-[#e0b265] underline">Ask about a group visit</Link>.</p>
            </div>
          </div>
        </div>
      </section>

      {/* LIGHTBOX */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Siena Restaurant photo gallery"
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setLightbox(null)}
          >
            <button
              ref={closeRef}
              className="absolute top-4 right-4 md:top-6 md:right-6 text-white/70 hover:text-[#f4eedd] z-10 w-10 h-10 flex items-center justify-center transition"
              onClick={() => setLightbox(null)}
              aria-label="Close"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>

            <button
              className="absolute left-2 md:left-6 z-10 w-12 h-12 bg-[#e0b265] flex items-center justify-center hover:bg-[#1b312e] transition"
              onClick={(e) => { e.stopPropagation(); prev(); }}
              aria-label="Previous"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M4.69751 8.97146L18 8.97146L18 11.0285L4.69751 11.0285L8.87864 15.5456L7.51284 17L1 10L7.51284 3L8.87864 4.45436L4.69751 8.97146Z" fill="#1b312e" />
              </svg>
            </button>

            <motion.img
              key={lightbox}
              src={images[lightbox]}
              alt={`Gallery ${lightbox + 1}`}
              className="max-w-[90vw] max-h-[85vh] object-contain shadow-2xl"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            />

            <button
              className="absolute right-2 md:right-6 z-10 w-12 h-12 bg-[#e0b265] flex items-center justify-center hover:bg-[#1b312e] transition"
              onClick={(e) => { e.stopPropagation(); next(); }}
              aria-label="Next"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M15.3025 11.0285L2 11.0285L2 8.97146L15.3025 8.97146L11.1214 4.45436L12.4872 3L19 10L12.4872 17L11.1214 15.5456L15.3025 11.0285Z" fill="#1b312e" />
              </svg>
            </button>

            <span className="absolute bottom-5 left-1/2 -translate-x-1/2 text-white/40 text-[13px] tracking-widest">
              {lightbox + 1} / {TOTAL}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
}
