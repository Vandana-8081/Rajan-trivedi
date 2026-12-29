"use client";

import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { hindiPath, PAGES, PagePath, SITE_URL } from "@/lib/seo-urls";

// Breadcrumb data for search engines; nothing is shown on the page
export default function PageSchema() {
  const path = usePathname() as PagePath;
  const { lang } = useLanguage();
  if (!PAGES[path]) return null;

  const isEn = lang === "en";
  const url = `${SITE_URL}${isEn ? path : hindiPath(path)}`;
  const name = PAGES[path][lang].title;
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: isEn ? "Home" : "होम", item: `${SITE_URL}${isEn ? "/" : hindiPath("/")}` },
      ...(path === "/" ? [] : [{ "@type": "ListItem", position: 2, name, item: url }]),
    ],
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />;
}
