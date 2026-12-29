"use client";

import { homeData } from "@/data/home";
import { useLanguage } from "@/context/LanguageContext";
import SectionHeading from "@/components/home/SectionHeading";
import { CountUp, Reveal } from "@/components/home/motion";

const statsEn = [
  { label: "Facebook Followers", detail: "Official page Rajantrivedii" },
  { label: "X Followers", detail: "@Rajan4unnao + @RajantrivediSP" },
  { label: "Most Viewed Video", detail: "Statement on youth issues" },
  { label: "Assembly Constituency", detail: "Bhagwant Nagar, Unnao" },
];

export default function StatsSection() {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  return (
    <section className="footer-crimson py-20 sm:py-28 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          dark
          center
          title={isEn ? "At a Glance" : "एक नज़र में आँकड़े"}
          description={isEn ? "As of December 2026" : homeData.statsAsOf}
        />

        <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {homeData.stats.map((stat, idx) => {
            const text = isEn ? statsEn[idx] ?? stat : stat;
            return (
              <Reveal key={stat.label} delay={idx * 120}>
                <div className="h-full rounded-3xl border border-white/15 bg-white/[0.07] px-3 py-8 sm:py-10 text-center">
                  <div className="font-serif text-4xl sm:text-5xl text-[#ffe3c2] tabular-nums">
                    <CountUp value={stat.value} />
                  </div>
                  <p className="mt-4 text-sm sm:text-base font-semibold">{text.label}</p>
                  <p className="mt-1 text-xs sm:text-sm text-white/65 break-words">{text.detail}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
