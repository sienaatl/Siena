import { diningMetadata } from "@/lib/page-metadata";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

export const metadata = diningMetadata("live-music-fridays", "Live Music & Dinner in Alpharetta: Fri & Sat", "Live music in downtown Alpharetta: Fridays 7–10 PM and Saturdays 6–9 PM at Siena. Mediterranean-Italian dinner, cocktails and free parking. Reserve a table.");

// This is an evergreen series, not confirmation of any individual performance.
// Add MusicEvent markup only to a dated page with confirmed, visible event details.
export default function LiveMusicFridaysLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EventSeries",
    "@id": "https://sienaatl.com/live-music-fridays#series",
    url: "https://sienaatl.com/live-music-fridays",
    name: "Live Music Fridays at Siena",
    description:
      "Friday live music from 7 to 10 PM at Siena Restaurant & Bar, 124 Devore Rd in downtown Alpharetta. Enjoy Mediterranean-Italian dinner and signature cocktails such as the Monaco and Lady Godiva. Reservations recommended; walk-ins welcome.",
    mainEntityOfPage: "https://sienaatl.com/live-music-fridays",
    eventSchedule: {
      "@type": "Schedule",
      repeatFrequency: "P1W",
      scheduleTimezone: "America/New_York",
      byDay: "https://schema.org/Friday",
      startTime: "19:00",
      endTime: "22:00",
    },
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Restaurant",
      "@id": "https://sienaatl.com/#restaurant",
      name: "Siena Restaurant & Bar",
      address: {
        "@type": "PostalAddress",
        streetAddress: "124 Devore Rd",
        addressLocality: "Alpharetta",
        addressRegion: "GA",
        postalCode: "30009",
        addressCountry: "US",
      },
      telephone: "+1-404-999-0373",
      url: "https://sienaatl.com/",
    },
    image: "https://sienaatl.com/assets/Siena_20.03.26-A-05.webp",
  };

  const saturdayJsonLd = {
    ...jsonLd,
    "@id": "https://sienaatl.com/live-music-fridays#saturday-social",
    name: "Siena Saturday Social",
    description:
      "Live guitar, Mediterranean-Italian dinner and cocktails every Saturday from 6 to 9 PM at Siena Restaurant & Bar, 124 Devore Rd in downtown Alpharetta.",
    eventSchedule: { ...jsonLd.eventSchedule, byDay: "https://schema.org/Saturday", startTime: "18:00", endTime: "21:00" },
  };

  return (
    <>
      <BreadcrumbSchema trail={[{ name: "Live Music Fridays", path: "/live-music-fridays" }]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([jsonLd, saturdayJsonLd]) }} />
      {children}
    </>
  );
}
