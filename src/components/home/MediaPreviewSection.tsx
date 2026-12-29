"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { galleryHero, galleryPhotos } from "@/data/gallery";
import { useLanguage } from "@/context/LanguageContext";
import { Reveal } from "@/components/home/motion";

// पहली फ़ोटो बड़ी दिखती है, बाकी चार 2x2 में
const featured = [
  { src: galleryHero, hi: "श्रद्धेय नेताजी के साथ", en: "With Netaji" },
  ...["473237942", "482322729", "138697692", "696767522"].map(
    (id) => galleryPhotos.find((p) => p.src.includes(id))!,
  ),
];

export default function MediaPreviewSection() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const [open, setOpen] = useState<number | null>(null);
  const photos = featured.map((p) => ({ image: p.src, title: p[lang] }));
  const current = open === null ? null : photos[open];
  const isOpen = open !== null;

  const move = (step: number) => setOpen((i) => (i === null ? null : (i + step + featured.length) % featured.length));

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowLeft") move(-1);
      if (e.key === "ArrowRight") move(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const lightboxControl =
    "absolute w-11 h-11 rounded-full bg-white/15 hover:bg-sp-red text-white flex items-center justify-center transition-colors";

  return (
    <>
      {/* Gallery */}
      <section className="surface-ivory pt-14 sm:pt-20">
        <div className="max-w-6xl mx-auto flex items-end justify-between gap-4 px-4 pb-8 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-ink">{isEn ? "Photo Gallery" : "फ़ोटो गैलरी"}</h2>
          <Link
            href="/media"
            className="shrink-0 border-b-2 border-sp-green pb-1.5 text-sm sm:text-base font-semibold text-ink transition-colors hover:border-sp-red hover:text-sp-red"
          >
            {isEn ? "Full Gallery" : "पूरी गैलरी"}
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-0.5 lg:grid-cols-4 lg:grid-rows-2 lg:aspect-[8/3]">
          {photos.map((photo, idx) => (
            <Reveal
              key={photo.image}
              delay={idx * 80}
              className={`relative min-h-0 ${
                idx === 0 ? "col-span-2 aspect-[4/3] lg:row-span-2 lg:aspect-auto" : "aspect-[4/3] lg:aspect-auto"
              }`}
            >
              <button
                type="button"
                onClick={() => setOpen(idx)}
                className="group absolute inset-0 overflow-hidden bg-cream text-left"
              >
                <img
                  src={photo.image}
                  alt={photo.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-[50%_25%] transition duration-700 group-hover:scale-105 group-hover:brightness-[.45] group-hover:grayscale motion-reduce:transition-none"
                />
                <span className="absolute inset-x-0 bottom-0 p-4 text-sm font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  {photo.title}
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Lightbox */}
      {current && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setOpen(null)}
        >
          <figure className="max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <img src={current.image} alt={current.title} className="w-full max-h-[72vh] object-contain" />
            <figcaption className="mt-4 text-center text-white">
              <p className="font-serif text-xl !text-center">{current.title}</p>
            </figcaption>
          </figure>
          <button type="button" onClick={() => setOpen(null)} aria-label={isEn ? "Close" : "बंद करें"} className={`${lightboxControl} top-4 right-4`}>
            <X className="w-5 h-5" />
          </button>
          <button type="button" onClick={(e) => { e.stopPropagation(); move(-1); }} aria-label={isEn ? "Previous" : "पिछला"} className={`${lightboxControl} left-3 bottom-4`}>
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button type="button" onClick={(e) => { e.stopPropagation(); move(1); }} aria-label={isEn ? "Next" : "अगला"} className={`${lightboxControl} right-3 bottom-4`}>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </>
  );
}
