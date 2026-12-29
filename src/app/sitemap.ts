import type { MetadataRoute } from "next";
import { blogPosts } from "@/data/blogs";
import { faqUpdated } from "@/data/faqs";
import { hindiPath, PAGES, SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...Object.keys(PAGES), ...blogPosts.filter((p) => !p.draft).map((p) => `/blogs/${p.slug}`)].flatMap((path) => {
    const alternates = { languages: { en: `${SITE_URL}${path}`, hi: `${SITE_URL}${hindiPath(path)}` } };
    return [alternates.languages.en, alternates.languages.hi].map((url) => ({ url, alternates, lastModified: faqUpdated, priority: path === "/" ? 1 : 0.7 }));
  });
}
