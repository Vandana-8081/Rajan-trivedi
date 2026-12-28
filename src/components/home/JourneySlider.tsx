"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { LoopTrack, useLoop } from "@/components/home/loop";
import SectionHeading from "@/components/home/SectionHeading";
import { Reveal } from "@/components/home/motion";

const sliderPhotos = [
  { src: "/images/journey/slide-1.jpg", alt: "श्रद्धेय नेताजी के साथ भेंट" },
  { src: "/images/journey/slide-2.jpg", alt: "श्री अखिलेश यादव जी के साथ कार्यालय में" },
  { src: "/images/journey/slide-2 (2).jpg", alt: "नेतृत्व के साथ संवाद" },
  { src: "/images/journey/slider-4.jpg", alt: "श्री अखिलेश यादव जी के साथ संवाद" },
  { src: "/images/journey/slide-6.jpg", alt: "नेताजी के जन्मदिन पर केक समारोह" },
  { src: "/images/journey/slide-7.jpg", alt: "श्री शिवपाल सिंह यादव जी के साथ यात्रा" },
  { src: "/images/journey/slide-9.jpg", alt: "श्री अखिलेश यादव जी के साथ कार्यक्रम" },
];

export default function JourneySlider() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const loop = useLoop(sliderPhotos.length, 3000);
  const { active } = loop;
  const go = loop.move;

  return (
    <section className="surface-cream py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title={isEn ? "Inspiration and Guidance" : "प्रेरणा और मार्गदर्शन"}
        />

        <Reveal delay={100} className="mt-8">
          <div className="overflow-hidden rounded-[1.75rem] bg-white border border-line shadow-xl shadow-sp-crimson-deep/10 flex flex-col lg:flex-row">
            {/* Left 60%: Photo Slider */}
            <div className="relative lg:w-[60%] aspect-[4/3] lg:aspect-auto lg:h-[calc(100svh-150px)] lg:min-h-[520px] overflow-hidden bg-black">
              <LoopTrack
                items={sliderPhotos}
                loop={loop}
                className="absolute inset-0 [--w:100%]"
                render={(photo) => <img src={photo.src} alt={photo.alt} className="w-full h-full object-cover object-top" />}
              />

              {/* Left / Right Arrows inside photo */}
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label={isEn ? "Previous" : "पिछला"}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/35 hover:bg-black/60 text-white flex items-center justify-center backdrop-blur-sm transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label={isEn ? "Next" : "अगला"}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/35 hover:bg-black/60 text-white flex items-center justify-center backdrop-blur-sm transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Bottom Dots inside photo */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5">
                {sliderPhotos.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => loop.goTo(idx)}
                    aria-label={`Slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all ${
                      active === idx ? "w-6 bg-sp-red" : "w-2 bg-white/80 hover:bg-white"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Right 40%: Inspiration and Guidance Paragraph Content */}
            <div className="lg:w-[40%] p-7 sm:p-10 flex flex-col justify-center bg-white space-y-4">
              <h3 className="font-serif text-2xl sm:text-3xl text-ink">
                {isEn ? "Inspiration and Guidance" : "प्रेरणा और मार्गदर्शन"}
              </h3>
              <div className="space-y-3.5 text-sm sm:text-base text-ink-soft leading-relaxed">
                {isEn ? (
                  <>
                    <p>
                      Inspired by the timeless socialist ideals of Shraddhey Mulayam Singh Yadav ji ‘Netaji’, Rajan Trivedi’s journey is rooted in standing with farmers, youth, and every underserved family with dignity and courage.
                    </p>
                    <p>
                      Guided by the visionary leadership of National President Shri Akhilesh Yadav ji and the affectionate mentorship of Shri Shivpal Singh Yadav ji, he is strengthening organization across every village and booth of 166 Bhagwant Nagar to carry forward the resolve of PDA, social justice, and public service.
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      श्रद्धेय मुलायम सिंह यादव ‘नेताजी’ की समाजवादी परंपरा और संघर्षशील विरासत से प्रेरित होकर राजन त्रिवेदी ने किसान, नौजवान, महिला और हर वंचित परिवार के सम्मान व अधिकारों की लड़ाई को अपना संकल्प बनाया है।
                    </p>
                    <p>
                      राष्ट्रीय अध्यक्ष श्री अखिलेश यादव जी के दूरदर्शी नेतृत्व और राष्ट्रीय महासचिव श्री शिवपाल सिंह यादव जी के अभिभावकवत मार्गदर्शन में वे 166 भगवंत नगर विधानसभा के हर गाँव, चौपाल और बूथ तक संगठन को मज़बूत करते हुए पीडीए, संविधान और जनसेवा के संदेश को जन-जन तक पहुँचा रहे हैं।
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
