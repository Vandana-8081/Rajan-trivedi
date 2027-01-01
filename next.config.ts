import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.resolve(__dirname),
  // Old Hindi URLs that may already be shared or indexed
  async redirects() {
    return [
      { source: "/parichay", destination: "/about", permanent: true },
      { source: "/abhiyan", destination: "/public-life", permanent: true },
      { source: "/vision-2027", destination: "/about", permanent: true },
      // युवा गौरव सम्मान अब ई-कार्ड पेज का एक टैब है
      { source: "/baiswara-gaurav-samman", destination: "/e-card?tab=samman", permanent: true },
      { source: "/en/baiswara-gaurav-samman", destination: "/e-card?tab=samman&lang=en", permanent: true },
      { source: "/hi/baiswara-gaurav-samman", destination: "/e-card?tab=samman&lang=hi", permanent: true },
    ];
  },
  async headers() {
    return [
      // Pages are served from Vercel's CDN for 5 minutes, then refreshed in the background
      {
        source: "/((?!api|_next|.*\\..*).*)",
        headers: [{ key: "Vercel-CDN-Cache-Control", value: "max-age=300, stale-while-revalidate=86400" }],
      },
      {
        source: "/(images|icons)/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
    ];
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
