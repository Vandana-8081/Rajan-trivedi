"use client";

import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { faqs, faqUpdated } from "@/data/faqs";
import { hindiPath, PAGES, PagePath, SITE_URL } from "@/lib/seo-urls";

export default function PageFaq() {
  const path = usePathname() as PagePath;
  const { lang } = useLanguage();
  const list = faqs[path];
  if (!list) return null;

  const isEn = lang === "en";
  const url = `${SITE_URL}${isEn ? path : hindiPath(path)}`;
  const name = PAGES[path][lang].title;
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      url,
      name,
      inLanguage: lang,
      dateModified: faqUpdated,
      about: { "@id": `${SITE_URL}/#person` },
      mainEntity: list.map((item) => ({ "@type": "Question", name: item[lang][0], acceptedAnswer: { "@type": "Answer", text: item[lang][1] } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: isEn ? "Home" : "होम", item: `${SITE_URL}${isEn ? "/" : hindiPath("/")}` },
        ...(path === "/" ? [] : [{ "@type": "ListItem", position: 2, name, item: url }]),
      ],
    },
  ];

  return (
    <section className="surface-ivory border-t border-line py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-left font-serif text-2xl sm:text-3xl text-ink">{isEn ? "Frequently asked questions" : "अक्सर पूछे जाने वाले सवाल"}</h2>
        <div className="mt-5 divide-y divide-line border-y border-line">
          {list.map((item) => (
            <details key={item.en[0]} className="group py-4">
              <summary className="cursor-pointer text-left">
                <h3 className="inline text-base font-semibold text-ink group-open:text-sp-red">{item[lang][0]}</h3>
              </summary>
              <p className="mt-2 !text-left text-sm leading-7 text-ink-soft">{item[lang][1]}</p>
            </details>
          ))}
        </div>
        <p className="mt-3 !text-left text-xs text-muted">
          {isEn ? "Last updated: " : "अंतिम अपडेट: "}
          <time dateTime={faqUpdated}>{new Date(faqUpdated).toLocaleDateString(isEn ? "en-IN" : "hi-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}</time>
        </p>
      </div>
    </section>
  );
}
