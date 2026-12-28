"use client";

import { Plus } from "lucide-react";
import { faqs, officialSources } from "@/data/faq";
import { useLanguage } from "@/context/LanguageContext";

export default function FaqSection() {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  return (
    <section className="surface-ivory py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h2 className="text-center font-serif text-3xl text-ink sm:text-4xl">
          {isEn ? "Frequently Asked Questions" : "अक्सर पूछे जाने वाले सवाल"}
        </h2>

        <div className="mt-8 divide-y divide-line border-y border-line">
          {faqs.map((faq) => {
            const { q, a } = isEn ? faq.en : faq.hi;
            return (
              <details key={faq.en.q} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
                  <h3 className="text-lg font-semibold text-ink">{q}</h3>
                  <Plus aria-hidden="true" className="h-5 w-5 shrink-0 text-sp-red transition-transform group-open:rotate-45" />
                </summary>
                <p className="mt-3 text-ink-soft">{a}</p>
              </details>
            );
          })}
        </div>

        <p className="mt-6 text-sm font-semibold text-ink">{isEn ? "Official sources" : "आधिकारिक स्रोत"}</p>
        <ul className="mt-2 space-y-1 text-sm">
          {officialSources.map((source) => (
            <li key={source.url}>
              <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-sp-crimson underline hover:text-sp-red">
                {isEn ? source.en : source.hi}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
