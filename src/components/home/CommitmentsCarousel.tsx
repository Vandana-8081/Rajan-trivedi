"use client";

import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, GraduationCap, HeartPulse, Landmark, Route, ShieldAlert, Sprout } from "lucide-react";
import { homeData } from "@/data/home";
import { useLanguage } from "@/context/LanguageContext";
import { LoopTrack, useLoop } from "@/components/home/loop";
import SectionHeading from "@/components/home/SectionHeading";
import { Reveal } from "@/components/home/motion";

const iconMap = {
  sprout: Sprout,
  shield: ShieldAlert,
  graduation: GraduationCap,
  heart: HeartPulse,
  road: Route,
  landmark: Landmark,
};

// General outreach photographs, used as card backgrounds
const images: Record<string, string> = {
  kisan: "/images/chaupal-outreach.jpg",
  pashu: "/images/736493647_enhanced.jpg",
  yuva: "/images/696767522_enhanced.jpg",
  swasthya: "/images/door-to-door-manifesto.jpg",
  sadak: "/images/padyatra-campaign.jpg",
  paryatan: "/images/event-lamp-lighting.jpg",
};

const focusEn: Record<string, { title: string; description: string }> = {
  kisan: { title: "Farmers & Irrigation", description: "Canal water to tail-end villages, timely desilting, and fair crop prices." },
  pashu: { title: "Stray Cattle Relief", description: "Safe gaushalas and compensation for crop damage." },
  yuva: { title: "Youth & Education", description: "Study, sports, and employment opportunities in every block." },
  swasthya: { title: "Healthcare Upgrade", description: "Doctors, diagnostics, and surgery facilities at Bighapur 100-bed hospital." },
  sadak: { title: "Roads & Bridges", description: "Restoration of Gadhewa bridge and paved roads to every village." },
  paryatan: { title: "Religious Tourism", description: "Power, ghats, and pilgrim facilities at Maa Chandrika Devi Dham, Buxar." },
};

export default function CommitmentsCarousel() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const loop = useLoop(homeData.focusAreas.length, 3500);
  const scroll = loop.move;

  const control =
    "w-11 h-11 rounded-full border border-line bg-white flex items-center justify-center hover:bg-sp-red hover:text-white transition-colors";

  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            title={isEn ? "5 Key Commitments" : "हमारे 5 प्रमुख संकल्प"}
          />
          <div className="flex gap-2.5 shrink-0">
            <button type="button" onClick={() => scroll(-1)} aria-label={isEn ? "Previous" : "पिछला"} className={control}>
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button type="button" onClick={() => scroll(1)} aria-label={isEn ? "Next" : "अगला"} className={control}>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <Reveal delay={120}>
          <LoopTrack
            items={homeData.focusAreas}
            loop={loop}
            className="mt-10 pb-4 [--gap:1.25rem] [--w:82%] sm:[--w:46%] lg:[--w:31%]"
            render={(area) => {
              const Icon = iconMap[area.iconName];
              const text = isEn ? focusEn[area.id] ?? area : area;
              return (
                <Link
                  href={area.href}
                  className="group h-full bg-white rounded-3xl border border-line shadow-sm overflow-hidden flex flex-col hover:border-sp-red/50 hover:shadow-md transition-all"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-cream">
                    <img
                      src={images[area.id]}
                      alt={text.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                    />
                    <span className="absolute left-4 top-4 w-10 h-10 rounded-xl bg-white/95 text-sp-red flex items-center justify-center shadow-sm">
                      <Icon className="w-5 h-5" />
                    </span>
                  </div>

                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <h3 className="font-serif text-xl sm:text-2xl text-ink group-hover:text-sp-red transition-colors">
                        {text.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-ink-soft">{text.description}</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-sp-crimson">
                      {isEn ? "Read details" : "विस्तार से पढ़ें"}
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              );
            }}
          />
        </Reveal>
      </div>
    </section>
  );
}
