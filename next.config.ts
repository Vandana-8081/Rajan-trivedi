import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.resolve(__dirname),
  // Old Hindi URLs that may already be shared or indexed
  async redirects() {
    return [
      { source: "/parichay", destination: "/about", permanent: true },
      { source: "/abhiyan", destination: "/public-life", permanent: true },
    ];
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
