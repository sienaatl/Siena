import { diningMetadata } from "@/lib/page-metadata";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import { FAQS } from "./content";

export const metadata = diningMetadata(
  "new-years-eve-alpharetta",
  "New Year's Eve 2026 Dinner in Alpharetta",
  "Ring in 2027 at Siena in Alpharetta: open Dec 31, 4 PM to 1 AM, with our full Mediterranean and Italian menu, live entertainment and a champagne toast at midnight. Reservations required.",
);

/**
 * Structured data: BreadcrumbList, FAQPage and an Event for the night itself.
 * The Restaurant entity stays in the root layout.
 */

const plain = (html: string) => html.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

export default function Layout({ children }: { children: React.ReactNode }) {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: plain(f.a) },
    })),
  };
  const eventSchema = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: "New Year's Eve 2026 at Siena Restaurant & Bar",
    description:
      "New Year's Eve dinner in Alpharetta with the full Mediterranean and Italian menu, live entertainment, party favors and a champagne toast at midnight. Reservations required.",
    startDate: "2026-12-31T16:00:00-05:00",
    endDate: "2027-01-01T01:00:00-05:00",
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    image: ["https://sienaatl.com/assets/events/1779117506791_jvttbu.webp"],
    url: "https://sienaatl.com/new-years-eve-alpharetta",
    location: {
      "@type": "Place",
      name: "Siena Restaurant & Bar",
      address: {
        "@type": "PostalAddress",
        streetAddress: "124 Devore Rd",
        addressLocality: "Alpharetta",
        addressRegion: "GA",
        postalCode: "30009",
        addressCountry: "US",
      },
    },
    organizer: { "@type": "Organization", name: "Siena Restaurant & Bar", url: "https://sienaatl.com" },
  };
  return (
    <>
      <BreadcrumbSchema trail={[{ name: "New Year's Eve in Alpharetta", path: "/new-years-eve-alpharetta" }]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(eventSchema) }} />
      {children}
    </>
  );
}
