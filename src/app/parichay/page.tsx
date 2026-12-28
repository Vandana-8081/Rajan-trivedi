"use client";

import Link from "next/link";
import { Epilogue, Manrope, Noto_Sans_Devanagari } from "next/font/google";
import { ArrowRight, Bike, ExternalLink, GraduationCap, HeartPulse, Sprout, Users } from "lucide-react";
import { biographyData } from "@/data/biography";
import { campaignsData } from "@/data/campaigns";
import { homeData } from "@/data/home";
import { siteConfig } from "@/data/siteConfig";
import { visionData } from "@/data/vision2027";
import { campaignsEn } from "@/components/abhiyan/content";
import { useLanguage } from "@/context/LanguageContext";
import { Reveal } from "@/components/home/motion";
import { ImageReveal } from "./effects";

// Fonts used by the hero name and the timeline (Noto covers Hindi)
const displayFont = Epilogue({ subsets: ["latin"], adjustFontFallback: false });
const textFont = Manrope({ subsets: ["latin"], adjustFontFallback: false });
const hindiFont = Noto_Sans_Devanagari({ subsets: ["devanagari"], adjustFontFallback: false });
const display = `${displayFont.style.fontFamily}, ${hindiFont.style.fontFamily}, sans-serif`;
const text = `${textFont.style.fontFamily}, ${hindiFont.style.fontFamily}, sans-serif`;

const factsEn = [
  { label: "Name", value: "Rajan Trivedi" },
  { label: "Birthday", value: "6 June" },
  { label: "Native Village", value: "Village Sasan, Post Behta Bhawani, Tehsil Bighapur, Dist. Unnao" },
  { label: "Assembly", value: "166 Bhagwant Nagar" },
  { label: "Party", value: "Samajwadi Party" },
  { label: "Education", value: "University of Lucknow" },
];

const partyEn = [
  { title: "Netaji’s Legacy", description: "Inspired by the socialist tradition and footsteps of Shraddhey Mulayam Singh Yadav ji." },
  { title: "Shri Akhilesh Yadav’s Leadership", description: "Taking the National President’s rallies and messages live to every mobile in the region." },
  { title: "Shri Shivpal Singh Yadav’s Guidance", description: "Strengthening the organisation across Buxar Dham and Bhagwant Nagar." },
];

const activities = [
  {
    titleHi: "डिजिटल व जमीनी सक्रियता की शुरुआत",
    descHi: "सोशल मीडिया और क्षेत्रीय संवाद के माध्यम से समाजवादी पार्टी की नीतियों के प्रचार-प्रसार में सक्रिय भूमिका।",
    titleEn: "Start of Digital and Grassroots Activism",
    descEn: "Active role in spreading Samajwadi Party policies through social media and grassroots outreach.",
  },
  {
    titleHi: "क्षेत्रीय आधार, भगवंतनगर 166",
    descHi: "उन्नाव ज़िले की भगवंतनगर विधानसभा के ग्राम ससान और बेहटा भवानी को अपनी मुख्य राजनीतिक कर्मभूमि बनाया।",
    titleEn: "Regional Base in Bhagwant Nagar 166",
    descEn: "Established Bhagwant Nagar Assembly, including Village Sasan and Behta Bhawani in Unnao, as his primary political base.",
  },
  {
    titleHi: "शिवपाल सिंह यादव की यात्रा का आयोजन",
    descHi: "30 अक्टूबर को लखनऊ से माँ चंद्रिका देवी धाम, बक्सर तक भव्य स्वागत एवं दर्शन-पूजन कार्यक्रम का आयोजन।",
    titleEn: "Shivpal Singh Yadav’s Yatra",
    descEn: "Organized the grand welcome and darshan-pujan programme from Lucknow to Maa Chandrika Devi Dham, Buxar.",
  },
  {
    titleHi: "2027 मिशन और पीडीए अभियान",
    descHi: "#Rajan4Unnao अभियान के तहत 2027 विधानसभा चुनाव की तैयारियाँ तेज़ कीं और लोगों को मतदाता सूची के प्रति जागरूक किया।",
    titleEn: "Mission 2027 and PDA Campaign",
    descEn: "Accelerated preparations for the 2027 Assembly elections and voter list awareness under #Rajan4Unnao.",
  },
];

