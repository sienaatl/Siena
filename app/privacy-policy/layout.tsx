import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description:
    "Learn how Siena Restaurant collects, uses, and protects personal information across reservations, events, guest messages, SMS, and newsletter sign-ups.",
  openGraph: {
    title: "Privacy Notice | Siena Restaurant",
    description:
      "Learn how Siena Restaurant collects, uses, and protects personal information across reservations, events, guest messages, SMS, and newsletter sign-ups.",
    url: "https://sienaatl.com/privacy-policy",
    images: [{ url: "/assets/Siena_20.03.26-A-02.webp", width: 1200, height: 630, alt: "Siena Restaurant & Bar in Alpharetta" }],
  },
  alternates: { canonical: "https://sienaatl.com/privacy-policy" },
};

export default function PrivacyPolicyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
