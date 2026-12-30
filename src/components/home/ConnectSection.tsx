"use client";

import Link from "next/link";
import { ArrowDownRight, ArrowRight, ArrowUpLeft, Flame, Flower2, Footprints, HeartHandshake, Megaphone, MessagesSquare, Users } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { LoopTrack, useLoop } from "@/components/home/loop";
import { Reveal } from "@/components/home/motion";

const cards = [
  {
    image: "/images/event-garland-welcome.jpg",
    icon: HeartHandshake,
    hi: ["सार्वजनिक सम्मान समारोह", "समारोह में पुष्पमालाओं के साथ साथियों और क्षेत्रवासियों का स्नेह और अभिनंदन।"],
    en: ["Public Felicitation", "Affection and a garland welcome from companions and local people at a function."],
  },
  {
    image: "/images/473591959_enhanced.jpg",
    icon: MessagesSquare,
    hi: ["जनसंपर्क एवं संवाद", "बस्ती में पहुँचकर महिलाओं, बुजुर्गों और परिवारों से सीधी मुलाक़ात।"],
    en: ["Public Outreach", "Meeting women, elders and families directly in their neighbourhood."],
  },
  {
    image: "/images/484146232_enhanced.jpg",
    icon: Flower2,
    hi: ["श्रद्धांजलि एवं स्मरण सभा", "स्मृति सभा में पुष्पांजलि अर्पित कर श्रद्धापूर्वक नमन।"],
    en: ["Tribute Meeting", "Offering flowers and paying respectful homage at a memorial gathering."],
  },
  {
    image: "/images/office-meeting-netaji.jpg",
    icon: Users,
    hi: ["संगठन बैठक", "कार्यकर्ताओं के साथ बैठकर संगठन और क्षेत्र के मुद्दों पर चर्चा।"],
    en: ["Organisation Meeting", "Sitting with party workers to discuss the organisation and local issues."],
  },
  {
    image: "/images/door-to-door-manifesto.jpg",
    icon: Megaphone,
    hi: ["घर-घर प्रणपत्र अभियान", "बुजुर्गों और परिवारों तक पार्टी की नीतियाँ और वादे पहुँचाना।"],
    en: ["Door-to-Door Manifesto", "Taking the party’s policies and promises to elders and families."],
  },
  {
    image: "/images/event-lamp-lighting.jpg",
    icon: Flame,
    hi: ["सांस्कृतिक आयोजन", "धार्मिक और सांस्कृतिक कार्यक्रम में दीप प्रज्वलन के साथ सहभागिता।"],
    en: ["Cultural Events", "Taking part in religious and cultural programmes with the lamp lighting."],
  },
  {
    image: "/images/padyatra-campaign.jpg",
    icon: Footprints,
    hi: ["पदयात्रा", "गली-मोहल्लों में कार्यकर्ताओं के साथ पैदल जनसंपर्क अभियान।"],
    en: ["Padyatra", "Outreach on foot with party workers through lanes and neighbourhoods."],
  },
];

const navButton =
  "flex h-11 w-11 items-center justify-center rounded-full bg-white/20 text-white transition-colors hover:bg-sp-red";

