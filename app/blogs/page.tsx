import type { Metadata } from "next";
import BlogIndexClient from "@/components/BlogIndexClient";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import { blogs } from "@/lib/blog-data";

export const metadata: Metadata = {
  title: { absolute: "Siena Restaurant News | Alpharetta Dining Blog" },
  description: "Read Siena Restaurant news from Alpharetta: Mediterranean and Italian dining, dinner ideas, Friday live music and tips for planning your visit.",
  alternates: { canonical: "https://sienaatl.com/blogs" },
  openGraph: {
    title: "Siena Restaurant News | Alpharetta Dining Blog",
    description: "Read Siena Restaurant news from Alpharetta: Mediterranean and Italian dining, dinner ideas, Friday live music and tips for planning your visit.",
    url: "https://sienaatl.com/blogs",
    type: "website",
    images: [{ url: "/assets/Siena_20.03.26-A-02.webp", width: 1200, height: 630, alt: "Siena Restaurant & Bar in Alpharetta" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Siena Restaurant News | Alpharetta Dining Blog",
    description: "Read Siena Restaurant news from Alpharetta: Mediterranean and Italian dining, dinner ideas, Friday live music and tips for planning your visit.",
    images: ["/assets/Siena_20.03.26-A-02.webp"],
  },
};

export default function BlogPage() {
  // Send only card fields across the client boundary, not full article bodies.
  const summaries = blogs
    .filter((blog) => blog.live !== false)
    .map(({ slug, title, description, image }) => ({ slug, title, description, image }));
  return (
    <>
      <BreadcrumbSchema trail={[{ name: "Blog", path: "/blogs" }]} />
      <BlogIndexClient blogs={summaries} />
    </>
  );
}
