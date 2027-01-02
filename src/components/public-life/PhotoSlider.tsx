"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { LoopTrack, useLoop } from "@/components/home/loop";

// focus: मोबाइल पर किनारे कटने के बाद भी राजन जी बीच में रहें
const photos = [
  { src: "/images/samooh/1.jpg", focus: "40%", hi: "साथियों के साथ", en: "With colleagues" },
  { src: "/images/samooh/2.jpg", focus: "30%", hi: "कंबल वितरण", en: "Blanket distribution" },
  { src: "/images/samooh/3.jpg", focus: "50%", hi: "कार्यालय में साथियों के साथ", en: "With colleagues at the office" },
  { src: "/images/samooh/4.jpg", focus: "40%", hi: "कार्यकर्ताओं के साथ", en: "With party workers" },
  { src: "/images/samooh/5.jpg", focus: "55%", hi: "गाँव के लोगों के साथ", en: "With villagers" },
];

export default function PhotoSlider() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const loop = useLoop(photos.length, 5000);
  const arrow =
    "absolute top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white/80 text-ink shadow-sm transition hover:bg-white sm:h-10 sm:w-10";

  return (
    <div>
      <div className="relative aspect-[3/1] min-h-[240px] w-full">
        <LoopTrack
          items={photos}
          loop={loop}
          className="absolute inset-0 [--w:100%]"
          render={(photo) => (
            <img
              src={photo.src}
              alt={isEn ? photo.en : photo.hi}
              loading="lazy"
              draggable={false}
              style={{ objectPosition: `${photo.focus} 25%` }}
              className="h-full w-full object-cover"
            />
          )}
        />
        <button type="button" onClick={() => loop.move(-1)} aria-label={isEn ? "Previous photo" : "पिछली फ़ोटो"} className={`${arrow} left-2 sm:left-4`}>
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button type="button" onClick={() => loop.move(1)} aria-label={isEn ? "Next photo" : "अगली फ़ोटो"} className={`${arrow} right-2 sm:right-4`}>
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
