"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Landmark, MapPin, Megaphone, MessageCircleMore, Users } from "lucide-react";
import { campaignsData } from "@/data/campaigns";
import { useLanguage } from "@/context/LanguageContext";
import { Reveal } from "@/components/home/motion";
import DetailDialog, { Detail } from "@/components/abhiyan/DetailDialog";
import { campaignsEn, routeStopsEn } from "@/components/abhiyan/content";

const wrap = "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8";
const heading = "text-left font-serif font-bold text-4xl sm:text-5xl lg:text-6xl !leading-[1.2] text-ink";
const body = "leading-8 text-ink-soft";

// पेज की हर फ़ोटो एक ही बार इस्तेमाल होती है
function Photo({ src, alt, caption, className, position = "object-[50%_30%]" }: { src: string; alt: string; caption?: string; className: string; position?: string }) {
  return (
    <Reveal className={`group relative overflow-hidden rounded-3xl bg-cream shadow-lg ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={`absolute inset-0 h-full w-full object-cover ${position} transition-transform duration-1000 group-hover:scale-[1.03] motion-reduce:transition-none`}
      />
      {caption && (
        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-5 pb-5 pt-20 text-xs font-semibold tracking-wide text-white/85">
          {caption}
        </span>
      )}
    </Reveal>
  );
}

export default function AbhiyanPage() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const t = (hi: string, en: string) => (isEn ? en : hi);
  const [detail, setDetail] = useState<Detail | null>(null);

  const area = t("भगवंत नगर", "Bhagwant Nagar");
  const lucknow = t("लखनऊ", "Lucknow");

  const campaign = (id: string, place?: string): Detail => {
    const item = campaignsData.campaigns.find((c) => c.id === id)!;
    const en = isEn ? campaignsEn[id] : undefined;
    const route = item.routeStops && (isEn ? routeStopsEn : item.routeStops);
    return {
      image: item.image,
      place,
      tag: en?.tag ?? item.tag,
      date: en?.date ?? item.date,
      lead: en?.lead ?? item.lead,
      title: en?.title ?? item.title.replace(/^\d+\.\s*/, ""),
      summary: en?.summary ?? item.summary,
      points: route ? route.map((stop) => `${stop.time} · ${stop.place}`) : en?.points ?? item.points,
      objective: en?.objective ?? item.objective,
      cta: item.cta && { href: item.cta.href, label: en?.ctaLabel ?? item.cta.label },
    };
  };

  const pranpatra = campaign("pranpatra", area);

  const pillars = [
    {
      icon: MessageCircleMore,
      color: "text-sp-red",
      title: t("सुनना", "Listen"),
      text: t("गाँव की चौपाल में लोगों से सीधी बातचीत और उनकी रोज़मर्रा की दिक़्क़तों को समझना।", "Talking directly with people at village chaupals and understanding their everyday difficulties."),
    },
    {
      icon: Megaphone,
      color: "text-sp-green-dark",
      title: t("आवाज़ उठाना", "Speak up"),
      text: t("किसान, नौजवान, महिला और वंचित परिवारों के सवालों को खुलकर सामने रखना।", "Openly raising the questions of farmers, youth, women and deprived families."),
    },
    {
      icon: Users,
      color: "text-sp-red-dark",
      title: t("जोड़ना", "Organise"),
      text: t("पीडीए और संविधान के संकल्प के साथ कार्यकर्ताओं को हर गाँव तक जोड़ना।", "Bringing workers together in every village around the PDA and the Constitution."),
    },
  ];

  const activities: { year: string; entry: Detail }[] = [
    { year: "2026", entry: campaign("voter-list", area) },
    { year: "2026", entry: campaign("buxar-yatra", t("माँ चंद्रिका देवी धाम, बक्सर", "Maa Chandrika Devi Dham, Buxar")) },
    { year: "2026", entry: campaign("paper-leak") },
    {
      year: "2024",
      entry: {
        tag: t("जनसंपर्क", "Public Connect"),
        date: t("20 मार्च 2024", "20 March 2024"),
        place: lucknow,
        title: t("बागेश्वर धाम सरकार का स्वागत", "Welcoming Bageshwar Dham Sarkar"),
        summary: t("लखनऊ आगमन पर बागेश्वर धाम सरकार का स्वागत-अभिनंदन।", "Welcome and greetings on Bageshwar Dham Sarkar’s arrival in Lucknow."),
      },
    },
    {
      year: "2024",
      entry: {
        tag: t("लोकसभा चुनाव 2024", "Lok Sabha 2024"),
        date: t("29 फ़रवरी 2024", "29 February 2024"),
        place: lucknow,
        title: t("श्री रविदास मेहरोत्रा के चुनाव कार्यालय का उद्घाटन", "Election Office Opening of Shri Ravidas Mehrotra"),
        summary: t("लखनऊ में चुनाव कार्यालय के उद्घाटन समारोह में सहभागिता।", "Took part in the opening of the campaign office in Lucknow."),
      },
    },
    { year: "2020–24", entry: campaign("loksabha-2024") },
  ];

  return (
    <div className="surface-ivory">
      {/* Hero */}
      <section className="relative flex min-h-[440px] items-end bg-sp-crimson-deep lg:min-h-[540px]">
        <img
          src="/images/chaupal-outreach.jpg"
          alt={t("गाँव की चौपाल और संवाद", "Village chaupal and dialogue")}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-[50%_35%]"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-sp-crimson-deep/90 via-sp-crimson-deep/55 to-sp-crimson-deep/10" />
        <div className={`${wrap} relative w-full pb-14 pt-24 text-white`}>
          <h1 className="font-serif text-5xl font-bold leading-[1.25] !text-white sm:text-7xl lg:text-8xl">
            {t("जनजीवन", "Public Life")}
          </h1>
          <p className="mt-4 text-left text-lg text-white/85 sm:text-xl">
            {t("जनता • मुद्दे • संघर्ष", "People • Issues • Struggle")}
          </p>
        </div>
        <div className="absolute inset-x-0 bottom-0 sp-split-rule" />
      </section>

      {/* Voices + collage */}
      <section className="py-14 lg:py-20">
        <div className={`${wrap} grid gap-10 lg:grid-cols-12 lg:items-start`}>
          <Reveal className="lg:col-span-5 lg:sticky lg:top-28">
            <h2 className={heading}>
              {t("गाँव की आवाज़ से", "From village voices")}
              <span className="block text-sp-green-dark">{t("जनता के हक़ तक", "to people’s rights")}</span>
            </h2>
            <div className="mt-7 h-px max-w-sm bg-line" />
            <p className={`${body} mt-6 max-w-lg`}>
              {t(
                "नहर में पानी, अस्पताल में डॉक्टर, टूटा गढ़ेवा पुल और युवाओं का रोज़गार: भगवंत नगर के ऐसे बुनियादी सवालों को लोगों के बीच जाकर सुनना और उठाना इस सार्वजनिक काम का अहम हिस्सा है।",
                "Water in the canals, doctors in the hospital, the broken Gadhewa bridge and jobs for the young: hearing and raising such basic questions of Bhagwant Nagar among the people is central to this public work.",
              )}
            </p>
          </Reveal>
          <div className="grid gap-3 lg:col-span-7 lg:gap-4 md:grid-cols-12">
            <Photo
              src="/images/473591959_enhanced.jpg"
              alt={t("बस्ती में लोगों से मुलाक़ात", "Meeting residents in the neighbourhood")}
              caption={t("स्थानीय लोगों से सीधा संवाद", "Direct dialogue with local people")}
              className="min-h-[310px] md:col-span-8 md:min-h-[500px]"
            />
            <div className="grid grid-cols-2 gap-3 lg:gap-4 md:col-span-4 md:grid-cols-1">
              <Photo src="/images/123143901_enhanced.jpg" alt={t("ग्रामीणों के साथ", "With villagers")} className="min-h-[200px]" />
              <Photo src="/images/473432230_enhanced.jpg" alt={t("जनसंपर्क के दौरान स्वागत", "A welcome during outreach")} className="min-h-[200px]" />
            </div>
          </div>
        </div>
      </section>

      {/* Three pillars */}
      <section className="border-y border-line bg-cream">
        <div className={`${wrap} grid divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0`}>
          {pillars.map(({ icon: Icon, color, title, text }, idx) => (
            <Reveal key={title} delay={idx * 100} className="px-5 py-7 text-center">
              <Icon className={`mx-auto h-12 w-12 ${color}`} strokeWidth={1.5} />
              <h3 className="mt-6 font-serif text-3xl font-bold text-ink">{title}</h3>
              <p className="mx-auto mt-3 max-w-sm !text-center text-sm leading-7 text-ink-soft">{text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Year feature */}
      <section className="py-14 lg:py-20">
        <div className={`${wrap} grid gap-8 lg:grid-cols-[.38fr_.62fr] lg:items-center`}>
          <Reveal>
            <p className="font-serif text-7xl font-bold leading-none text-sp-red lg:text-8xl">2026</p>
            <h2 className="mt-6 text-left font-serif text-3xl font-bold !leading-[1.3] text-ink md:text-4xl">{pranpatra.title}</h2>
            <p className={`${body} mt-4`}>{pranpatra.summary}</p>
            <ul className="mt-5 space-y-3">
              {pranpatra.points?.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm leading-7 text-ink">
                  <span aria-hidden="true" className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-sp-red" />
                  {point}
                </li>
              ))}
            </ul>
            {pranpatra.objective && (
              <p className="mt-5 border-l-4 border-sp-green pl-4 text-sm leading-7 text-ink">
                <strong className="block text-sp-green-dark">{t("उद्देश्य", "Objective")}</strong>
                {pranpatra.objective}
              </p>
            )}
          </Reveal>
          <Photo src="/images/door-to-door-manifesto.jpg" alt={pranpatra.title} className="min-h-[330px] md:min-h-[450px]" />
        </div>
      </section>

      {/* Journey to organisation */}
      <section className="bg-cream py-14 lg:py-20">
        <div className={`${wrap} grid gap-10 lg:grid-cols-12 lg:items-start`}>
          <Reveal className="lg:col-span-5 lg:sticky lg:top-28">
            <h2 className={heading}>
              {t("गाँव के सवालों से", "From village questions")}
              <span className="block text-sp-green-dark">{t("संगठन के काम तक", "to organisational work")}</span>
            </h2>
            <div className={`${body} mt-6 space-y-4`}>
              <p>
                {t(
                  "ग्राम ससान, बेहटा भवानी के राजन त्रिवेदी की राजनीति और जनसंवाद की शुरुआत बैसवारा की रोज़मर्रा की चुनौतियों के बीच से हुई।",
                  "Rajan Trivedi of Sasan village, Behta Bhawani, began his politics and public dialogue amid the everyday challenges of Baiswara.",
                )}
              </p>
              <p>
                {t(
                  "श्रद्धेय मुलायम सिंह यादव जी की समाजवादी परंपरा से प्रेरित होकर वे राष्ट्रीय अध्यक्ष श्री अखिलेश यादव जी के संदेश क्षेत्र तक पहुँचाने में सक्रिय हैं।",
                  "Inspired by the socialist tradition of Shri Mulayam Singh Yadav ji, he is active in taking National President Shri Akhilesh Yadav ji’s messages to the area.",
                )}
              </p>
              <p>
                {t(
                  "राष्ट्रीय महासचिव श्री शिवपाल सिंह यादव जी के मार्गदर्शन में बक्सर धाम व पूरे क्षेत्र में संगठन को मज़बूत करना उनके काम का हिस्सा है।",
                  "Under the guidance of National General Secretary Shri Shivpal Singh Yadav ji, strengthening the organisation around Buxar Dham and across the area is part of his work.",
                )}
              </p>
            </div>
            <div className="mt-8 flex gap-4 border-y border-line py-5">
              <Landmark className="mt-1 h-5 w-5 shrink-0 text-sp-red" />
              <div>
                <p className="text-left text-sm font-bold text-ink">{t("राजनीतिक जुड़ाव", "Political affiliation")}</p>
                <p className="mt-1 text-left text-sm text-ink-soft">{t("समाजवादी पार्टी · 166 भगवंत नगर, उन्नाव", "Samajwadi Party · 166 Bhagwant Nagar, Unnao")}</p>
              </div>
            </div>
          </Reveal>
          <div className="grid grid-cols-5 gap-3 lg:col-span-7 lg:gap-4">
            <Photo src="/images/office-meeting-netaji.jpg" alt={t("कार्यकर्ताओं के साथ बैठक", "Meeting with party workers")} className="col-span-5 min-h-[260px] md:min-h-[390px]" />
            <Photo src="/images/akhilesh-yadav-office.jpg" alt={t("श्री अखिलेश यादव जी के साथ", "With Shri Akhilesh Yadav")} className="col-span-3 min-h-[240px] md:min-h-[285px]" />
            <Photo src="/images/journey/slide-7.jpg" position="object-[80%_30%]" alt={t("श्री शिवपाल सिंह यादव जी के साथ", "With Shri Shivpal Singh Yadav")} className="col-span-2 min-h-[240px] md:min-h-[285px]" />
          </div>
        </div>
      </section>

      {/* Activity by year */}
      <section className="py-14 lg:py-20">
        <div className={wrap}>
          <Reveal className="grid gap-6 pb-10 lg:grid-cols-2 lg:items-end">
            <h2 className={heading}>
              {t("अभियान, यात्राएँ और", "Campaigns, yatras and")}
              <span className="block text-sp-red">{t("जनता के बीच मौजूदगी", "presence among people")}</span>
            </h2>
            <p className={`${body} text-sm`}>
              {t(
                "मतदाता जागरूकता से लेकर युवाओं के सवाल और चुनावी सहभागिता तक, सबसे नया पहले। विवरण देखने के लिए किसी भी पंक्ति पर क्लिक करें।",
                "From voter awareness to the concerns of the young and election participation, newest first. Select any row to see the details.",
              )}
            </p>
          </Reveal>
          <ul className="border-t border-line">
            {activities.map(({ year, entry }) => (
              <li key={entry.title} className="border-b border-line">
                <Reveal>
                  <button
                    type="button"
                    onClick={() => setDetail(entry)}
                    className="group grid w-full gap-2 py-8 text-left sm:grid-cols-[11rem_1fr_auto] sm:items-center sm:gap-6"
                  >
                    <span className="font-serif text-4xl font-bold text-sp-red">{year}</span>
                    <span>
                      <span className="block font-serif text-2xl font-bold leading-snug text-ink group-hover:text-sp-red-dark">{entry.title}</span>
                      <span className="mt-1 block text-xs font-semibold text-sp-green-dark">
                        {entry.date}
                        {entry.place && ` · ${entry.place}`}
                      </span>
                      <span className="mt-2 block text-sm leading-7 text-ink-soft">{entry.summary}</span>
                    </span>
                    <ArrowRight className="hidden h-5 w-5 text-muted transition-transform group-hover:translate-x-1 group-hover:text-sp-red sm:block" />
                  </button>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Closing card */}
      <section className="pb-14 lg:pb-20">
        <div className={wrap}>
          <div className="grid overflow-hidden rounded-3xl border border-line bg-cream shadow-lg lg:grid-cols-[1.4fr_1fr]">
            <Photo src="/images/padyatra-campaign.jpg" alt={t("पदयात्रा में कार्यकर्ताओं का जोश", "Workers on a foot march")} className="min-h-[300px] !rounded-none !shadow-none lg:min-h-[470px]" />
            <Reveal className="flex flex-col justify-center p-7 sm:p-10">
              <MapPin className="h-6 w-6 text-sp-green-dark" />
              <h2 className="mt-5 text-left font-serif text-3xl font-bold !leading-[1.3] text-ink sm:text-4xl">
                {t("गाँव से नौजवानों तक लगातार जनसंपर्क", "Steady contact, from villages to the young")}
              </h2>
              <p className={`${body} mt-5 text-sm`}>
                {t(
                  "नियमित स्थानीय संपर्क, लोगों से संवाद और हर समाज के बीच मौजूदगी इस सार्वजनिक जीवन के केंद्र में है।",
                  "Regular local contact, conversation with people and presence among every community are at the centre of this public life.",
                )}
              </p>
              <Link
                href="/media"
                className="mt-7 inline-flex items-center gap-3 self-start rounded-full border border-line bg-white px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-sp-red hover:text-sp-red"
              >
                {t("फ़ोटो गैलरी देखें", "View photo gallery")}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <DetailDialog detail={detail} onClose={() => setDetail(null)} />
    </div>
  );
}
