"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { homeData } from "@/data/home";
import { useLanguage } from "@/context/LanguageContext";
import SectionHeading from "@/components/home/SectionHeading";
import { Reveal } from "@/components/home/motion";

const introParagraphsEn = [
  "Rajan Trivedi belongs to Sasan village near Behta Bhawani in Bighapur, Unnao. Inspired by the socialist legacy of Dr. Ram Manohar Lohia, Loknayak Jayaprakash Narayan, and Netaji Mulayam Singh Yadav, he serves the people under the leadership of Shri Akhilesh Yadav and the guidance of Shri Shivpal Singh Yadav.",
  "In the 166 Bhagwant Nagar assembly constituency, his focus remains on real public needs such as irrigation water for farmers, doctors at local hospitals, the Gadhewa bridge, and jobs for youth, alongside taking the message of PDA and constitutional dignity to every household.",
];

const pillarsEn = [
  {
    title: "Roots in Baiswara",
    text: "Standing beside farmers and families in every joy and struggle across Sasan and Bhagwant Nagar.",
  },
  {
    title: "PDA and Constitution",
    text: "Working for the dignity, representation, and voting rights of every backward, Dalit, and minority family.",
  },
];

export default function AboutSection() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const paragraphs = isEn ? introParagraphsEn : homeData.intro.paragraphs;
  const pillars = isEn ? pillarsEn : homeData.intro.pillars;

  return (
    <section className="surface-ivory py-20 sm:py-28 overflow-x-clip">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        {/* Portrait with a field photo inset */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 lg:self-start">
          <Reveal>
            <div className="relative max-w-md lg:max-w-[min(28rem,calc((100svh-9rem)*0.8))] mx-auto pb-10 pr-6 sm:pr-10">
              <div aria-hidden="true" className="absolute -left-3 -top-3 h-2/3 w-2/3 rounded-tl-[2.5rem] bg-sp-red" />
              <div className="group relative aspect-[4/5] overflow-hidden rounded-[2rem] border-[6px] border-white bg-cream shadow-2xl shadow-sp-crimson-deep/20">
                <img
                  loading="lazy"
                  src={homeData.hero.portraitImage}
                  alt={isEn ? "Rajan Trivedi" : "राजन त्रिवेदी"}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="absolute bottom-0 right-0 w-1/2 aspect-[4/3] overflow-hidden rounded-2xl border-4 border-white ring-2 ring-sp-green shadow-xl">
                <img
                  loading="lazy"
                  src={homeData.intro.image}
                  alt={isEn ? "Rajan Trivedi at a village chaupal" : "गाँव की चौपाल में राजन त्रिवेदी"}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <SectionHeading
            title={isEn ? "A Voice for the Village, a Life in Public Service" : homeData.intro.heading}
          />

          <Reveal delay={100} className={`mt-6 space-y-4 text-ink-soft leading-relaxed ${isEn ? "text-base" : "text-base sm:text-lg"}`}>
            {paragraphs.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </Reveal>

          <div className="mt-8 border-y border-line divide-y divide-line">
            {pillars.map((pillar, idx) => (
              <Reveal key={pillar.title} delay={150 + idx * 100}>
                <div className="grid gap-1 py-4 sm:grid-cols-5 sm:gap-4">
                  <h3 className={`sm:col-span-2 font-serif text-lg ${idx === 1 ? "text-sp-green-dark" : "text-sp-red-dark"}`}>
                    {pillar.title}
                  </h3>
                  <p className={`sm:col-span-3 text-ink-soft leading-relaxed ${isEn ? "text-base" : "text-base sm:text-lg"}`}>{pillar.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Link
            href="/about"
            className="group mt-8 inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-sp-crimson hover:bg-sp-red text-white text-sm font-semibold shadow-lg shadow-sp-crimson/20 transition-colors"
          >
            <span>{isEn ? "Read Full Profile" : "पूरा जीवन परिचय पढ़ें"}</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
