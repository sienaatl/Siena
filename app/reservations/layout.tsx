import { diningMetadata } from "@/lib/page-metadata";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

export const metadata = diningMetadata("reservations", "Reservations for Dinner in Alpharetta", "Reserve a table at Siena Restaurant & Bar in Alpharetta for Mediterranean and Italian dining. Choose your date and party size, or inquire about a group.");

export default function ReservationsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BreadcrumbSchema trail={[{ name: "Reservations", path: "/reservations" }]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": "https://sienaatl.com/reservations#faq",
        url: "https://sienaatl.com/reservations",
        about: { "@id": "https://sienaatl.com/#restaurant" },
        isPartOf: { "@id": "https://sienaatl.com/#website" },
        mainEntity: [
          { "@type": "Question", name: "How do I book a table online?", acceptedAnswer: { "@type": "Answer", text: "Choose your guest count, date, and an available time. Enter your contact details, occasion, and special requests. Review the details and select Complete Reservation. Look for the Reservation Confirmed message and confirmation number." } },
          { "@type": "Question", name: "How should I share allergies or dietary restrictions?", acceptedAnswer: { "@type": "Answer", text: "Include allergies and dietary restrictions in your reservation notes and discuss them with your server. Contact the restaurant about a particular dish before your visit; a reservation note alone does not confirm that a dish can meet your needs." } },
          { "@type": "Question", name: "Where should I go, and is parking available?", acceptedAnswer: { "@type": "Answer", text: "Siena is at 124 Devore Rd, Alpharetta, GA 30009. Free parking is available, with accessible parking near the door and a step-free entrance. Allow time to park before your reservation." } },
        ],
      }) }} />
      {children}
    </>
  );
}
