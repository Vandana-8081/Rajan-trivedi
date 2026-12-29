import type { MetadataRoute } from "next";

// Lets the website be installed on a phone or computer like an app
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Rajan Trivedi",
    short_name: "Rajan Trivedi",
    description: "Rajan Trivedi, Samajwadi Party, 166 Bhagwant Nagar, Unnao",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#f5f3ee",
    theme_color: "#e0262f",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
