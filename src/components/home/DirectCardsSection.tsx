"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, Award, Download, IdCard, Image as ImageIcon, Mail, MapPin, MessageSquare, Users, type LucideIcon } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { useLanguage } from "@/context/LanguageContext";
import { Reveal } from "@/components/home/motion";

function DirectCard({
  preview,
  previewHeight,
  icon: Icon,
  title,
  text,
  chips,
  href,
  cta,
  second,
}: {
  preview: ReactNode;
  previewHeight: string;
  icon: LucideIcon;
  title: string;
  text: string;
  chips: [LucideIcon, string][];
  href: string;
  cta: string;
  second?: { href: string; label: string };
}) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-lg">
      {/* ऊपर: एक के पीछे एक रखे दो कार्ड */}
      <div className="bg-cream px-6 pb-8 pt-8 sm:px-8">
        <div className="relative">
          <div aria-hidden="true" className="absolute inset-0 translate-y-3 rotate-2 rounded-2xl bg-sp-crimson transition-transform duration-500 group-hover:rotate-3 motion-reduce:transition-none" />
          <div className={`relative ${previewHeight} -rotate-1 sm:h-64 overflow-hidden rounded-2xl bg-sp-crimson-deep text-white transition-transform duration-500 group-hover:rotate-0 motion-reduce:transition-none`}>
            {preview}
            <div aria-hidden="true" className="sp-split-rule absolute inset-x-0 bottom-0" />
          </div>
          <span className="absolute -bottom-5 left-0 flex h-14 w-14 items-center justify-center rounded-2xl bg-sp-red text-white shadow-lg">
            <Icon className="h-6 w-6" />
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col items-start p-6 sm:p-8">
        <h3 className="font-serif text-2xl text-ink sm:text-3xl">{title}</h3>
        <p className="mt-3 text-base leading-7 text-ink-soft">{text}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {chips.map(([ChipIcon, label]) => (
            <li key={label} className="inline-flex items-center gap-2 rounded-full bg-cream px-4 py-2 text-xs font-semibold text-ink">
              <ChipIcon className="h-4 w-4 text-sp-red" />
              {label}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap gap-3 pt-6">
          <Link href={href} className="inline-flex items-center gap-3 rounded-xl bg-sp-red px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-sp-red-dark">
            {cta}
            <ArrowRight className="h-4 w-4" />
          </Link>
          {second && (
            <Link href={second.href} className="inline-flex items-center gap-3 rounded-xl border border-sp-red px-6 py-3 text-sm font-bold text-sp-red transition-colors hover:bg-sp-red hover:text-white">
              {second.label}
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}

export default function DirectCardsSection() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const t = (hi: string, en: string) => (isEn ? en : hi);

  const details = [
    [t("विधानसभा क्षेत्र", "Constituency"), t(siteConfig.constituency, "166 Bhagwant Nagar Assembly, Unnao")],
    [t("पार्टी", "Party"), t(siteConfig.party, "Samajwadi Party")],
    [t("स्थान", "Location"), t("ग्राम ससान, बीघापुर, उन्नाव, उत्तर प्रदेश", "Sasan village, Bighapur, Unnao, Uttar Pradesh")],
  ];

  return (
    <section className="surface-ivory py-16 sm:py-20">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <Reveal className="h-full">
          <DirectCard
            icon={IdCard}
            previewHeight="h-[25rem]"
            title={t("शुभकामनाएँ और युवा सम्मान", "Greetings & Youth Honours")}
            text={t(
              "त्योहार पर अपने नाम से शुभकामना कार्ड बनाएँ, या अपने गाँव की प्रतिभा के लिए युवा गौरव सम्मान पत्र तैयार करके साझा करें।",
              "Send festival wishes in your own name, or honour a young achiever from your village with a Yuva Gaurav Samman card.",
            )}
            chips={[
              [ImageIcon, t("त्योहार और पर्व", "Festivals & days")],
              [Award, t("युवा गौरव सम्मान", "Yuva Gaurav Samman")],
              [Download, t("डाउनलोड करें या भेजें", "Download or share")],
            ]}
            href="/e-card"
            cta={t("ई-कार्ड बनाएँ", "Make e-Card")}
            second={{ href: "/e-card?tab=samman", label: t("सम्मान कार्ड", "Honour card") }}
            preview={
              <>
                <img
                  src="/images/rajan-trivedi-greeting.png"
                  alt={t(siteConfig.leaderName, "Rajan Trivedi")}
                  loading="lazy"
                  className="absolute inset-x-0 bottom-[10.25rem] h-[calc(100%-11rem)] w-full object-contain object-bottom sm:bottom-0 sm:left-auto sm:right-4 sm:h-[94%] sm:w-2/5"
                />
                <div className="relative flex h-full flex-col justify-end p-5 pb-12 pl-6 sm:w-3/5">
                  <p className="border-y border-white/20 py-3 text-left font-serif text-2xl sm:border-t-0 sm:pt-0">{t("शुभकामनाएँ", "Greetings")}</p>
                  <div className="mt-3 flex items-center gap-3 sm:pl-10">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-dashed border-white/40">
                      <ImageIcon className="h-4 w-4 text-white/70" />
                    </span>
                    <span className="leading-tight">
                      <span className="block text-sm font-bold">{t("आपका नाम", "Your Name")}</span>
                      <span className="block text-xs text-white/65">{t("आपका गाँव", "Your Village")}</span>
                    </span>
                  </div>
                </div>
              </>
            }
          />
        </Reveal>

        <Reveal className="h-full">
          <DirectCard
            icon={Mail}
            previewHeight="h-auto"
            title={t("सीधा संवाद और संपर्क", "Direct Connect & Contact")}
            text={t(
              "अपने क्षेत्र की समस्या, कार्यक्रम का निमंत्रण या गाँव की जानकारी सीधे टीम तक पहुँचाएँ।",
              "Share local issues, event invitations or your village details directly with the team.",
            )}
            chips={[
              [MessageSquare, t("संदेश भेजें", "Send message")],
              [Users, t("टीम से जुड़ें", "Join the team")],
              [MapPin, t("ससान, उन्नाव", "Sasan, Unnao")],
            ]}
            href="/contact"
            cta={t("अभी जुड़ें", "Connect now")}
            preview={
              <div className="p-5 pb-11 pl-6 sm:pb-5">
                <p className="border-b border-white/20 pb-3 text-left text-sm font-bold uppercase tracking-wide text-[#e9c46a]">
                  {t("भगवंत नगर 166 · संपर्क", "Bhagwant Nagar 166 · Connect")}
                </p>
                <dl className="mt-3 space-y-2">
                  {details.map(([label, value]) => (
                    <div key={label}>
                      <dt className="text-[11px] uppercase leading-4 tracking-wider text-white/55">{label}</dt>
                      <dd className="text-sm font-semibold leading-5">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            }
          />
        </Reveal>
      </div>
    </section>
  );
}
