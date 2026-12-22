"use client";
import Link from "next/link";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

const faqs = [
  {
    question: "Is Siena located in Roswell?",
    answer:
      "No. Siena is located at 124 Devore Rd in neighboring Alpharetta, Georgia—just a short drive north from Historic Roswell and Canton Street. This page is intended for Roswell-area diners looking for a nearby Mediterranean and Italian dining option.",
  },
  {
    question: "How far is Siena from Canton Street in Roswell?",
    answer:
      "Siena is roughly 10 to 15 minutes from Canton Street and Historic Roswell via Alpharetta Highway (GA-9) or GA-400, with free on-site parking waiting for you right at 124 Devore Rd.",
  },
  {
    question: "What kind of dining experience does Siena offer?",
    answer:
      "Siena offers full-service Mediterranean and Italian-inspired dinner with shareable hummus and mezze, handmade pasta, fresh seafood, grilled lamb and filet mignon kabobs, handcrafted cocktails and curated wines in an elevated, welcoming atmosphere.",
  },
  {
    question: "What are Siena's hours for dinner, happy hour and live music?",
    answer:
      "Siena is open for dinner Tuesday through Thursday and Sunday from 4:00 PM to 10:00 PM, and Friday through Saturday from 4:00 PM to 12:00 AM (closed Mondays). Happy hour runs Tuesday–Thursday 4:00 PM to 6:00 PM, and live music plays every Friday from 7:00 PM to 10:00 PM.",
  },
  {
    question: "Is Siena good for special occasions near Roswell?",
    answer:
      "Yes. Siena is suited to date nights, anniversaries, birthday dinners, business dinners and private events for guests traveling from Roswell, East Cobb, Milton, Johns Creek and nearby North Atlanta communities.",
  },
];

export default function RoswellPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <main className="bg-[#1b312e] text-white">
      <BreadcrumbSchema trail={[{ name: "Mediterranean Restaurant Near Roswell", path: "/mediterranean-restaurant-near-roswell-ga" }]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section className="mx-auto max-w-5xl px-6 pb-20 pt-36 text-center md:pt-44">
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.35em] text-[#e0b265]">Near Roswell, Georgia</p>
        <h1 className="text-5xl uppercase leading-none text-[#e0b265] md:text-7xl" style={{ fontFamily: "'Palmore-Light', serif" }}>
          Mediterranean Restaurant Near Roswell, GA
        </h1>
        <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-white/85">
          Searching for an upscale Mediterranean restaurant near Roswell? Siena is located in neighboring Alpharetta and welcomes guests from Roswell and across North Atlanta for Mediterranean-inspired cuisine, Italian influences and signature cocktails.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link href="/reservations" className="border border-[#e0b265] px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#e0b265]">Reserve a Table</Link>
          <Link href="/menus" className="border border-[#e0b265] px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#e0b265]">View Menu</Link>
        </div>
      </section>

      <section className="bg-[#f4efe5] text-[#1b312e]">
        <div className="mx-auto max-w-5xl px-6 py-16 md:py-24">
          <h2 className="text-4xl uppercase text-[#7d2333] md:text-5xl" style={{ fontFamily: "'Palmore-Light', serif" }}>Why Roswell Diners Choose Siena</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            <div><h3 className="text-2xl font-semibold">Mediterranean + Italian</h3><p className="mt-3 leading-7">Siena combines Mediterranean inspiration with Italian influences across shareable dishes, seafood, grilled plates and pasta.</p></div>
            <div><h3 className="text-2xl font-semibold">Occasion Dining</h3><p className="mt-3 leading-7">The dining room and cocktail program make Siena a natural choice when the meal is part of a date night, birthday, anniversary or business dinner.</p></div>
            <div><h3 className="text-2xl font-semibold">Full-Service Experience</h3><p className="mt-3 leading-7">For diners comparing Mediterranean options around Roswell, Siena offers a polished sit-down experience designed for a complete evening out.</p></div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16 md:py-24">
        <h2 className="text-4xl uppercase text-[#e0b265] md:text-5xl" style={{ fontFamily: "'Palmore-Light', serif" }}>Worth the Trip From Roswell</h2>
        <p className="mt-6 max-w-3xl leading-8 text-white/85">
          Siena offers an elevated setting for date nights, anniversaries, birthday dinners, business dinners and evenings with friends. Our restaurant is at 124 Devore Rd in Alpharetta, not Roswell, so guests can plan their visit with accurate location information. From Historic Roswell and Canton Street, take Alpharetta Highway (GA-9) north or hop on GA-400 to Old Milton Parkway—free on-site parking means you never have to circle for a spot before dinner.
        </p>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <div className="border border-white/15 bg-white/5 p-6">
            <h3 className="text-2xl text-[#e0b265]">What to Order at Siena</h3>
            <p className="mt-3 leading-7 text-white/80">
              Start the table with house-made Mediterranean dips, warm bread, calamari and shareable mezze before moving to handmade Italian pastas, Mediterranean branzino and grilled seafood, tender lamb dishes or filet mignon kabobs. Our bar pairs dinner with signature cocktails like the Monaco and Lady Godiva alongside coastal European and California wines.
            </p>
          </div>
          <div className="border border-white/15 bg-white/5 p-6">
            <h3 className="text-2xl text-[#e0b265]">Hours, Live Music &amp; Reservations</h3>
            <p className="mt-3 leading-7 text-white/80">
              Dinner service begins at 4:00 PM Tuesday through Sunday (closed Mondays), staying open until 10:00 PM Tuesday–Thursday and Sunday, and until midnight on Friday and Saturday. Join us Tuesday–Thursday 4–6 PM for happy hour or Friday 7–10 PM for live music. Reserve online or call (404) 999-0373.
            </p>
          </div>
        </div>
        <p className="mt-8 max-w-3xl leading-8 text-white/85">
          Discover more about <Link href="/mediterranean-restaurant-alpharetta" className="font-semibold text-[#e0b265] underline">Mediterranean dining at Siena in Alpharetta</Link>, plan a <Link href="/date-night-alpharetta" className="font-semibold text-[#e0b265] underline">date night</Link>, browse our <Link href="/cocktail-bar-alpharetta" className="font-semibold text-[#e0b265] underline">cocktail bar</Link>, or explore <Link href="/private-dining-alpharetta" className="font-semibold text-[#e0b265] underline">private dining and events</Link>.
        </p>
      </section>

      <section className="bg-[#f4efe5] text-[#1b312e]">
        <div className="mx-auto max-w-4xl px-6 py-16 md:py-24">
          <h2 className="text-center text-4xl uppercase text-[#7d2333] md:text-5xl" style={{ fontFamily: "'Palmore-Light', serif" }}>Frequently Asked Questions</h2>
          <div className="mt-10 space-y-8">
            {faqs.map((faq) => (
              <div key={faq.question} className="border-b border-[#1b312e]/15 pb-6">
                <h3 className="text-xl font-semibold">{faq.question}</h3>
                <p className="mt-3 leading-7 text-[#1b312e]/80">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