// Timeline date column, in the same order as `activities`
const periods = [
  { hi: "2020", en: "2020" },
  { hi: "आधार", en: "Base" },
  { hi: "2026", en: "2026" },
  { hi: "आज", en: "Today" },
];

// Photos for the three party cards, in order
const partyPhotos = ["/images/party/netaji.jpg", "/images/party/akhilesh.jpg", "/images/party/shivpal.jpg"];

// Same commitments as the Vision 2027 page
const priorities = [
  { id: "kisan", icon: Sprout, titleEn: "Agriculture & Sharda Canal", commitmentsEn: [
    "Timely desilting of canals and minors before sowing with water reaching tail-end villages",
    "Repair of faulty government tubewells and timely compensation for flood-damaged crops",
    "Vegetable collection centers and cold storage in Bighapur-Sumerpur",
  ] },
  { id: "yuva", icon: GraduationCap, titleEn: "Youth, Education & Sports", commitmentsEn: [
    "Completion of proposed stadiums in Sumerpur and Bighapur",
    "Sports grounds in major gram panchayats and block-level libraries",
    "Local skill training and employment fairs",
  ] },
  { id: "swasthya", icon: HeartPulse, titleEn: "Healthcare Upgrade", commitmentsEn: [
    "Filling vacant doctor/staff posts and starting ultrasound & surgery services",
    "Trauma care in Bighapur and women doctors at every CHC",
    "Mobile health vans and regular camps for remote villages",
  ] },
];

const wrap = "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8";
const lift = "h-full transition duration-300 hover:-translate-y-1 hover:shadow-xl motion-reduce:transform-none";

