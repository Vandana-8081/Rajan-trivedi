"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Quote, X } from "lucide-react";
import { Reveal } from "@/components/home/motion";
import { featuredIdeal, idealsList, IdealPerson } from "@/data/ideals";
import { useLanguage } from "@/context/LanguageContext";

// Only well-documented quotations belong here; everyone else shows the gist of their ideas.
const quotations: Record<string, { hi: string; en: string }> = {
  // Constituent Assembly, 25 November 1949
  "br-ambedkar": {
    hi: "“राजनीतिक लोकतंत्र तब तक टिक नहीं सकता, जब तक उसके आधार में सामाजिक लोकतंत्र न हो।”",
    en: "“Political democracy cannot last unless there lies at the base of it social democracy.”",
  },
  // Statement at his trial in Ahmedabad, March 1922
  "mahatma-gandhi": {
    hi: "“अहिंसा मेरी आस्था का पहला सूत्र है और यही मेरे धर्म का अंतिम सूत्र भी है।”",
    en: "“Non-violence is the first article of my faith. It is also the last article of my creed.”",
  },
};

export default function IdealsPage() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const [selected, setSelected] = useState<IdealPerson | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelected(null);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  const nameOf = (person: IdealPerson) => (isEn ? person.nameEn : person.nameHi);
  const gistLabel = isEn ? "Gist of the ideas" : "विचारों का सार";
  const readMore = isEn ? "Read more" : "और पढ़ें";

  const half = Math.ceil(idealsList.length / 2);
  const bannerPeople = [...idealsList.slice(0, half), featuredIdeal, ...idealsList.slice(half)];

  return (
    <div>
      {/* Banner: portraits of all ideals, Netaji in the centre */}
      <section className="relative overflow-hidden bg-gradient-to-br from-sp-crimson-deep via-sp-crimson to-sp-crimson-deep text-white">
        <div aria-hidden="true" className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-sp-red/30 blur-3xl" />
        <div aria-hidden="true" className="absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-sp-green/30 blur-3xl" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-9 text-center">
          <h1 className="sr-only">{isEn ? "Our ideals" : "हमारे आदर्श"}</h1>
          <ul className="grid grid-cols-4 gap-2 sm:gap-3 lg:flex lg:justify-center lg:items-end">
            {bannerPeople.map((person) => (
              <li
                key={person.id}
                className={`lg:flex-1 overflow-hidden rounded-t-full rounded-b-xl border-2 bg-white shadow-lg shadow-black/30 ${
                  person.id === featuredIdeal.id ? "order-first col-span-4 justify-self-center w-[46%] sm:w-[30%] lg:order-none lg:w-auto border-sp-green aspect-[3/4] lg:aspect-[2/3] lg:flex-[1.35]" : "border-white/80 aspect-[3/4]"
                }`}
              >
                <img src={person.image} alt={nameOf(person)} title={nameOf(person)} className="w-full h-full object-cover object-top" />
              </li>
            ))}
          </ul>
        </div>
        <div className="sp-split-rule" />
      </section>

      {/* Netaji's thought */}
      <section className="surface-cream py-12 lg:py-20">
        <Reveal>
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-10 lg:gap-20 items-center">
            <div>
              <h2 className="font-serif text-3xl lg:text-[2.6rem] leading-tight text-ink">
                {isEn ? "Netaji's thought" : "नेताजी के विचार"}
              </h2>

              <p className="mt-5 text-sm font-semibold text-muted">{gistLabel}</p>
              <blockquote className="mt-2 max-w-2xl border-l-4 border-sp-red pl-4 sm:pl-5">
                <p className="font-serif text-xl lg:text-[1.65rem] leading-[1.7] text-ink">
                  {isEn ? featuredIdeal.essenceEn : featuredIdeal.essenceHi}
                </p>
              </blockquote>

              <p className="mt-6 font-serif text-xl lg:text-2xl text-sp-crimson">{nameOf(featuredIdeal)}</p>

              <button
                type="button"
                onClick={() => setSelected(featuredIdeal)}
                className="mt-5 inline-flex rounded bg-sp-crimson hover:bg-sp-red px-6 py-3 text-sm font-semibold text-white transition-colors"
              >
                {readMore}
              </button>
            </div>

            <div className="w-full max-w-[320px] mx-auto aspect-[4/5] overflow-hidden rounded-lg bg-white">
              <img
                src={featuredIdeal.image}
                alt={nameOf(featuredIdeal)}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </Reveal>
      </section>

      {/* Our ideals list */}
      <section className="surface-ivory py-12 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-0">
          <div className="divide-y divide-line border-y border-line">
            {idealsList.map((person) => {
              const quote = quotations[person.id];
              return (
                <Reveal key={person.id}>
                  <article className="group flex items-center gap-4 sm:gap-8 py-4 sm:py-8">
                    <div className="w-16 h-20 sm:w-48 sm:h-60 shrink-0 overflow-hidden rounded-md sm:rounded-lg bg-cream">
                      <img
                        src={person.image}
                        alt={nameOf(person)}
                        loading="lazy"
                        className="w-full h-full object-cover object-top transition-transform duration-500 motion-safe:group-hover:scale-105"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="font-serif text-lg sm:text-2xl text-ink">{nameOf(person)}</h3>
                      {person.years && <p className="text-sm sm:text-base text-muted">{person.years}</p>}

                      {/* Like the reference, phones show only name, years and the link */}
                      <div className="hidden sm:block mt-4">
                        <p className="flex items-center gap-2 text-sm font-semibold text-muted">
                          {quote && <Quote aria-hidden className="w-4 h-4 fill-sp-red text-sp-red" />}
                          {quote ? (isEn ? "Quotation" : "अनमोल विचार") : gistLabel}
                        </p>
                        <blockquote className="mt-2 border-l-4 border-sp-red pl-4">
                          <p className="text-sm sm:text-base leading-relaxed text-ink-soft">
                            {quote
                              ? isEn
                                ? quote.en
                                : quote.hi
                              : isEn
                                ? person.essenceEn
                                : person.essenceHi}
                          </p>
                        </blockquote>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelected(person)}
                        aria-label={`${readMore}: ${nameOf(person)}`}
                        className="mt-2 sm:mt-3 inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-sp-crimson hover:text-sp-red transition-colors"
                      >
                        {readMore}
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </button>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Detail Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={nameOf(selected)}
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-w-2xl w-full max-h-[90vh] overflow-y-auto bg-white rounded-xl shadow-2xl border border-line"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label={isEn ? "Close" : "बंद करें"}
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-sp-red transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-12">
              <div className="sm:col-span-5 aspect-[4/3] sm:aspect-auto bg-cream">
                <img
                  src={selected.image}
                  alt={nameOf(selected)}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="sm:col-span-7 p-6 space-y-3">
                <h3 className="font-serif text-2xl text-ink">{nameOf(selected)}</h3>
                {selected.years && (
                  <p className="text-xs font-semibold text-muted">{selected.years}</p>
                )}
                <p className="text-sm text-ink-soft leading-relaxed">
                  {isEn ? selected.essenceEn : selected.essenceHi}
                </p>
                <p className="text-sm text-ink-soft leading-relaxed pt-1 border-t border-line">
                  {isEn ? selected.detailsEn : selected.detailsHi}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
