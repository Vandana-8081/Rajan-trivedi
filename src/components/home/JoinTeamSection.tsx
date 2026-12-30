"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import SectionHeading from "@/components/home/SectionHeading";
import { Reveal } from "@/components/home/motion";

export default function JoinTeamSection() {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  return (
    <section className="surface-ivory py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] bg-white border border-line shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 p-7 sm:p-12">
            <SectionHeading
              title={isEn ? "Stronger Booths, Stronger Bhagwant Nagar" : "बूथ मज़बूत, तो भगवंत नगर मज़बूत"}
              description={
                isEn
                  ? "Politics changes when good people step forward. Manage a booth, connect with your neighborhood, or reach out to our team."
                  : "राजनीति तब बदलती है जब अच्छे लोग किनारे खड़े रहना छोड़ देते हैं। आप एक बूथ संभालिए, एक मोहल्ले से मिलिए, या हमारी टीम से संपर्क कीजिए।"
              }
            />

            <Reveal delay={120}>
              <ul className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {(isEn
                  ? ["Booth & Village Coordinators", "Farmer & Women Wings", "Digital Volunteers"]
                  : ["बूथ प्रहरी व गाँव समन्वयक", "किसान व महिला टोली", "डिजिटल साथी"]
                ).map((item) => (
                  <li key={item} className="flex items-center gap-2 text-xs font-semibold text-ink">
                    <CheckCircle2 className="w-4 h-4 text-sp-green shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3 mt-8">
                <Link
                  href="/team"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-sp-red hover:bg-sp-red-dark text-white text-sm font-semibold shadow-md transition-colors"
                >
                  {isEn ? "Join Now" : "सदस्यता फ़ॉर्म भरें"}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center px-6 py-3 rounded-full bg-ivory hover:bg-cream border border-line text-ink text-sm font-semibold transition-colors"
                >
                  {isEn ? "Contact Us" : "संपर्क करें"}
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5 min-h-[280px]">
            <img
              loading="lazy"
              src="/images/office-meeting-netaji.jpg"
              alt={isEn ? "Team meeting" : "टीम राजन त्रिवेदी बैठक"}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
