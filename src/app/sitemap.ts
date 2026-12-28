import type { MetadataRoute } from "next";
import { hindiPath, PAGES, SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.keys(PAGES).flatMap((path) => {
    const alternates = { languages: { en: `${SITE_URL}${path}`, hi: `${SITE_URL}${hindiPath(path)}` } };
    return [alternates.languages.en, alternates.languages.hi].map((url) => ({ url, alternates, priority: path === "/" ? 1 : 0.7 }));
  });
}
