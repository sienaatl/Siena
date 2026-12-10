import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // blog.sienaatl.com was the GrandRanker blog (cancelled Dec 2026). The subdomain
      // now points at this project, so send its old posts to the matching landing
      // page on sienaatl.com. These must stay first: rules below have no host check.
      // Post list taken from Search Console (all blog.sienaatl.com pages, 16 months).
      { source: "/7-sophisticated-happy-hour-spots-in-downtown-alpharetta", has: [{ type: "host" as const, value: "blog.sienaatl.com" }], destination: "https://sienaatl.com/happy-hour-alpharetta", permanent: true },
      { source: "/best-mediterranean-food-in-alpharetta", has: [{ type: "host" as const, value: "blog.sienaatl.com" }], destination: "https://sienaatl.com/mediterranean-restaurant-alpharetta", permanent: true },
      { source: "/pairing-artisanal-cocktails-with-italian-food", has: [{ type: "host" as const, value: "blog.sienaatl.com" }], destination: "https://sienaatl.com/cocktail-bar-alpharetta", permanent: true },
      { source: "/best-italian-restaurants-near-ameris-bank-amphitheatre", has: [{ type: "host" as const, value: "blog.sienaatl.com" }], destination: "https://sienaatl.com/restaurants-near-ameris-bank-amphitheatre", permanent: true },
      { source: "/private-dining-rooms-alpharetta", has: [{ type: "host" as const, value: "blog.sienaatl.com" }], destination: "https://sienaatl.com/private-dining-alpharetta", permanent: true },
      { source: "/best-places-for-client-dinners-in-alpharetta", has: [{ type: "host" as const, value: "blog.sienaatl.com" }], destination: "https://sienaatl.com/private-dining-alpharetta", permanent: true },
      { source: "/italian-restaurant-wine-pairing-guide-2026", has: [{ type: "host" as const, value: "blog.sienaatl.com" }], destination: "https://sienaatl.com/wine-bar-alpharetta", permanent: true },
      { source: "/what-makes-chef-driven-restaurants-different", has: [{ type: "host" as const, value: "blog.sienaatl.com" }], destination: "https://sienaatl.com/fine-dining-restaurant-alpharetta", permanent: true },
      { source: "/best-romantic-date-night-restaurants-alpharetta", has: [{ type: "host" as const, value: "blog.sienaatl.com" }], destination: "https://sienaatl.com/date-night-alpharetta", permanent: true },
      { source: "/farm-to-table-restaurant-dining-benefits", has: [{ type: "host" as const, value: "blog.sienaatl.com" }], destination: "https://sienaatl.com/fine-dining-restaurant-alpharetta", permanent: true },
      { source: "/why-seasonal-menus-matter-fine-dining", has: [{ type: "host" as const, value: "blog.sienaatl.com" }], destination: "https://sienaatl.com/fine-dining-restaurant-alpharetta", permanent: true },
      { source: "/is-fine-dining-worth-the-price-increase", has: [{ type: "host" as const, value: "blog.sienaatl.com" }], destination: "https://sienaatl.com/fine-dining-restaurant-alpharetta", permanent: true },
      { source: "/where-to-find-fresh-pasta-in-alpharetta", has: [{ type: "host" as const, value: "blog.sienaatl.com" }], destination: "https://sienaatl.com/italian-restaurant-alpharetta", permanent: true },
      { source: "/quiet-restaurants-how-do-you-find-a-quiet-restaurant-for-conversation", has: [{ type: "host" as const, value: "blog.sienaatl.com" }], destination: "https://sienaatl.com/date-night-alpharetta", permanent: true },
      { source: "/new-restaurants-alpharetta", has: [{ type: "host" as const, value: "blog.sienaatl.com" }], destination: "https://sienaatl.com/new-restaurants-alpharetta", permanent: true },
      { source: "/modern-mediterranean-cuisine-trends-2026", has: [{ type: "host" as const, value: "blog.sienaatl.com" }], destination: "https://sienaatl.com/mediterranean-restaurant-alpharetta", permanent: true },
      { source: "/alternatives-to-chain-restaurants-in-alpharetta", has: [{ type: "host" as const, value: "blog.sienaatl.com" }], destination: "https://sienaatl.com/best-restaurants-alpharetta", permanent: true },
      { source: "/best-mediterranean-fusion-food-north-atlanta", has: [{ type: "host" as const, value: "blog.sienaatl.com" }], destination: "https://sienaatl.com/mediterranean-restaurant-alpharetta", permanent: true },
      { source: "/private-event-venues-60-guests-alpharetta", has: [{ type: "host" as const, value: "blog.sienaatl.com" }], destination: "https://sienaatl.com/private-dining-alpharetta", permanent: true },
      { source: "/7-signs-authentic-mediterranean-dining-experience", has: [{ type: "host" as const, value: "blog.sienaatl.com" }], destination: "https://sienaatl.com/mediterranean-restaurant-alpharetta", permanent: true },
      { source: "/7-signs-fine-dining-restaurant-alpharetta", has: [{ type: "host" as const, value: "blog.sienaatl.com" }], destination: "https://sienaatl.com/fine-dining-restaurant-alpharetta", permanent: true },
      { source: "/how-to-choose-a-venue-for-corporate-dinners", has: [{ type: "host" as const, value: "blog.sienaatl.com" }], destination: "https://sienaatl.com/private-dining-alpharetta", permanent: true },
      { source: "/what-defines-high-quality-restaurant-service", has: [{ type: "host" as const, value: "blog.sienaatl.com" }], destination: "https://sienaatl.com/fine-dining-restaurant-alpharetta", permanent: true },
      { source: "/best-weekend-brunch-spots-north-atlanta", has: [{ type: "host" as const, value: "blog.sienaatl.com" }], destination: "https://sienaatl.com/dinner-alpharetta", permanent: true },
      { source: "/mozaika-alternative-for-group-dining", has: [{ type: "host" as const, value: "blog.sienaatl.com" }], destination: "https://sienaatl.com/best-restaurants-alpharetta", permanent: true },
      { source: "/del-bar-alternative-for-mediterranean-food", has: [{ type: "host" as const, value: "blog.sienaatl.com" }], destination: "https://sienaatl.com/mediterranean-restaurant-alpharetta", permanent: true },
      { source: "/how-to-choose-colletta-vs-delbar-alpharetta", has: [{ type: "host" as const, value: "blog.sienaatl.com" }], destination: "https://sienaatl.com/best-restaurants-alpharetta", permanent: true },
      { source: "/colletta-vs-hart-alpharetta", has: [{ type: "host" as const, value: "blog.sienaatl.com" }], destination: "https://sienaatl.com/best-restaurants-alpharetta", permanent: true },
      { source: "/", has: [{ type: "host" as const, value: "blog.sienaatl.com" }], destination: "https://sienaatl.com/", permanent: true },
      { source: "/:path*", has: [{ type: "host" as const, value: "blog.sienaatl.com" }], destination: "https://sienaatl.com/blogs", permanent: true },

      {
        source: "/kitchen-menu",
        destination: "/kitchen-menu/index.html",
        permanent: false,
      },
      {
        source: "/order-online",
        destination: "https://order.toasttab.com/online/sienaatl",
        permanent: true,
      },
      {
        source: "/about",
        destination: "/about-us",
        permanent: true,
      },
      {
        source: "/contact",
        destination: "/contact-us",
        permanent: true,
      },
      {
        source: "/menu",
        destination: "/menus",
        permanent: true,
      },
      {
        source: "/menus/:path+",
        destination: "/menus",
        permanent: true,
      },
      {
        source: "/dishes/:path*",
        destination: "/menus",
        permanent: true,
      },
      {
        source: "/news/:path*",
        destination: "/blogs",
        permanent: true,
      },

      // Blog posts pointed at the landing page that covers the same search.
      //
      // Checked against Search Console, last 3 months to 27 Aug 2026: these nine
      // posts returned 0 clicks between them. Only hidden-gems-among-alpharetta
      // earns anything (10 clicks), so it stays, and so does the fine dining post
      // because no landing page competes with it.
      //
      // Redirecting rather than deleting means whatever authority they hold moves
      // to the page that can actually take a booking. best-italian-restaurants
      // is the valuable one: it sits at position 4 with 682 impressions and no
      // clicks, so the ranking transfers to a page worth clicking.
      {
        source: "/blogs/italian-restaurant-alpharetta",
        destination: "/italian-restaurant-alpharetta",
        permanent: true,
      },
      {
        source: "/blogs/best-italian-restaurants-in-alpharetta",
        destination: "/italian-restaurant-alpharetta",
        permanent: true,
      },
      {
        source: "/blogs/best-restaurants-alpharetta-ga-locals",
        destination: "/best-restaurants-alpharetta",
        permanent: true,
      },
      {
        source: "/blogs/mediterranean-cuisine-in-alpharetta",
        destination: "/mediterranean-restaurant-alpharetta",
        permanent: true,
      },
      {
        source: "/blogs/mediterranean-italian-restaurant",
        destination: "/mediterranean-restaurant-alpharetta",
        permanent: true,
      },
      {
        source: "/blogs/healthy-and-flavorful-mediterranean",
        destination: "/mediterranean-restaurant-alpharetta",
        permanent: true,
      },
      {
        source: "/blogs/rise-of-mediterranean-italian-restaurants",
        destination: "/mediterranean-restaurant-alpharetta",
        permanent: true,
      },
      {
        source: "/blogs/from-business-dinners-to-date-nights",
        destination: "/date-night-alpharetta",
        permanent: true,
      },
      {
        source: "/blogs/from-pasta-to-seafood",
        destination: "/menus",
        permanent: true,
      },

      // Added when the fine dining landing page was built. This post was kept in the
      // first round because no page competed with it; now one does.
      {
        source: "/blogs/fine-dining-restaurant-alpharetta",
        destination: "/fine-dining-restaurant-alpharetta",
        permanent: true,
      },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    deviceSizes: [390, 640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
    // 65 is used on the homepage grid thumbnails (decorative, cropped —
    // imperceptible below full quality); 75 stays the default elsewhere.
    qualities: [65, 75],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'; upgrade-insecure-requests" },
        ],
      },
      {
        source: "/assets/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/fonts/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        // Cache blog images only. Article HTML must retain Next.js page caching
        // so content corrections can refresh instead of being held for a year.
        // These public filenames are reusable, so clients must eventually revalidate.
        source: "/blogs/:image([^/]+\\.(?:avif|webp|png|jpe?g|gif|svg))",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, must-revalidate",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
