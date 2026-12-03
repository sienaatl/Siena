"use client";

import Image from "next/image";
import Link from "next/link";
import { blogs } from "@/lib/blog-data";

export default function BlogDetailClient({ slug }: { slug: string }) {
  const blog = blogs.find((item) => item.slug === slug);
  if (!blog) return null;

  return (
    <section className="max-w-5xl mx-auto px-5 py-14">
      <h1 className="text-4xl md:text-4xl font-bold text-center leading-tight mt-15 text-[#e0b265]">
        {blog.title}
      </h1>

      <p className="text-center text-white/50 mt-4">
        Published on {blog.publishedAt}
      </p>

      <div className="mt-10">
        <Image
          src={blog.image}
          alt={blog.title}
          width={1200}
          height={700}
          preload
          className="rounded-xl w-full object-cover"
        />
      </div>

      <p className="text-lg mt-10 text-white/70">
        {blog.description}
      </p>

      <article
        className="prose prose-lg max-w-none mt-12 text-white/70"
        dangerouslySetInnerHTML={{ __html: blog.content }}
      />

      <div className="mt-12 border-t border-white/15 pt-8 text-white/75 leading-7">
        <h2 className="text-2xl text-[#e0b265] mb-3">Visit Siena Restaurant &amp; Bar in Alpharetta</h2>
        <p>
          Siena Restaurant &amp; Bar is located at 124 Devore Rd, Alpharetta, GA 30009, minutes from Downtown Alpharetta and Avalon with complimentary on-site parking. Dinner service runs Tuesday through Thursday and Sunday from 4:00 PM to 10:00 PM, and Friday and Saturday from 4:00 PM to 12:00 AM, with Tuesday–Thursday Happy Hour from 4:00 PM to 6:00 PM and Friday live music from 7:00 PM to 10:00 PM.
        </p>
        <p className="mt-3">
          Executive Chef Baba Estavillo&apos;s scratch kitchen blends Mediterranean brightness with handmade Italian classics—featuring shareable spreads like Lavender Whipped Feta, Hummus della Casa, and Baba Ghanoush, crispy Cavolfiore Croccante and Calamari Fritti Siena, handmade Rigatoni alla Vodka and Bucatini al Pepe Nero, and grilled favorites including Chicken Tawook, Salmon Limone, Mediterranean Branzino, Braised Lamb Shank, and Lamb Chops. Our cocktail bar pours twelve signature house cocktails alongside a thirty-bottle wine list and zero-proof selections, with Pistachio Baklava Cheesecake and Tiramisu della Casa for dessert.
        </p>
        <p className="mt-3">
          Whether you are visiting from Downtown Alpharetta, Avalon, Roswell, Johns Creek, Milton, or Cumming, walk-ins are welcome whenever seating allows, and our team also hosts private dining and off-site{" "}
          <Link href="/catering-alpharetta" className="text-[#e0b265] underline">Mediterranean &amp; Italian catering</Link>. Ready to join us?{" "}
          <Link href="/reservations" className="text-[#e0b265] underline">Reserve a table online</Link>, browse our{" "}
          <Link href="/menus" className="text-[#e0b265] underline">Mediterranean and Italian dinner menu</Link>, or call (404) 999-0373.
        </p>
      </div>
    </section>
  );
}
