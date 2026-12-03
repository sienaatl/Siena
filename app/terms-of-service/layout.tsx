import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Read the terms and conditions governing Siena Restaurant's website, reservations, event inquiries, email communications, and SMS messaging.",
  openGraph: {
    title: "Terms & Conditions | Siena Restaurant",
    description:
      "Read the terms and conditions governing Siena Restaurant's website, reservations, event inquiries, email communications, and SMS messaging.",
    url: "https://sienaatl.com/terms-of-service",
    images: [{ url: "/assets/Siena_20.03.26-A-02.webp", width: 1200, height: 630, alt: "Siena Restaurant & Bar in Alpharetta" }],
  },
  alternates: { canonical: "https://sienaatl.com/terms-of-service" },
};

export default function TermsOfServiceLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
