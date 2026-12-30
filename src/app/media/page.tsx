"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Reveal } from "@/components/home/motion";
import { galleryHero, galleryPhotos, type GalleryCategory } from "@/data/gallery";
import { useLanguage } from "@/context/LanguageContext";

const categories: { key: GalleryCategory; hi: string; en: string }[] = [
  { key: "leadership", hi: "वरिष्ठजनों का साथ", en: "With Our Leaders" },
  { key: "campaign", hi: "अभियान", en: "Campaigns" },
  { key: "outreach", hi: "जनसंपर्क", en: "Public Outreach" },
  { key: "culture", hi: "समारोह व संस्कृति", en: "Events & Culture" },
  { key: "portrait", hi: "विशेष तस्वीरें", en: "Portraits" },
];

export default function MediaPage() {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  const [activeCategory, setActiveCategory] = useState<GalleryCategory | "all">("all");
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const label = (key: GalleryCategory) => categories.find((c) => c.key === key)![lang];

  const tabs = [
    { key: "all" as const, label: isEn ? "All" : "सभी", count: galleryPhotos.length },
    ...categories.map((c) => ({
      key: c.key,
      label: c[lang],
      count: galleryPhotos.filter((p) => p.category === c.key).length,
    })),
  ];

  const filteredPhotos = useMemo(
    () => (activeCategory === "all" ? galleryPhotos : galleryPhotos.filter((p) => p.category === activeCategory)),
    [activeCategory],
  );

  const currentPhoto = openIdx !== null ? filteredPhotos[openIdx] ?? null : null;

  const move = (step: number) => {
    if (openIdx === null || filteredPhotos.length === 0) return;
    setOpenIdx((openIdx + step + filteredPhotos.length) % filteredPhotos.length);
  };

  useEffect(() => {
    if (openIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenIdx(null);
      if (e.key === "ArrowLeft") move(-1);
      if (e.key === "ArrowRight") move(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openIdx, filteredPhotos.length]);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-sp-crimson-deep lg:h-[calc(100dvh-77px)] lg:min-h-[520px]">
        <div className="relative h-[52svh] min-h-[300px] lg:absolute lg:inset-y-0 lg:left-0 lg:h-auto lg:w-[66%]">
          <img
            src={galleryHero}
            alt={isEn ? "With Netaji" : "श्रद्धेय नेताजी के साथ"}
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover [object-position:50%_20%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-sp-crimson-deep via-transparent via-30% to-transparent lg:bg-gradient-to-l lg:via-transparent lg:via-20%" />
        </div>

        <div className="relative z-10 px-6 pb-8 pt-4 text-white sm:px-10 lg:absolute lg:inset-y-0 lg:right-[2%] lg:flex lg:w-[34%] lg:items-center lg:px-8">
          <div className="w-full">
            <h1 className="text-left font-serif text-3xl leading-tight !text-white sm:text-4xl lg:text-5xl">
              {isEn ? "Photo Gallery" : "फ़ोटो गैलरी"}
            </h1>
            <p className="mt-4 leading-7 text-white/80">
              {isEn
                ? "Complete photographic archive across moments with our leaders, campaigns, culture, and public outreach."
                : "वरिष्ठजनों के साथ के पल, अभियान, संस्कृति और जनसंपर्क कार्यक्रमों का संपूर्ण फ़ोटो संग्रह।"}
            </p>
            <nav aria-label="Breadcrumb" className="mt-5 flex items-center gap-2 text-sm text-white/70">
              <Link href="/" className="hover:text-white">
                {isEn ? "Home" : "होम"}
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <span>{isEn ? "Photo Gallery" : "फ़ोटो गैलरी"}</span>
            </nav>
          </div>
        </div>
      </section>
      <div aria-hidden="true" className="flex h-[5px]">
        <span className="flex-1 bg-sp-red" />
        <span className="flex-1 bg-sp-green" />
      </div>

      {/* Tabs + justified grid */}
      <section className="surface-ivory py-10 sm:py-12">
        <h2 className="sr-only">{isEn ? "Photos of Rajan Trivedi" : "राजन त्रिवेदी की तस्वीरें"}</h2>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="sticky top-[66px] z-30 mb-8 border-b border-line bg-ivory/95 backdrop-blur lg:top-[76px]">
            <div role="group" aria-label={isEn ? "Gallery categories" : "गैलरी श्रेणियाँ"} className="flex gap-2 overflow-x-auto py-3">
              {tabs.map((tab) => {
                const isActive = activeCategory === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => {
                      setActiveCategory(tab.key);
                      setOpenIdx(null);
                    }}
                    className={`inline-flex shrink-0 items-center gap-2 border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                      isActive
                        ? "border-sp-crimson-deep border-b-2 border-b-sp-green bg-sp-crimson-deep text-white"
                        : "border-line bg-white text-ink hover:border-sp-red"
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`px-1.5 py-0.5 text-[11px] tabular-nums ${isActive ? "bg-sp-red text-white" : "bg-ivory text-muted"}`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* हर फ़ोटो अपने अनुपात के हिसाब से चौड़ाई लेती है, इसलिए पंक्तियाँ किनारे तक भरती हैं */}
          <ul className="flex flex-wrap gap-3 [--row:11rem] after:grow-[999999] after:content-[''] md:[--row:15rem]">
            {filteredPhotos.map((photo, idx) => {
              const ratio = Math.min(1.6, Math.max(0.75, photo.width / photo.height));
              return (
                <li
                  key={`${activeCategory}-${photo.src}`}
                  style={{ flexGrow: ratio, flexBasis: `calc(${ratio} * var(--row))`, aspectRatio: ratio }}
                  className="relative"
                >
                  <Reveal className="h-full w-full" delay={(idx % 4) * 90}>
                    <button
                      type="button"
                      onClick={() => setOpenIdx(idx)}
                      className="group absolute inset-0 overflow-hidden bg-cream text-left"
                    >
                      <img
                        src={photo.src}
                        alt={photo[lang]}
                        loading="lazy"
                        className="h-full w-full object-cover object-[50%_25%] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                      <span className="absolute inset-x-0 bottom-0 block bg-gradient-to-t from-black/85 via-black/50 to-transparent p-3 pt-8 text-white">
                        <span className="mb-0.5 block text-[11px] font-semibold text-[#8ee6b0]">{label(photo.category)}</span>
                        <span className="line-clamp-2 text-xs font-medium leading-snug">{photo[lang]}</span>
                      </span>
                    </button>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Lightbox */}
      {currentPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setOpenIdx(null)}
        >
          <div className="max-w-4xl w-full text-center" onClick={(e) => e.stopPropagation()}>
            <img
              src={currentPhoto.src}
              alt={currentPhoto[lang]}
              className="w-full max-h-[75vh] object-contain mx-auto rounded-xl"
            />
            <div className="mt-4 text-white">
              <p className="font-serif text-xl !text-center">{currentPhoto[lang]}</p>
              <p className="text-sm text-white/75 mt-1 !text-center">{label(currentPhoto.category)}</p>
              <p className="text-xs text-white/50 mt-2 tabular-nums !text-center">
                {(openIdx ?? 0) + 1} / {filteredPhotos.length}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setOpenIdx(null)}
            aria-label={isEn ? "Close" : "बंद करें"}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 hover:bg-sp-red text-white flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              move(-1);
            }}
            aria-label={isEn ? "Previous" : "पिछला"}
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/15 hover:bg-sp-red text-white flex items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              move(1);
            }}
            aria-label={isEn ? "Next" : "अगला"}
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/15 hover:bg-sp-red text-white flex items-center justify-center transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