export default function ConnectSection() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const loop = useLoop(cards.length, 3500);
  const { move } = loop;

  return (
    <section className="relative bg-white pb-16 pt-14 sm:pt-20 lg:pb-24">
      {/* ऊपर का गहरा हिस्सा, पीछे हल्की फ़ोटो */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[72%] overflow-hidden bg-sp-crimson-deep">
        <img src="/images/481263908_enhanced.jpg" alt="Citizens at a public meeting" loading="lazy" className="h-full w-full object-cover opacity-20 grayscale" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="grid gap-6 border-b border-white/25 pb-10 lg:grid-cols-[1fr_1fr_auto] lg:items-end lg:gap-10">
          <div>
            <h2 className="text-left font-serif text-3xl font-bold !leading-[1.3] !text-white sm:text-5xl">
              {isEn ? "Connected to the people, committed to the area" : "जनता से जुड़ाव, क्षेत्र के विकास का संकल्प"}
            </h2>
          </div>
          <p className="leading-8 text-white/70">
            {isEn
              ? "From village outreach and party meetings to tributes and cultural programmes: staying among the people, listening to them and raising the questions of Bhagwant Nagar."
              : "गाँव के जनसंपर्क और संगठन बैठकों से लेकर श्रद्धांजलि सभा और सांस्कृतिक आयोजनों तक: लोगों के बीच रहना, उन्हें सुनना और भगवंत नगर के सवाल उठाना।"}
          </p>
          <div className="flex justify-end gap-3">
            <button type="button" onClick={() => move(-1)} aria-label={isEn ? "Previous" : "पिछला"} className={navButton}>
              <ArrowUpLeft className="h-4 w-4" />
            </button>
            <button type="button" onClick={() => move(1)} aria-label={isEn ? "Next" : "अगला"} className={navButton}>
              <ArrowDownRight className="h-4 w-4" />
            </button>
          </div>
        </Reveal>

        <LoopTrack
          items={cards}
          loop={loop}
          className="mt-10 [--gap:1.5rem] [--w:100%] md:[--w:calc((100%-1.5rem)/2)] xl:[--w:calc((100%-4.5rem)/3.15)]"
          render={(card) => {
            const [title, text] = card[lang];
            return (
              <Link href="/public-life" className="group flex h-full flex-col overflow-hidden rounded-xl bg-white shadow-lg">
                  <span className="relative flex flex-1 flex-col">
                    {/* hover पर लाल रंग ऊपर से नीचे उतरता है */}
                    <span aria-hidden="true" className="absolute inset-x-0 top-0 h-0 bg-sp-red transition-[height] duration-500 group-hover:h-full group-focus-visible:h-full motion-reduce:transition-none" />

                  <span className="relative block flex-1 px-7 pt-7 text-center">
                    <span className="block font-serif text-2xl font-bold leading-snug text-ink transition-colors duration-500 group-hover:text-white group-focus-visible:text-white">{title}</span>
                    <span className="mt-2 block text-sm leading-7 text-ink-soft transition-colors duration-500 group-hover:text-white group-focus-visible:text-white">{text}</span>
                  </span>

                  {/* ब्रश जैसा निशान और तीर वाला टैब */}
                  <span className="relative mt-1 flex h-20 items-end justify-center">
                    <svg aria-hidden="true" viewBox="0 0 370 90" preserveAspectRatio="none" className="absolute inset-0 h-full w-full text-ivory transition-colors duration-500 group-hover:text-white/15 group-focus-visible:text-white/15">
                      <path fill="currentColor" d="M14 90C60 46 150 14 250 16c46 1 88 12 120 28l-6 8 6 5-14 2 8 9C310 44 250 34 190 42 124 51 66 72 34 90l2-7Z" />
                    </svg>
                    <span className="relative flex h-16 w-24 items-start justify-center rounded-t-full bg-sp-crimson-deep pt-2 transition-colors group-hover:bg-sp-green-dark">
                      <span className="flex h-12 w-12 items-center justify-center rounded-[48%_52%_55%_45%] bg-white text-sp-red">
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </span>
                  </span>
                  </span>

                  <span className="relative block aspect-[5/4] overflow-hidden rounded-t-xl">
                    <img
                      src={card.image}
                      alt={title}
                      loading="lazy"
                      className="h-full w-full object-cover object-[50%_30%]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-12 flex scale-50 items-center justify-center rounded-xl bg-sp-red/50 text-white opacity-0 transition duration-500 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
                    >
                      <card.icon className="h-16 w-16" strokeWidth={1.5} />
                    </span>
                  </span>
                </Link>
            );
          }}
        />
      </div>
    </section>
  );
}
