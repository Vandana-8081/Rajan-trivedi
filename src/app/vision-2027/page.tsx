"use client";

import Link from "next/link";
import { CheckCircle2, AlertTriangle, ArrowRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { visionData } from "@/data/vision2027";
import { useLanguage } from "@/context/LanguageContext";

const pillarsEn: Record<
  string,
  { title: string; currentStatus: string; commitments: string[]; partyPromise?: string }
> = {
  kisan: {
    title: "Agriculture & Sharda Canal",
    currentStatus:
      "Lack of water in the Bighapur branch of Sharda Canal during sowing forces farmers to rely on costly private tubewells.",
    commitments: [
      "Timely desilting of canals and minors before sowing with water reaching tail-end villages",
      "Repair of faulty government tubewells and timely compensation for flood-damaged crops",
      "Vegetable collection centers and cold storage in Bighapur-Sumerpur",
    ],
    partyPromise: "Legal MSP guarantee on 23 crops & free irrigation electricity (SP Manifesto 2027).",
  },
  pashu: {
    title: "Stray Cattle Relief",
    currentStatus:
      "Crop damage from stray cattle and waterlogging in gaushalas during floods severely distress farmers.",
    commitments: [
      "Functional gaushalas on elevated land in every Nyaya Panchayat with fodder, water & vet care",
      "Simplified compensation for crop damage and animal attacks",
      "Support for farmer groups on collective fencing",
    ],
  },
  yuva: {
    title: "Youth, Education & Sports",
    currentStatus:
      "Youth have to travel to Unnao, Lucknow, or Kanpur for coaching, libraries, and sports practice.",
    commitments: [
      "Completion of proposed stadiums in Sumerpur and Bighapur",
      "Sports grounds in major gram panchayats and block-level libraries",
      "Local skill training and employment fairs",
    ],
    partyPromise: "25 lakh government jobs in 5 years & ₹5,000 monthly youth allowance (SP Manifesto 2027).",
  },
  swasthya: {
    title: "Healthcare Upgrade",
    currentStatus:
      "Shortage of doctors, ultrasound, and anesthesia at Bighapur 100-bed hospital forces patients to travel 30 km.",
    commitments: [
      "Filling vacant doctor/staff posts and starting ultrasound & surgery services",
      "Trauma care in Bighapur and women doctors at every CHC",
      "Mobile health vans and regular camps for remote villages",
    ],
  },
  sadak: {
    title: "Roads & Bridges",
    currentStatus:
      "Closure of Gadhewa Ganga bridge and delays in Buxar bridge repair force a 25–60 km detour.",
    commitments: [
      "Fast-tracking Gadhewa bridge construction and Buxar bridge repair",
      "Paved roads to every village with transparent cost boards",
      "Better bus connectivity from Bighapur, Sumerpur & Bhagwant Nagar",
    ],
  },
  paryatan: {
    title: "Religious Tourism",
    currentStatus:
      "Maa Chandrika Devi Dham lacks reliable electricity and ghat facilities despite heavy devotee footfall.",
    commitments: [
      "Dedicated power feeder and solar lighting for the Dham",
      "Paved Ganga ghat steps, changing rooms for women & safety railings",
      "Pilgrim rest houses, parking, drinking water & fair health camps",
    ],
  },
};

export default function Vision2027Page() {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  return (
    <div>
      <PageHero
        breadcrumb={isEn ? "Vision 2027" : "विज़न 2027"}
        title={isEn ? "Water for Fields, Work for Youth, Dignity for Villages" : visionData.hero.title}
        subtitle={
          isEn
            ? "A vision born from Bhagwant Nagar’s real needs. Six commitments with public accountability."
            : visionData.hero.subtitle
        }
        image="/images/736493647_enhanced.jpg"
      />

      {/* Intro & Quick Anchor Jump */}
      <section className="bg-white py-10 border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <p className="text-ink-soft text-base sm:text-lg max-w-4xl leading-relaxed">
            {isEn
              ? "Bhagwant Nagar needs real work, not empty speeches. From timely canal water and doctors in hospitals to working bridges, safe crops, and playgrounds for youth, each commitment below pairs ground reality with a clear roadmap."
              : visionData.hero.intro}
          </p>

          <div className="flex flex-wrap gap-2.5">
            {visionData.pillars.map((pillar) => (
              <a
                key={pillar.id}
                href={`#${pillar.id}`}
                className="px-4 py-2 rounded-full bg-ivory hover:bg-cream border border-line hover:border-sp-red text-xs sm:text-sm font-semibold text-ink transition-colors"
              >
                {pillar.number}. {isEn && pillarsEn[pillar.id] ? pillarsEn[pillar.id].title : pillar.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 6 Vision Pillars */}
      <section className="surface-ivory py-14 space-y-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {visionData.pillars.map((pillar) => {
            const pEn = pillarsEn[pillar.id];
            return (
              <article
                key={pillar.id}
                id={pillar.id}
                className="scroll-mt-24 bg-white rounded-3xl border border-line shadow-sm p-6 sm:p-8 lg:p-10 space-y-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
                  <div>
                    <h2 className="font-serif text-2xl sm:text-3xl text-ink">
                      {isEn && pEn ? pEn.title : pillar.title}
                    </h2>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  {/* Current Status */}
                  <div className="lg:col-span-5 space-y-4">
                    <div className="p-5 rounded-2xl bg-cream/70 border border-sp-red/20 space-y-2">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-sp-crimson flex items-center gap-1.5">
                        <AlertTriangle className="w-4 h-4 text-sp-red" />
                        <span>{isEn ? "Current Status" : "आज की स्थिति"}</span>
                      </h3>
                      <p className="text-sm text-ink-soft leading-relaxed">
                        {isEn && pEn ? pEn.currentStatus : pillar.currentStatus}
                      </p>
                    </div>

                    {/* Hospital Staff Progress Bars */}
                    {pillar.statsTable && (
                      <div className="p-5 rounded-2xl bg-ivory border border-line space-y-4">
                        <h4 className="text-xs font-bold text-ink">
                          {isEn
                            ? "Bighapur 100-Bed Hospital (June 2026)"
                            : "बीघापुर 100 बेड अस्पताल (जून 2026 की स्थिति)"}
                        </h4>
                        {pillar.statsTable.map((row) => {
                          const pct = Math.round((row.posted / row.sanctioned) * 100);
                          return (
                            <div key={row.role} className="space-y-1">
                              <div className="flex justify-between text-xs font-medium">
                                <span className="text-ink">{row.role}</span>
                                <span className="text-sp-red font-semibold">
                                  {isEn
                                    ? `Posted: ${row.posted} / Sanctioned: ${row.sanctioned}`
                                    : `तैनात: ${row.posted} / स्वीकृत: ${row.sanctioned}`}
                                </span>
                              </div>
                              <div className="w-full h-2.5 bg-white rounded-full overflow-hidden border border-line">
                                <div
                                  className="h-full bg-sp-red rounded-full"
                                  style={{ width: `${pct}%` }}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Commitments */}
                  <div className="lg:col-span-7 space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-sp-green-dark">
                      {isEn ? "Our Commitments" : "हमारा संकल्प"}
                    </h3>
                    <ul className="space-y-3">
                      {(isEn && pEn ? pEn.commitments : pillar.commitments).map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-ink">
                          <CheckCircle2 className="w-5 h-5 text-sp-green shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {pillar.partyPromise && (
                      <div className="mt-4 p-4 rounded-xl bg-sp-green/10 border border-sp-green/30 text-sm text-ink">
                        <strong className="text-sp-green-dark">
                          {isEn ? "Party Promise:" : "पार्टी का वादा:"}
                        </strong>{" "}
                        {isEn && pEn?.partyPromise ? pEn.partyPromise : pillar.partyPromise}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Accountability Strip */}
      <section className="surface-tint py-14 border-t border-line">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <h2 className="font-serif text-3xl sm:text-4xl text-ink">
            {isEn ? "Not Just Promises, Public Accountability" : visionData.accountability.heading}
          </h2>
          <p className="text-ink-soft text-base max-w-2xl mx-auto">
            {isEn
              ? "Every six months, the progress on all six commitments will be published here openly: what was completed, what is pending, and why."
              : visionData.accountability.text}
          </p>
          <div className="pt-2">
            <Link
              href={visionData.accountability.ctaHref}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-sp-crimson hover:bg-sp-red text-white text-sm font-semibold shadow-md transition-colors"
            >
              <span>{isEn ? "Add Your Village Suggestion" : visionData.accountability.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