export default function ParichayPage() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const facts = isEn ? factsEn : biographyData.quickFacts;
  const party = isEn ? partyEn : biographyData.partyJourney;
  const handles = siteConfig.socialChannels.slice(0, 3);

  const [pranpatra, voters, yatra, paper] = ["pranpatra", "voter-list", "buxar-yatra", "paper-leak"].map((id) => {
    const item = campaignsData.campaigns.find((c) => c.id === id)!;
    const text = isEn ? campaignsEn[id] : item;
    return {
      tag: text.tag,
      date: text.date,
      title: text.title.replace(/^\d+\.\s*/, ""),
      summary: text.summary,
      image: item.image,
    };
  });

  return (
    <div className="bg-white overflow-x-clip">
      {/* 1. Hero */}
      <section className="bg-gradient-to-br from-cream via-ivory to-white">
        <div className={`${wrap} grid md:grid-cols-2 gap-10 lg:gap-16 items-center pt-10 pb-14 md:pt-12`}>
          <Reveal>
            <h1
              style={{
                fontFamily: display,
                lineHeight: isEn ? 1 : 1.25,
              }}
              className={`mt-4 font-black text-6xl sm:text-7xl lg:text-8xl text-[#1b1c1e] ${isEn ? "tracking-tighter" : ""}`}
            >
              {isEn ? "Rajan" : "राजन"}
              <span className="block text-sp-red-dark">{isEn ? "Trivedi" : "त्रिवेदी"}</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink">
              {isEn
                ? "Coming from Village Sasan in Unnao’s Bighapur tehsil, Rajan Trivedi is an active Samajwadi Party leader, serving the people under the leadership of Shri Akhilesh Yadav and the guidance of Shri Shivpal Singh Yadav."
                : homeData.intro.paragraphs[0]}
            </p>
          </Reveal>

          <Reveal delay={150} className="relative w-full max-w-md justify-self-center md:justify-self-end">
            {/* Offset green arch and dot patch frame the portrait */}
            <div aria-hidden className="absolute inset-0 translate-x-3 -translate-y-3 sm:translate-x-5 sm:-translate-y-5 rounded-t-[10rem] rounded-b-xl border-2 border-sp-green" />
            <div aria-hidden className="absolute -bottom-6 -left-4 sm:-left-8 h-32 w-32 bg-[radial-gradient(#e0262f_2px,transparent_2.5px)] [background-size:16px_16px]" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[10rem] rounded-b-xl bg-[radial-gradient(circle_at_50%_32%,#b8333f_0%,#7f1725_45%,#4a0a10_100%)] shadow-2xl shadow-ink/20">
              <img
                src="/images/rajan-trivedi-cutout.png"
                alt={isEn ? "Rajan Trivedi" : "राजन त्रिवेदी"}
                className="absolute inset-x-0 bottom-0 h-[94%] w-full object-contain object-bottom"
              />
              <div className="sp-split-rule absolute bottom-0" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Journey of Service */}
      <section className="surface-ivory py-14 sm:py-20">
        <div className={wrap}>
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-start">
            <Reveal>
              <h2 className="font-serif text-3xl sm:text-4xl text-ink">
                {isEn ? "Journey of Service" : "जनसेवा की यात्रा"}
              </h2>
              <div className="mt-6 space-y-5">
                {[
                  {
                    heading: isEn ? "Village & Roots" : biographyData.roots.heading,
                    body: isEn
                      ? "Rajan Trivedi belongs to Village Sasan (Post Behta Bhawani) in Bighapur tehsil of Unnao district. His politics and public dialogue began on this Baiswara soil, amid everyday challenges such as canal water, stray cattle, farming and healthcare."
                      : biographyData.roots.paragraphs[0],
                  },
                  {
                    heading: isEn ? "Education" : "शिक्षा",
                    body: isEn
                      ? "After early schooling in his village, he went on to the University of Lucknow, which has for decades been a leading centre of student politics and ideological debate in Uttar Pradesh."
                      : biographyData.ideology.intro,
                  },
                  {
                    heading: isEn ? "Ideology" : "विचारधारा",
                    body: isEn
                      ? "Rajan Trivedi regards Dr. Ram Manohar Lohia as an inspiration for socialism. Equality, education, farmers’ dignity and faith in the Constitution form the core of his public views."
                      : biographyData.ideology.body,
                  },
                ].map((block) => (
                  <div key={block.heading}>
                    <h3 className="text-lg font-bold text-sp-green-dark">{block.heading}</h3>
                    <p className="mt-1 leading-relaxed text-ink">{block.body}</p>
                  </div>
                ))}
              </div>
              <blockquote className="mt-6 rounded-lg border-l-4 border-sp-green bg-sp-green-dark p-6 text-white">
                <p className="text-left text-lg italic">
                  “{isEn ? "Today’s struggle is tomorrow’s identity." : biographyData.pullQuote.quote}”
                </p>
              </blockquote>
            </Reveal>

            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="space-y-3 sm:space-y-4 pt-8">
                <ImageReveal
                  src="/images/padyatra-campaign.jpg"
                  alt={isEn ? "Padyatra outreach campaign" : "पदयात्रा जनसंपर्क अभियान"}
                  className="aspect-square"
                />
                <Reveal className="grid h-28 sm:h-36 place-items-center rounded-xl bg-sp-red text-white">
                  <Users aria-hidden className="w-10 h-10" />
                </Reveal>
                <ImageReveal
                  src="/images/event-lamp-lighting.jpg"
                  alt={isEn ? "Lamp lighting at a cultural programme" : "सांस्कृतिक कार्यक्रम में दीप प्रज्वलन"}
                  className="aspect-[4/3]"
                />
              </div>
              <div className="space-y-3 sm:space-y-4">
                <ImageReveal
                  src="/images/akhilesh-yadav-office.jpg"
                  alt={isEn ? "With Shri Akhilesh Yadav" : "श्री अखिलेश यादव जी के साथ"}
                  className="aspect-[3/4]"
                  delay={150}
                />
                <Reveal delay={150} className="grid h-36 sm:h-52 place-items-center rounded-xl bg-sp-green-dark text-white">
                  <GraduationCap aria-hidden className="w-10 h-10" />
                </Reveal>
              </div>
            </div>
          </div>

          <Reveal>
            <dl className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-px overflow-hidden rounded-xl border border-line bg-line">
              {facts.map((fact) => (
                <div key={fact.label} className="bg-white p-5">
                  <dt className="text-xs text-muted">{fact.label}</dt>
                  <dd className="mt-1 font-semibold leading-snug text-ink">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <h3 className="mt-12 font-serif text-2xl text-ink">{isEn ? "In the Samajwadi Party" : "समाजवादी पार्टी में"}</h3>
          <ul className="mt-5 grid md:grid-cols-3 gap-5">
            {party.map((item, i) => (
              <li key={item.title}>
                <ImageReveal
                  src={partyPhotos[i]}
                  alt={item.title}
                  className="aspect-[4/3]"
                  imgClassName="object-top"
                  delay={i * 120}
                />
                <p className="mt-3 text-left font-bold text-ink">{item.title}</p>
                <p className="mt-1 text-sm text-ink-soft">{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. Vision & Priorities */}
      <section className="bg-white py-14 sm:py-20">
        <div className={wrap}>
          <Reveal className="text-center">
            <h2 className="font-serif text-3xl sm:text-5xl text-ink">
              {isEn ? "Vision & " : "विज़न और "}
              <span className="text-sp-green-dark">{isEn ? "Priorities" : "प्राथमिकताएँ"}</span>
            </h2>
            <p className="mt-3 !text-center text-ink-soft">
              {isEn
                ? "A vision born from Bhagwant Nagar’s real needs."
                : "भगवंत नगर की ज़रूरतों से निकला विज़न।"}
            </p>
          </Reveal>
          <div className="mt-10 grid md:grid-cols-3 gap-5">
            {priorities.map(({ id, icon: Icon, titleEn, commitmentsEn }, i) => {
              const pillar = visionData.pillars.find((p) => p.id === id)!;
              return (
                <Reveal key={id} delay={i * 120} className="h-full">
                  <article
                    className={`${lift} group flex flex-col rounded-2xl p-7 bg-gray-100 text-ink transition-all hover:bg-sp-red-dark hover:text-white hover:shadow-sp-red/30`}
                  >
                    <span className="grid w-12 h-12 place-items-center rounded-xl bg-white text-sp-green-dark transition-colors duration-300 group-hover:bg-white/20 group-hover:text-white">
                      <Icon aria-hidden className="w-6 h-6" />
                    </span>
                    <h3 className="mt-6 font-serif text-2xl">{isEn ? titleEn : pillar.title}</h3>
                    <p className="mt-4 text-sm leading-relaxed">
                      {isEn ? `${commitmentsEn.join(". ")}.` : `${pillar.commitments.join("। ")}।`}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Public Engagement */}
      <section className="surface-ivory py-14 sm:py-20">
        <div className={wrap}>
          <Reveal>
            <h2 className="text-center font-serif text-3xl sm:text-4xl text-ink">{isEn ? "Public Engagement" : "जनसंपर्क"}</h2>
          </Reveal>
          <div className="mt-10 grid lg:grid-cols-2 gap-4">
            <Reveal>
              <article className={`${lift} flex flex-col rounded-2xl bg-white p-6 sm:p-8`}>
                <p className="font-serif text-2xl text-sp-red">{pranpatra.date}</p>
                <h3 className="mt-2 font-serif text-2xl text-ink">{pranpatra.title}</h3>
                <p className="mt-3 text-sm text-ink-soft">{pranpatra.summary}</p>
                <ImageReveal src={pranpatra.image!} alt={pranpatra.title} className="mt-6 min-h-56 flex-1" />
              </article>
            </Reveal>

            <div className="grid sm:grid-cols-2 gap-4">
              <Reveal delay={120} className="sm:col-span-2">
                <article className={`${lift} rounded-2xl bg-sp-green-dark p-6 sm:p-8 text-white`}>
                  <p className="font-serif text-2xl">{voters.date}</p>
                  <h3 className="mt-2 font-serif text-2xl">{voters.title}</h3>
                  <p className="mt-3 text-sm">{voters.summary}</p>
                </article>
              </Reveal>
              {[yatra, paper].map((item, i) => (
                <Reveal key={item.title} delay={200 + i * 100}>
                  <article className={`${lift} rounded-2xl border-b-4 bg-white p-5 ${i ? "border-sp-green" : "border-sp-red"}`}>
                    <p className="text-left text-xs font-bold text-sp-crimson">{item.date}</p>
                    <h3 className="mt-2 font-serif text-xl text-ink">{item.title}</h3>
                    <p className="mt-2 text-sm text-ink-soft">{item.summary}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
          <div className="mt-8 text-center">
            <Link href="/abhiyan" className="inline-flex items-center gap-2 rounded-full bg-sp-red hover:bg-sp-red-dark px-6 py-3 text-sm font-semibold text-white">
              {isEn ? "Public Life" : "जनजीवन"}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Political Journey */}
      <section className="bg-[#f9f9fb] py-14 sm:py-24">
        <div className={wrap}>
          <Reveal className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <h2 style={{ fontFamily: display }} className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1b1c1e]">
              {isEn ? "The Political Journey" : "राजनीतिक यात्रा"}
            </h2>
            <span aria-hidden className="hidden md:block h-px flex-1 bg-line" />
            <p style={{ fontFamily: isEn ? undefined : text }} className="text-sm sm:text-base text-[#5b403d]">
              {isEn ? "From Activism to Public Outreach" : "सक्रियता से जनसंपर्क तक"}
            </p>
          </Reveal>

          <ol className="relative mt-10 sm:mt-14 space-y-8 sm:space-y-12 before:absolute before:bottom-0 before:left-[9px] before:top-3 before:w-0.5 before:bg-ink/10 md:before:hidden">
            <Bike aria-hidden strokeWidth={1} className="pointer-events-none absolute left-1/2 top-1/2 h-auto w-3/4 -translate-x-1/2 -translate-y-1/2 text-ink/[0.03]" />
            {activities.map((item, i) => {
              const latest = i === activities.length - 1;
              const title = isEn ? item.titleEn : item.titleHi;
              return (
                <li key={item.titleHi} className="relative">
                  <Reveal className="group relative pl-9 md:pl-0 md:grid md:grid-cols-[9rem_1.25rem_1fr] md:items-center md:gap-x-9">
                    <p
                      style={{ fontFamily: display }}
                      className={`text-left text-4xl md:text-5xl font-black leading-tight text-[#dedee1] transition-colors duration-300 ${
                        latest ? "group-hover:text-sp-green-dark" : "group-hover:text-sp-red-dark"
                      }`}
                    >
                      {isEn ? periods[i].en : periods[i].hi}
                    </p>
                    <span
                      aria-hidden
                      className={`absolute top-3 block rounded-full ring-[6px] md:static ${latest ? "left-0 h-5 w-5" : "left-0.5 h-4 w-4 md:justify-self-center"} ${
                        i % 2 ? "bg-sp-green-dark ring-sp-green/15" : "bg-sp-red-dark ring-sp-red/15"
                      }`}
                    />
                    <div
                      style={{ fontFamily: isEn ? undefined : text }}
                      className={`mt-2 md:mt-0 rounded-xl ${
                        latest ? "border border-line bg-white p-7 sm:p-10 shadow-xl shadow-ink/10" : "bg-[#f3f3f5] p-6 sm:p-8 transition-colors duration-300 group-hover:bg-[#e8e8ea]"
                      }`}
                    >
                      <h3 style={{ fontFamily: text }} className={`font-bold ${latest ? "text-xl sm:text-2xl text-sp-green-dark" : "text-lg text-[#1b1c1e]"}`}>
                        {title}
                      </h3>
                      <p className={`mt-2 leading-relaxed text-[#5b403d] ${latest ? "text-base" : "text-sm"}`}>
                        {isEn ? item.descEn : item.descHi}
                      </p>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>

          <div className="mt-14 border-t border-line pt-8">
            <h3 className="font-serif text-2xl text-ink">{isEn ? "Official Handles" : "आधिकारिक हैंडल"}</h3>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
              {handles.map((channel) => (
                <li key={channel.url}>
                  <a href={channel.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-sp-crimson hover:underline">
                    {channel.platform.split(" ")[0]} · {channel.handle}
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </li>
              ))}
            </ul>
            <Link href="/contact" className="mt-6 inline-flex items-center gap-2 rounded-full bg-sp-green-dark hover:bg-sp-green px-6 py-3 text-sm font-semibold text-white">
              {isEn ? "Contact" : "संपर्क"}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
