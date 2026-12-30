"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { LoopTrack, useLoop } from "@/components/home/loop";

const idealQuotes = [
  {
    nameEn: "Dr. Ram Manohar Lohia",
    nameHi: "डॉ. राम मनोहर लोहिया",
    years: "1910 – 1967",
    image: "/images/ideals/ram-manohar-lohia.webp",
    quoteEn: "Vibrant nations do not wait five years. Peaceful democratic struggle against injustice is the soul of socialism.",
    quoteHi: "जीवंत कौमें पाँच साल इंतज़ार नहीं करतीं। अन्याय के ख़िलाफ़ शांतिपूर्ण लोकतांत्रिक संघर्ष ही समाजवाद की आत्मा है।",
  },
  {
    nameEn: "Dr. B. R. Ambedkar",
    nameHi: "डॉ. भीमराव आंबेडकर",
    years: "1891 – 1956",
    image: "/images/ideals/br-ambedkar.webp",
    quoteEn: "Educate, Agitate, and Organize. True nation building rests on a society anchored in justice and equality.",
    quoteHi: "शिक्षित बनो, संगठित रहो और संघर्ष करो। सच्चा राष्ट्र निर्माण न्याय और बराबरी पर टिके समाज से होता है।",
  },
  {
    nameEn: "Mahatma Gandhi",
    nameHi: "महात्मा गांधी",
    years: "1869 – 1948",
    image: "/images/ideals/mahatma-gandhi.webp",
    quoteEn: "Be the change that you wish to see in the world.",
    quoteHi: "वह बदलाव स्वयं बनिए, जिसे आप दुनिया में देखना चाहते हैं।",
  },
  {
    nameEn: "Mulayam Singh Yadav",
    nameHi: "मुलायम सिंह यादव",
    years: "1939 – 2022",
    image: "/images/ideals/mulayam-singh-yadav.webp",
    quoteEn: "Power is a means to wipe the tears of the poor, the farmer, and the neglected.",
    quoteHi: "सत्ता ग़रीब, किसान और वंचित के आँसू पोंछने का माध्यम है।",
  },
  {
    nameEn: "Janeshwar Mishra",
    nameHi: "जनेश्वर मिश्र",
    years: "1933 – 2010",
    image: "/images/ideals/janeshwar-mishra.webp",
    quoteEn: "Politics is meaningful only when it stands with the youth and the last person in the line.",
    quoteHi: "राजनीति तभी सार्थक है जब वह नौजवान और अंतिम पंक्ति के व्यक्ति के साथ खड़ी हो।",
  },
  {
    nameEn: "Chaudhary Charan Singh",
    nameHi: "चौधरी चरण सिंह",
    years: "1902 – 1987",
    image: "/images/ideals/chaudhary-charan-singh.webp",
    quoteEn: "The path to India's prosperity passes through its fields, farmers, and villages.",
    quoteHi: "देश की समृद्धि का रास्ता खेत, किसान और खलिहान से होकर गुज़रता है।",
  },
];

export default function IdealsSection() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const loop = useLoop(idealQuotes.length, 3500);
  const prev = () => loop.move(-1);
  const next = () => loop.move(1);

  return (
    <section className="relative py-20 sm:py-24 text-white bg-[radial-gradient(circle_at_top_left,_#9a1622_0%,_#4a0a10_45%,_#1b3d22_100%)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center space-y-3">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white">
            {isEn ? "Voices of Our Ideals" : "हमारे आदर्श क्या कहते हैं"}
          </h2>
          <p className="!text-center text-sm sm:text-base text-white/80 leading-relaxed">
            {isEn
              ? "Great thinkers and leaders whose timeless ideals of socialism, justice, and equality guide our public service"
              : "वे महान विचारक और नायक, जिनके समाजवाद, न्याय और बराबरी के आदर्श हमारी जनसेवा का मार्गदर्शक हैं"}
          </p>
        </div>

        <div className="relative mt-12">
          {/* Left Arrow */}
          <button
            type="button"
            onClick={prev}
            aria-label={isEn ? "Previous" : "पिछला"}
            className="flex absolute -left-2 sm:-left-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 items-center justify-center text-white backdrop-blur-sm transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="px-4 sm:px-6">
            <LoopTrack
              items={idealQuotes}
              loop={loop}
              className="[--gap:1.5rem] [--w:100%] md:[--w:calc((100%-3rem)/3)]"
              render={(person) => (
              <article
                className="h-full rounded-2xl bg-white/[0.08] backdrop-blur-sm border border-white/15 p-8 text-center flex flex-col items-center justify-between min-h-[300px] shadow-lg"
              >
                <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-white/75 shadow-md bg-cream shrink-0">
                  <img
                    loading="lazy"
                    src={person.image}
                    alt={isEn ? person.nameEn : person.nameHi}
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                <p className="my-6 text-sm sm:text-base italic leading-relaxed text-white/95">
                  “{isEn ? person.quoteEn : person.quoteHi}”
                </p>

                <div>
                  <h3 className="font-semibold text-base text-white">
                    {isEn ? person.nameEn : person.nameHi}
                  </h3>
                  <p className="text-xs text-white/70 mt-0.5">{person.years}</p>
                </div>
              </article>
              )}
            />
          </div>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={next}
            aria-label={isEn ? "Next" : "अगला"}
            className="flex absolute -right-2 sm:-right-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 items-center justify-center text-white backdrop-blur-sm transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
