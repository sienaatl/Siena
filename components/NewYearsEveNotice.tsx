"use client";
import Link from "next/link";
import { useSyncExternalStore } from "react";

// The event ends at 1 AM on January 1, so the notice stops showing by itself then.
const ENDS_AT = Date.parse("2027-01-01T01:00:00-05:00");
const subscribe = () => () => {};
const isUpcoming = () => Date.now() < ENDS_AT;
const onServer = () => true; // Keeps the link in the server HTML for crawlers.

export default function NewYearsEveNotice() {
  const show = useSyncExternalStore(subscribe, isUpcoming, onServer);
  if (!show) return null;
  return (
    <aside aria-label="New Year's Eve at Siena" className="w-full bg-[#e0b265] px-4 py-4 text-center text-[15px] leading-6 text-[#1b312e] md:text-[17px]">
      Thursday, December 31, 4 PM–1 AM: live entertainment and a champagne toast at midnight.{" "}
      <Link href="/new-years-eve-alpharetta" className="font-semibold underline underline-offset-4">
        New Year&apos;s Eve dinner in Alpharetta
      </Link>
    </aside>
  );
}
