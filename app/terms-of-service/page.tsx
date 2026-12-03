"use client";

import Link from "next/link";
import { RESTAURANT_FALLBACK as info } from "@/lib/restaurant";

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h2
      className="text-[#e0b265] text-[24px] md:text-[28px] leading-tight mt-10 mb-3 first:mt-0"
      style={{ fontFamily: "'Palmore-Light', serif" }}
    >
      {children}
    </h2>
  );
}

function Paragraph({ children }: { children: React.ReactNode }) {
  return <p className="text-white/80 text-[15px] md:text-[16px] leading-[1.8] mb-4">{children}</p>;
}

function List({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="list-disc pl-6 space-y-2 text-white/80 text-[15px] md:text-[16px] leading-[1.8] mb-4">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

export default function TermsOfService() {
  return (
    <main>
      {/* HEADER */}
      <section className="w-full pt-[140px] pb-[60px] px-4" style={{ backgroundColor: "#1b312e" }}>
        <div className="w-full max-w-[820px] mx-auto text-center">
          <h1
            className="text-[#e0b265] text-[44px] md:text-[64px] leading-none tracking-[0.04em] uppercase"
            style={{ fontFamily: "'Palmore-Light', serif" }}
          >
            Terms &amp; Conditions
          </h1>
          <div className="w-10 h-[2px] bg-[#e0b265] mx-auto mt-5" />
          <p className="text-white/60 text-[14px] mt-5">Updated: December 2026</p>
        </div>
      </section>

      {/* CONTENT */}
      <section className="w-full px-4 pb-[100px]" style={{ backgroundColor: "#1b312e" }}>
        <div className="w-full max-w-[820px] mx-auto">
          <Heading>1. General Terms</Heading>
          <Paragraph>
            These Terms &amp; Conditions govern your access to and use of Siena Restaurant &amp; Bar&apos;s website at
            sienaatl.com and related guest services, including table reservations, online takeout ordering, private
            dining and catering inquiries, digital gift card purchases, email communications, and optional SMS
            messaging. By using this website or submitting an inquiry, you agree to these terms.
          </Paragraph>

          <Heading>2. Reservations &amp; Dining Policies</Heading>
          <Paragraph>
            Reservation availability is not guaranteed until confirmed through our booking system or directly by our
            hospitality team. Siena may contact you regarding your reservation, arrival timing, or seating preferences
            using the phone number or email address you provide. If your party size changes or you need to cancel, we
            kindly ask that you update your booking as early as possible so we can accommodate other guests.
          </Paragraph>
          <Paragraph>
            Walk-in guests are always welcome at our Alpharetta dining room and cocktail bar subject to seating
            availability. For parties of eight or more, please submit a request through our{" "}
            <Link href="/event-inquiry" className="text-[#e0b265] underline underline-offset-2 hover:text-white">
              event inquiry form
            </Link>{" "}
            or call us directly so our team can coordinate seating and menu options.
          </Paragraph>

          <Heading>3. SMS Messaging Terms</Heading>
          <Paragraph>
            Siena Restaurant &amp; Bar offers optional SMS messaging for reservation-related and promotional
            communications.
          </Paragraph>
          <List
            items={[
              "Reservation messages: confirmations, modifications, cancellations, reminders, waitlist updates, and table-ready notices.",
              "Promotional messages: event announcements, offers, specials, and restaurant updates when you expressly opt in.",
              "Message frequency varies.",
              "Message and data rates may apply.",
              "Reply STOP at any time to opt out.",
              "Reply HELP for assistance.",
              "Consent is not a condition of purchase.",
            ]}
          />
          <Paragraph>
            SMS consent is collected through an affirmative, unchecked opt-in checkbox on Siena&apos;s website.
            Selecting a checkbox is optional and separate from submitting a reservation or inquiry.
          </Paragraph>
          <Paragraph>
            Mobile phone numbers, SMS opt-in information, and SMS consent are not sold, rented, or shared with third
            parties or affiliates for their marketing or promotional purposes.
          </Paragraph>

          <Heading>4. Opt-Out</Heading>
          <Paragraph>
            You may stop SMS messages at any time by replying STOP. After opting out, you may receive a final
            confirmation message. You may reply HELP for assistance or contact our team directly by phone or email.
          </Paragraph>

          <Heading>5. Menus, Pricing &amp; Online Ordering</Heading>
          <Paragraph>
            Menu items, seasonal ingredients, cocktail selections, and prices listed on sienaatl.com are subject to
            change without prior notice based on seasonal availability and kitchen updates. While we gladly accommodate
            vegetarian, vegan, and gluten-free preferences whenever possible, all dishes are prepared in a shared
            kitchen that handles wheat, dairy, nuts, shellfish, and other common allergens. Please inform your server
            or include allergy notes on any online takeout order.
          </Paragraph>
          <Paragraph>
            Online pickup orders and digital gift cards are processed through our authorized hospitality partners
            (including Toast and OpenTable) and are subject to the applicable checkout and payment terms presented at
            the time of purchase.
          </Paragraph>

          <Heading>6. Private Dining, Events &amp; Catering</Heading>
          <Paragraph>
            Submitting an event or catering inquiry does not automatically reserve a date, dining space, or delivery
            window. Private dining bookings, group menus, and off-site catering orders across Alpharetta and North
            Fulton are confirmed in writing by our hospitality team once headcount, menu selections, timing, and any
            applicable deposit or minimum spend terms are finalized.
          </Paragraph>

          <Heading>7. Gift Cards</Heading>
          <Paragraph>
            Siena Restaurant &amp; Bar digital and physical gift cards may be redeemed toward food and beverages at our
            Alpharetta restaurant. Gift cards are non-refundable and cannot be redeemed for cash except where required
            by applicable Georgia law. Please protect your gift card code as you would cash.
          </Paragraph>

          <Heading>8. Website Content &amp; Accessibility</Heading>
          <Paragraph>
            All photography, branding, menu descriptions, and editorial content published on sienaatl.com are owned by
            or licensed to Siena Restaurant &amp; Bar and may not be reproduced for commercial use without prior
            written permission. We are committed to providing an accessible dining and digital experience; if you need
            assistance with our website or menus, please call us and our staff will be happy to help.
          </Paragraph>

          <Heading>9. Privacy</Heading>
          <Paragraph>
            Your use of Siena&apos;s website and messaging services is also subject to our{" "}
            <Link href="/privacy-policy" className="text-[#e0b265] underline underline-offset-2 hover:text-white">
              Privacy Notice
            </Link>
            .
          </Paragraph>

          <Heading>10. Contact</Heading>
          <div className="text-white/80 text-[15px] md:text-[16px] leading-[1.8] mb-4">
            <p>Siena Restaurant &amp; Bar</p>
            <p>{info.address}</p>
            <p>
              Phone:{" "}
              <a href={`tel:${info.phone.replace(/\D/g, "")}`} className="text-[#e0b265] underline underline-offset-2 hover:text-white">
                {info.phone}
              </a>
            </p>
            <p>Email: info@sienaatl.com</p>
          </div>
        </div>
      </section>
    </main>
  );
}
