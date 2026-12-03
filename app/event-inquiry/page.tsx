"use client";
import Image from "next/image";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "motion/react";
import Link from "next/link";
import { getRestaurantInfo, RESTAURANT_FALLBACK, type RestaurantInfo } from "@/lib/restaurant";
import { trackEventEnquiry } from "@/lib/reservation-analytics";

declare global {
  interface Window {
    grecaptcha: {
      ready: (cb: () => void) => void;
      execute: (siteKey: string, opts: { action: string }) => Promise<string>;
    };
  }
}

// Events are handled on a separate line from the main restaurant number in site-data.json.
const EVENTS_PHONE = "+1 (404) 999-0373";

const phoneRegex = /^\+?[\d\s\-(). ]{7,20}$/;

const schema = z
  .object({
    firstName: z
      .string()
      .min(2, "First name must be at least 2 characters")
      .max(50, "First name is too long")
      .refine((v) => /^[A-Za-zÀ-ÿ\s'-]+$/.test(v), "First name contains invalid characters"),
    lastName: z
      .string()
      .min(2, "Last name must be at least 2 characters")
      .max(50, "Last name is too long")
      .refine((v) => /^[A-Za-zÀ-ÿ\s'-]+$/.test(v), "Last name contains invalid characters"),
    phone: z.string().refine((v) => phoneRegex.test(v), "Please enter a valid phone number"),
    email: z.string().email("Please enter a valid email address").max(100, "Email is too long"),
    date: z.string().optional().or(z.literal("")),
    endDate: z.string().optional().or(z.literal("")),
    startTime: z.string().optional().or(z.literal("")),
    endTime: z.string().optional().or(z.literal("")),
    dateFlexible: z.boolean().optional(),
    eventSpace: z.string().max(100, "Event space is too long").optional().or(z.literal("")),
    guestCount: z
      .string()
      .refine((v) => !v || (/^\d+$/.test(v) && +v > 0 && +v <= 1000), "Enter a number between 1 and 1000")
      .optional()
      .or(z.literal("")),
    occasion: z.string().max(100, "Occasion is too long").optional().or(z.literal("")),
    notes: z.string().max(1000, "Notes cannot exceed 1000 characters").optional().or(z.literal("")),
    howHeard: z.string().max(60, "Please pick one of the options").optional().or(z.literal("")),
    howHeardOther: z.string().max(100, "Please keep this under 100 characters").optional().or(z.literal("")),
    serviceSmsConsent: z.boolean().optional(),
    marketingOptIn: z.boolean().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.endDate && data.date && data.endDate < data.date) {
      ctx.addIssue({ code: "custom", message: "End date cannot be before the start date", path: ["endDate"] });
    }
    if (!data.date && !data.dateFlexible) {
      ctx.addIssue({
        code: "custom",
        message: "Pick a date, or tick “My date is flexible”",
        path: ["date"],
      });
    }
    if (data.howHeard === HOW_HEARD_OTHER && !data.howHeardOther?.trim()) {
      ctx.addIssue({
        code: "custom",
        message: "Please tell us where you heard about us",
        path: ["howHeardOther"],
      });
    }
  });

type FormData = z.infer<typeof schema>;

const inputClass =
  "w-full border border-white/15 px-4 py-[11px] text-[14px] text-white placeholder-white/40 focus:outline-none focus:border-[#e0b265] focus:ring-1 focus:ring-[#e0b265]/30 bg-white/5 transition [color-scheme:dark]";

const HOW_HEARD_OTHER = "Other (Please specify)";

const HOW_HEARD_OPTIONS = [
  "Instagram",
  "Facebook",
  "TikTok",
  "Google Search",
  "Google Maps",
  "Yelp",
  "OpenTable",
  "Friend or Family",
  "Word of Mouth",
  "Walked By / Saw the Restaurant",
  "Hotel Concierge",
  "Local Event",
  "Community Group",
  "Influencer / Content Creator",
  "Online Advertisement",
  "Email Newsletter",
  "Repeat Guest",
  "Corporate Event / Private Event",
  HOW_HEARD_OTHER,
];

// 10:00 AM through 11:30 PM in half hours.
const TIME_OPTIONS = Array.from({ length: 28 }, (_, i) => {
  const mins = 10 * 60 + i * 30;
  const h24 = Math.floor(mins / 60);
  const m = mins % 60;
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${h24 < 12 ? "AM" : "PM"}`;
});

function Field({
  label,
  required,
  error,
  hint,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-[12px] font-semibold text-white/80 tracking-wider uppercase">
        {label} {required && <span className="text-[#e0b265]">*</span>}
      </label>
      {children}
      {hint && !error && <p className="text-[11px] text-white/50 mt-0.5">{hint}</p>}
      {error && (
        <motion.p
          className="text-[12px] text-[#e0b265] mt-0.5 flex items-center gap-1"
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          <span className="w-3 h-3 flex items-center justify-center border border-[#e0b265] text-[9px] flex-shrink-0">!</span>
          {error}
        </motion.p>
      )}
    </div>
  );
}

export default function EventInquiry() {
  const router = useRouter();
  const [info, setInfo] = useState<RestaurantInfo>(RESTAURANT_FALLBACK);
  const [sendError, setSendError] = useState<string | null>(null);

  useEffect(() => {
    getRestaurantInfo().then(setInfo);
  }, []);

  useEffect(() => {
    const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
    if (!siteKey) return;
    const id = "recaptcha-script";
    if (document.getElementById(id)) return;
    const s = document.createElement("script");
    s.id = id;
    s.src = `https://www.google.com/recaptcha/api.js?render=${siteKey}`;
    document.head.appendChild(s);
  }, []);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      firstName: "",
      lastName: "",
      phone: "",
      email: "",
      date: "",
      endDate: "",
      startTime: "",
      endTime: "",
      dateFlexible: false,
      eventSpace: "",
      guestCount: "",
      occasion: "",
      notes: "",
      howHeard: "",
      howHeardOther: "",
      serviceSmsConsent: false,
      marketingOptIn: false,
    },
    mode: "onTouched",
  });

  const notesLength = watch("notes")?.length ?? 0;
  const howHeard = watch("howHeard");
  const today = new Date().toISOString().split("T")[0];

  const onSubmit = async (data: FormData) => {
    setSendError(null);

    const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
    let recaptchaToken = "";
    if (siteKey && typeof window !== "undefined" && window.grecaptcha) {
      recaptchaToken = await new Promise<string>((resolve) => {
        window.grecaptcha.ready(async () => {
          resolve(await window.grecaptcha.execute(siteKey, { action: "event_inquiry" }));
        });
      });
    }

    try {
      const res = await fetch("/api/event-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, recaptchaToken }),
      });
      if (!res.ok) throw new Error("Failed to send");
      trackEventEnquiry(data.guestCount, data.date);
      router.push("/event-inquiry/thank-you");
    } catch {
      setSendError("Something went wrong sending your inquiry. Please try again, or call us on " + EVENTS_PHONE + ".");
    }
  };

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
            src="/assets/Siena_20.03.26-A-01.webp"
            alt="Private events at Siena Restaurant & Bar in Alpharetta"
            fill
            className="object-cover object-center"
            preload
            sizes="100vw"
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
            className="text-[#e0b265] text-[32px] sm:text-[40px] md:text-[64px] lg:text-[80px] leading-none tracking-[0.06em] uppercase"
            style={{ fontFamily: "'Palmore-Light', serif" }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            Event Inquiry
          </motion.h1>
        </div>
      </section>

      {/* MARQUEE */}
      <section className="w-full bg-[#030302] py-5 overflow-hidden">
        <style>{`
          @keyframes mq-ei { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
          .mq-ei { display:flex; width:max-content; animation:mq-ei 22s linear infinite; }
        `}</style>
        <div className="mq-ei">
          {[0, 1, 2, 3].map((r) => (
            <div key={r} className="flex items-center">
              <span className="text-white text-[15px] font-semibold tracking-[0.2em] uppercase px-8 whitespace-nowrap">BIRTHDAYS &amp; ANNIVERSARIES</span>
              <img src="/assets/star.svg" alt="decorative star" className="w-5 h-5 flex-shrink-0" />
              <span className="text-white text-[15px] font-semibold tracking-[0.2em] uppercase px-8 whitespace-nowrap">CORPORATE DINNERS</span>
              <img src="/assets/star.svg" alt="decorative star" className="w-5 h-5 flex-shrink-0" />
              <span className="text-white text-[15px] font-semibold tracking-[0.2em] uppercase px-8 whitespace-nowrap">SHOWERS &amp; CELEBRATIONS</span>
              <img src="/assets/star.svg" alt="decorative star" className="w-5 h-5 flex-shrink-0" />
              <span className="text-white text-[15px] font-semibold tracking-[0.2em] uppercase px-8 whitespace-nowrap">124 DEVORE RD</span>
              <img src="/assets/star.svg" alt="decorative star" className="w-5 h-5 flex-shrink-0" />
            </div>
          ))}
        </div>
      </section>

      {/* FORM */}
      <section className="relative w-full py-[80px] md:py-[100px] overflow-hidden" style={{ backgroundColor: "#1b312e" }}>
        <div className="w-full max-w-[720px] mx-auto px-4 flex flex-col items-center text-center">
          <motion.img
            src="/assets/icono_123.svg"
            alt=""
            className="w-[58px] md:w-[70px] mb-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />

          <div className="relative inline-block mb-4">
            <motion.h2
              className="text-[#e0b265] text-[34px] sm:text-[46px] md:text-[78px] lg:text-[95px] leading-[0.9] tracking-[0.06em] uppercase"
              style={{ fontFamily: "'Palmore-Light', serif" }}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
            >
              Plan Your Event
            </motion.h2>
            <motion.span
              className="pointer-events-none absolute left-1/2 top-full -translate-x-1/2 -translate-y-[20%] md:-translate-y-[35%] text-[#e0b265] text-[22px] sm:text-[28px] md:text-[58px] lg:text-[82px] leading-none whitespace-nowrap"
              style={{
                fontFamily: "'AguafinaScript-Regular', cursive",
                textShadow: `2px 2px 0 #1b312e,-2px -2px 0 #1b312e,2px -2px 0 #1b312e,-2px 2px 0 #1b312e`,
              }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.35, ease: "easeOut" }}
            >
              let&apos;s celebrate
            </motion.span>
          </div>

          <motion.p
            className="text-white/70 text-[16px] md:text-[17px] leading-[1.75] max-w-[520px] mt-16 md:mt-20 mb-10"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
          >
            Tell us about your event and our team will be in touch to arrange the details.
            Prefer to talk it through? Call us on{" "}
            <a href={`tel:${EVENTS_PHONE.replace(/\D/g, "")}`} className="text-[#e0b265] underline underline-offset-4">
              {EVENTS_PHONE}
            </a>
            .
          </motion.p>

          <motion.div
            className="w-full"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          >
            <div
              className="shadow-2xl border border-[#e0b265]/50 px-6 md:px-10 py-10 text-left"
              data-bg="/assets/pattern-dark.png"
              style={{ backgroundColor: "#152C29", backgroundSize: "160px", backgroundRepeat: "repeat" }}
            >
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Field label="First Name" required error={errors.firstName?.message}>
                    <input {...register("firstName")} placeholder="First name" className={inputClass} />
                  </Field>
                  <Field label="Last Name" required error={errors.lastName?.message}>
                    <input {...register("lastName")} placeholder="Last name" className={inputClass} />
                  </Field>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Field label="Phone" required error={errors.phone?.message}>
                    <input {...register("phone")} type="tel" placeholder="(404) 555-0123" className={inputClass} />
                  </Field>
                  <Field label="Email" required error={errors.email?.message}>
                    <input {...register("email")} type="email" placeholder="example@mail.com" className={inputClass} />
                  </Field>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Field label="Date" error={errors.date?.message}>
                    <input {...register("date")} type="date" min={today} className={inputClass} />
                  </Field>
                  <Field label="End Date" hint="Only if your event runs over more than one day" error={errors.endDate?.message}>
                    <input {...register("endDate")} type="date" min={today} className={inputClass} />
                  </Field>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Field label="Start Time" error={errors.startTime?.message}>
                    <select {...register("startTime")} className={inputClass}>
                      <option value="" style={{ backgroundColor: "#152C29", color: "#fff" }}>Select one</option>
                      {TIME_OPTIONS.map((t) => (
                        <option key={t} value={t} style={{ backgroundColor: "#152C29", color: "#fff" }}>{t}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="End Time" error={errors.endTime?.message}>
                    <select {...register("endTime")} className={inputClass}>
                      <option value="" style={{ backgroundColor: "#152C29", color: "#fff" }}>Select one</option>
                      {TIME_OPTIONS.map((t) => (
                        <option key={t} value={t} style={{ backgroundColor: "#152C29", color: "#fff" }}>{t}</option>
                      ))}
                    </select>
                  </Field>
                </div>

                <label className="flex items-center gap-3 cursor-pointer select-none">
                  <input
                    {...register("dateFlexible")}
                    type="checkbox"
                    className="w-4 h-4 accent-[#e0b265] cursor-pointer"
                  />
                  <span className="text-[14px] text-white/70">My date is flexible</span>
                </label>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Field label="Guest Count" error={errors.guestCount?.message}>
                    <input {...register("guestCount")} inputMode="numeric" placeholder="e.g. 24" className={inputClass} />
                  </Field>
                  <Field label="Occasion" error={errors.occasion?.message}>
                    <input {...register("occasion")} placeholder="Birthday, anniversary, corporate dinner" className={inputClass} />
                  </Field>
                </div>

                <Field label="Event Space" hint="Leave blank if you'd like us to suggest one" error={errors.eventSpace?.message}>
                  <input {...register("eventSpace")} placeholder="Any preference?" className={inputClass} />
                </Field>

                <Field label="Notes" error={errors.notes?.message}>
                  <textarea
                    {...register("notes")}
                    rows={5}
                    placeholder="Anything else we should know?"
                    className={`${inputClass} resize-none`}
                  />
                  <p className="text-[11px] text-white/50 text-right">{notesLength}/1000</p>
                </Field>

                <Field label="How did you hear about us?" error={errors.howHeard?.message}>
                  <select {...register("howHeard")} className={inputClass}>
                    <option value="" style={{ backgroundColor: "#152C29", color: "#fff" }}>Select one</option>
                    {HOW_HEARD_OPTIONS.map((o) => (
                      <option key={o} value={o} style={{ backgroundColor: "#152C29", color: "#fff" }}>{o}</option>
                    ))}
                  </select>
                </Field>

                {howHeard === HOW_HEARD_OTHER && (
                  <Field label="Please specify" required error={errors.howHeardOther?.message}>
                    <input
                      {...register("howHeardOther")}
                      placeholder="Where did you hear about us?"
                      className={inputClass}
                    />
                  </Field>
                )}

                <div className="mt-1 border-t border-white/15 pt-5">
                  <h4 className="text-[#e0b265] text-[22px] md:text-[24px] leading-tight mb-5">
                    Event Inquiry Form Consent
                  </h4>
                  <div className="grid grid-cols-1 gap-5">
                    <label className="flex items-start gap-3 cursor-pointer select-none">
                      <input
                        {...register("serviceSmsConsent")}
                        type="checkbox"
                        className="w-4 h-4 mt-1 accent-[#e0b265] cursor-pointer flex-shrink-0"
                      />
                      <span className="text-[13px] text-white/70 leading-[1.65]">
                        <span className="block font-semibold text-white/85 mb-1">Service &amp; Customer Care SMS Consent</span>
                        I agree to receive SMS messages from Siena Restaurant related to my inquiry, reservation,
                        event or private dining request, customer service, and other service-related
                        communications. Message frequency varies. Message and data rates may apply. Reply STOP to
                        opt out or HELP for assistance. Consent is not a condition of purchase. See our{" "}
                        <Link href="/privacy-policy" className="text-[#e0b265] underline underline-offset-2 hover:text-white">
                          Privacy Notice
                        </Link>{" "}
                        and{" "}
                        <Link href="/terms-of-service" className="text-[#e0b265] underline underline-offset-2 hover:text-white">
                          Terms &amp; Conditions
                        </Link>
                        .
                      </span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer select-none">
                      <input
                        {...register("marketingOptIn")}
                        type="checkbox"
                        className="w-4 h-4 mt-1 accent-[#e0b265] cursor-pointer flex-shrink-0"
                      />
                      <span className="text-[13px] text-white/70 leading-[1.65]">
                        <span className="block font-semibold text-white/85 mb-1">Promotional SMS Consent — Optional</span>
                        I agree to receive recurring promotional SMS messages from Siena Restaurant about events,
                        offers, dining specials, promotions, happy hour, live entertainment, and restaurant
                        updates. Message frequency varies. Message and data rates may apply. Reply STOP to opt out
                        or HELP for assistance. Consent is not a condition of purchase. See our{" "}
                        <Link href="/privacy-policy" className="text-[#e0b265] underline underline-offset-2 hover:text-white">
                          Privacy Notice
                        </Link>{" "}
                        and{" "}
                        <Link href="/terms-of-service" className="text-[#e0b265] underline underline-offset-2 hover:text-white">
                          Terms &amp; Conditions
                        </Link>
                        .
                      </span>
                    </label>
                  </div>
                </div>

                {sendError && (
                  <p className="text-[13px] text-[#e0b265] border border-[#e0b265]/30 bg-[#e0b265]/10 px-4 py-3">
                    {sendError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-2 w-full bg-[#e0b265] text-[#1b312e] text-[13px] tracking-[0.25em] uppercase py-4 transition hover:bg-[#1b312e] hover:text-[#e0b265] disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Sending..." : "Submit Inquiry"}
                </button>

                <p className="text-[12px] text-white/50 text-center leading-relaxed">
                  We&apos;ll only use these details to reply about your event.
                </p>
              </form>
            </div>
          </motion.div>

          <p className="text-[14px] text-white/60 mt-10">
            {info.address}
          </p>

          <div className="mx-auto mt-14 max-w-4xl border-t border-white/15 pt-10 text-left text-white/80 leading-7 space-y-4">
            <h2 className="text-2xl text-[#e0b265]">How Private Dining &amp; Catering Inquiries Work at Siena</h2>
            <p>
              Once you submit your preferred date, estimated headcount, and occasion, co-owner Aida Lemma and our women-led hospitality team review availability and follow up directly with seating options, customized Mediterranean and Italian menu recommendations, and transparent pricing. Submitting this form does not lock in a deposit or confirm a booking until we review every detail together.
            </p>
            <p>
              We host both in-house group dinners at 124 Devore Rd in Alpharetta, GA 30009 (with complimentary on-site parking just minutes from Downtown Alpharetta and Avalon) and off-site{" "}
              <Link href="/catering-alpharetta" className="text-[#e0b265] underline">Mediterranean &amp; Italian catering</Link> across Alpharetta, Roswell, Johns Creek, Milton, and Cumming. Popular group menus pair shareable mezze—Lavender Whipped Feta, Hummus della Casa, Baba Ghanoush, Cavolfiore Croccante, and Calamari Fritti Siena—with handmade Rigatoni alla Vodka, Bucatini al Pepe Nero, Chicken Tawook, Salmon Limone, Mediterranean Branzino, Braised Lamb Shank, Lamb Chops, and house desserts like Pistachio Baklava Cheesecake and Tiramisu della Casa.
            </p>
            <p>
              Vegetarian, vegan, and gluten-free friendly guests are easy to accommodate across both in-house events and catering spreads, and our full bar offers signature cocktails, curated wines, and zero-proof pairings. Have a quick question before submitting? Call us at (404) 999-0373 or explore our{" "}
              <Link href="/private-dining-alpharetta" className="text-[#e0b265] underline">private dining page</Link>.
            </p>
            <h3 className="text-xl text-[#e0b265] pt-3">Event &amp; Catering Inquiry FAQs</h3>
            <p>
              <strong>How quickly will the Siena events team respond?</strong> Our hospitality team reviews every inquiry personally and typically replies within one business day with date availability, recommended seating layouts or catering formats, and menu pricing tailored to your guest count.
            </p>
            <p>
              <strong>What group sizes and occasions do you accommodate?</strong> We host intimate milestone dinners for 8 to 20 guests, larger corporate dinners, rehearsal dinners, bridal and baby showers, graduation celebrations, and seasonal holiday parties, as well as off-site catering spreads for offices and private homes across North Fulton.
            </p>
            <p>
              <strong>Can we customize the menu and bar package?</strong> Yes. Every group menu is built around Executive Chef Baba Estavillo&apos;s scratch Mediterranean and Italian dishes—choose from family-style sharing progressions, coursed dinners, or reception-style small plates, paired with consumption bar service, curated wines from our thirty-bottle list, or signature welcome cocktails.
            </p>
            <p>
              <strong>When should we submit an inquiry, and is parking included?</strong> We recommend inquiring 1 to 2 weeks ahead for standard dinners and 3 to 6 weeks ahead for Friday/Saturday evenings, spring showers, and holiday parties. Guests dining at 124 Devore Rd enjoy complimentary on-site parking right outside our front entrance.
            </p>
            <p>
              <strong>What details help us quote your event fastest?</strong> Including your target date (plus any backup date), preferred start time, estimated guest count, whether you want in-house private dining or off-site catering, and any vegetarian, vegan, or gluten-free notes lets our team send an accurate menu proposal and seating plan right away.
            </p>
            <p>
              <strong>Do you host weekday corporate lunches, client receptions, or Happy Hour mixers?</strong> Dinner service opens at 4:00 PM Tuesday through Sunday, making Tuesday–Thursday Happy Hour (4:00 PM–6:00 PM) and early evening seatings ideal for North Fulton client receptions, executive dinners, and team milestones—with off-site catering available for daytime office events by advance request.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
