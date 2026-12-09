"use client";
import LandingPage from "@/components/LandingPage";
import { H1, H1_SCRIPT, MARQUEE, INTRO, BLOCKS, FAQS, REVIEWS, PRACTICAL, CLOSING } from "./content";

export default function NewYearsEveAlpharetta() {
  return (
    <LandingPage
      slug="new-years-eve-alpharetta"
      h1={H1}
      h1Script={H1_SCRIPT}
      heroImage="/assets/events/1779117506791_jvttbu.webp"
      heroAlt="Guests raising glasses at a celebration at Siena Restaurant & Bar in Alpharetta"
      marquee={MARQUEE}
      intro={INTRO}
      blocks={BLOCKS}
      faqs={FAQS}
      reviews={REVIEWS}
      practical={PRACTICAL}
      closing={CLOSING}
    />
  );
}
