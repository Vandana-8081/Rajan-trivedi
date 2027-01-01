"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { LoopTrack, useLoop } from "@/components/home/loop";

// मोबाइल / खड़ी स्क्रीन पर सिर्फ़ पहली स्लाइड, desktop पर सभी चार
const TALL = "(max-aspect-ratio: 1/1)";
const BLANK = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

export default function HeroSlider() {
  const [count, setCount] = useState(4);

  useEffect(() => {
    const query = window.matchMedia(TALL);
    const update = () => setCount(query.matches ? 1 : 4);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  // गिनती बदलने पर स्लाइडर पहली स्लाइड से दोबारा शुरू हो
  return <Slider key={count} count={count} />;
}

function Slider({ count }: { count: number }) {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const loop = useLoop(count, count > 1 ? 7000 : 2 ** 31 - 1, false);
  const slides = Array.from({ length: count }, (_, i) => i);

  return (
    <section className="relative surface-cream overflow-hidden min-h-[520px] h-[calc(100svh-64px)] lg:h-[calc(100svh-72px)] [@media(max-aspect-ratio:3/4)]:h-[177.68vw] [@media(min-aspect-ratio:1001/1000)]:!min-h-0 [@media(min-aspect-ratio:1001/1000)]:!h-[calc(100svh-78px)] flex flex-col justify-between">
      <LoopTrack
        items={slides}
        loop={loop}
        className="absolute inset-0 [--w:100%]"
        render={(slide, _index, copy) => {
          // स्लाइडर तीन प्रतियाँ बनाता है, h1 सिर्फ़ बीच वाली में रहे
          const Title = copy === 1 ? "h1" : "div";
          return (
          <div className="relative flex h-full flex-col overflow-hidden">
            {slide === 0 && (
              <picture>
                <source media="(max-aspect-ratio: 1/1)" srcSet="/images/hero-rajan-mobile.jpg" />
                <source media="(min-aspect-ratio: 19/10)" srcSet="/images/hero-rajan-wide.jpg" />
                <img
                  src="/images/hero-rajan-desktop.jpg"
                  alt={isEn ? "Rajan Trivedi" : "राजन त्रिवेदी"}
                  fetchPriority="high"
                  className="absolute inset-0 h-full w-full object-cover object-[100%_50%] [@media(max-aspect-ratio:1/1)]:!object-[50%_40%] pointer-events-none select-none"
                />
              </picture>
            )}
            {slide >= 1 && (
              <picture>
                {/* मोबाइल पर ये banner download भी न हों */}
                <source media={TALL} srcSet={BLANK} />
                <img
                  src={`/images/hero-slide${slide + 2}.jpg?v=19`}
                  alt={
                    isEn
                      ? `Rajan Trivedi with ${["Akhilesh Yadav", "Mulayam Singh Yadav", "Shivpal Singh Yadav"][slide - 1]}`
                      : `${["अखिलेश यादव", "मुलायम सिंह यादव", "शिवपाल सिंह यादव"][slide - 1]} के साथ राजन त्रिवेदी`
                  }
                  className="absolute inset-0 h-full w-full bg-[#fef5eb] object-cover object-bottom pointer-events-none select-none"
                />
              </picture>
            )}
            <div className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-16 lg:px-20 pt-12 pb-10 md:py-6 flex items-start md:items-center [@media(max-aspect-ratio:1/1)]:!items-start [@media(max-aspect-ratio:1/1)]:!pt-24">
              {slide === 0 && (
          <div className="w-full lg:w-7/12 flex flex-col items-center text-center">
            <Title
              style={{ fontFamily: isEn ? "'Playfair Display', Georgia, serif" : undefined }}
              className={`uppercase tracking-wide font-extrabold select-none text-center sm:text-[4.25rem] lg:text-[clamp(3.25rem,5.6vw,5rem)] ${
                isEn ? "text-[10vw] !leading-[1.1]" : "text-[13vw] font-serif !leading-[1.3]"
              }`}
            >
              <span className="block whitespace-nowrap">
                <span className="text-[#0f1b3d]">{isEn ? "RAJAN" : "राजन"}</span>{" "}
                <span className="text-[#d90416]">{isEn ? "TRIVEDI" : "त्रिवेदी"}</span>
              </span>
              {/* नाम से आधे आकार में पद */}
              <span className="mt-2 block text-[0.6em] font-bold normal-case tracking-normal text-sp-green-dark">
                {isEn ? "Leader of Samajwadi Party" : "नेता, समाजवादी पार्टी"}
              </span>
            </Title>
            <div className={`mt-2 whitespace-nowrap text-center font-serif font-bold text-[#0f1b3d] sm:mt-5 sm:text-3xl ${isEn ? "text-base" : "text-[5.8vw]"}`}>
              {isEn ? "Always Among You, Always With You" : "आपके बीच, आपके साथ"}
            </div>
          </div>
              )}
            </div>
          </div>
          );
        }}
      />

      {/* एक ही स्लाइड हो तो तीर और बिंदु न दिखें */}
      {count > 1 && (
        <>
      {/* Carousel Controls */}
      <button
        type="button"
        onClick={() => loop.move(-1)}
        aria-label={isEn ? "Previous slide" : "पिछली स्लाइड"}
        className="flex absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/80 hover:bg-white border border-line items-center justify-center text-ink shadow-sm transition"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={() => loop.move(1)}
        aria-label={isEn ? "Next slide" : "अगली स्लाइड"}
        className="flex absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/80 hover:bg-white border border-line items-center justify-center text-ink shadow-sm transition"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dots */}
      <div className="absolute inset-x-0 bottom-0 z-20 flex justify-center gap-2 pb-4">
        {slides.map((idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => loop.goTo(idx)}
            aria-label={`Slide ${idx + 1}`}
            className={`h-2.5 rounded-full transition-all ${
              loop.active === idx ? "w-8 bg-sp-red" : "w-2.5 bg-ink/25"
            }`}
          />
        ))}
      </div>
        </>
      )}

    </section>
  );
}
