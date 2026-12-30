"use client";

import Link from "next/link";
import { ArrowRight, Landmark, MapPin, Megaphone, MessageCircleMore, Users } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Reveal } from "@/components/home/motion";

const wrap = "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8";
const heading = "text-left font-serif text-3xl sm:text-4xl lg:text-[2.75rem] !leading-[1.4] text-ink";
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

export default function PublicLifePage() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const t = (hi: string, en: string) => (isEn ? en : hi);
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

  // Newest first
  const events = [
    {
      year: "2024",
      title: t("बागेश्वर धाम सरकार का स्वागत", "Welcoming Bageshwar Dham Sarkar"),
      text: t("20 मार्च 2024 को लखनऊ आगमन पर बागेश्वर धाम सरकार का स्वागत-अभिनंदन।", "Welcome and greetings on Bageshwar Dham Sarkar’s arrival in Lucknow on 20 March 2024."),
    },
    {
      year: "2024",
      title: t("चुनाव कार्यालय का उद्घाटन", "Election Office Opening"),
      text: t("29 फ़रवरी 2024 को लखनऊ में श्री रविदास मेहरोत्रा के चुनाव कार्यालय के उद्घाटन समारोह में सहभागिता।", "Took part in the opening of Shri Ravidas Mehrotra’s campaign office in Lucknow on 29 February 2024."),
    },
    {
      year: "2020–24",
      title: t("लोकतंत्र, संविधान और महिला सम्मान का संघर्ष", "Democracy, the Constitution and women’s dignity"),
      text: t("लोकसभा चुनाव 2024 में गठबंधन के समर्थन से लेकर महिला सुरक्षा व किसान न्याय के सत्याग्रह तक सक्रिय भूमिका।", "An active role, from supporting the alliance in the 2024 Lok Sabha election to satyagrahas for women’s safety and justice for farmers."),
    },
  ];

  return (
    <div className="surface-ivory">
      {/* Hero */}
      <section className="relative flex min-h-[440px] items-end bg-sp-crimson-deep lg:min-h-[540px]">
        <img
          src="/images/public-life-banner.jpg"
          alt={t("गाँव की चौपाल और संवाद", "Village chaupal and dialogue")}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-[50%_45%]"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-sp-crimson-deep/80 via-sp-crimson-deep/25 to-transparent" />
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
              {t("गाँव की आवाज़ से", "From village voices")}{" "}
              {t("जनता के हक़ तक", "to people’s rights")}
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
              src="/images/public-life-dialogue.jpg"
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
            <h2 className="mt-6 text-left font-serif text-3xl font-bold !leading-[1.3] text-ink md:text-4xl">{t("घर-घर जनसंपर्क अभियान", "Door-to-door outreach")}</h2>
            <p className={`${body} mt-4`}>
              {t(
                "साथियों के साथ गली-मोहल्ले में पहुँचकर लोगों से मुलाक़ात, उनके हाथ में पर्चे देना और बैठकर बात करना। पेड़ की छाँव में बेंच पर बैठे बुज़ुर्ग हों या पास खड़े नौजवान, हर किसी तक संदेश पहुँचाने की कोशिश।",
                "Visiting the neighbourhood with fellow workers, meeting people, handing them leaflets and stopping to talk. From an elder on a bench in the shade of a tree to the young people standing nearby, the effort is to reach everyone.",
              )}
            </p>
          </Reveal>
          <Photo src="/images/public-life-manifesto.jpg" alt={t("लोगों को पर्चे बाँटते हुए जनसंपर्क", "Handing out leaflets during door-to-door outreach")} className="aspect-[4/3]" />
        </div>
      </section>

      {/* Journey to organisation */}
      <section className="bg-cream py-14 lg:py-20">
        <div className={`${wrap} grid gap-10 lg:grid-cols-12 lg:items-start`}>
          <Reveal className="lg:col-span-5 lg:sticky lg:top-28">
            <h2 className={heading}>
              {t("गाँव के सवालों से", "From village questions")}{" "}
              {t("संगठन के काम तक", "to organisational work")}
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
            <Photo src="/images/office-meeting-netaji.jpg" alt={t("कार्यकर्ताओं के साथ बैठक", "Meeting with party workers")} className="col-span-5 aspect-[4/3] md:aspect-auto md:min-h-[390px]" />
            <Photo src="/images/akhilesh-yadav-office.jpg" alt={t("श्री अखिलेश यादव जी के साथ", "With Shri Akhilesh Yadav")} className="col-span-5 aspect-[823/1000] md:col-span-3 md:aspect-auto md:min-h-[285px]" />
            <Photo src="/images/journey/slide-7.jpg" position="object-center md:object-[80%_30%]" alt={t("श्री शिवपाल सिंह यादव जी के साथ", "With Shri Shivpal Singh Yadav")} className="col-span-5 aspect-[1000/892] md:col-span-2 md:aspect-auto md:min-h-[285px]" />
          </div>
        </div>
      </section>

      {/* Events by year */}
      <section className="py-14 lg:py-20">
        <div className={wrap}>
          <Reveal className="grid gap-5 pb-10 lg:grid-cols-2 lg:items-end lg:gap-16">
            <h2 className={`${heading} !text-sp-red`}>{t("जनसंपर्क और आयोजन", "Outreach and events")}</h2>
            <p className={body}>{t("स्वागत-अभिनंदन, चुनावी सहभागिता और जनसंघर्ष के कुछ पड़ाव।", "Moments of welcome, election participation and struggle.")}</p>
          </Reveal>
          <ul className="border-t border-line">
            {events.map((event) => (
              <li key={event.title} className="border-b border-line">
                <Reveal className="grid gap-3 py-8 sm:grid-cols-[11rem_1fr] sm:items-center sm:gap-6">
                  <p className="text-left font-serif text-4xl font-bold text-sp-red lg:text-5xl">{event.year}</p>
                  <div>
                    <h3 className="text-left font-serif text-2xl font-bold leading-snug text-ink">{event.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-ink-soft">{event.text}</p>
                  </div>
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

    </div>
  );
}
