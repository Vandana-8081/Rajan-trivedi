import type { Metadata } from "next";
import { headers } from "next/headers";
import { hindiPath, OG_IMAGE, PAGES, PagePath, SITE_NAME } from "./seo-urls";

export * from "./seo-urls";

/** middleware.ts हर request पर x-lang header लगाता है */
export async function getRequestLang(): Promise<"en" | "hi"> {
  return (await headers()).get("x-lang") === "hi" ? "hi" : "en";
}

export async function pageMetadata(path: PagePath): Promise<Metadata> {
  const lang = await getRequestLang();
  const { title, description } = PAGES[path][lang];
  const url = lang === "hi" ? hindiPath(path) : path;

  return {
    title: { absolute: title },
    description,
    // Next.js home के ?lang=hi को हटा देता है, इसलिए "/" के link tags page.tsx में लिखे हैं
    ...(path !== "/" && { alternates: { canonical: url, languages: { en: path, hi: hindiPath(path), "x-default": path } } }),
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: lang === "hi" ? "hi_IN" : "en_IN",
      alternateLocale: lang === "hi" ? "en_IN" : "hi_IN",
      type: "website",
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
  };
}
