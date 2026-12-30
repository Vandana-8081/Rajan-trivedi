"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Check, ChevronRight, Download, ImagePlus, Share2, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { CARD_H, CARD_W, LEADER_PHOTO, drawCard } from "./drawCard";
import { occasions, type Occasion } from "./occasions";
import SammanMaker from "@/components/samman/SammanMaker";

function useImage(src: string | null | undefined) {
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  useEffect(() => {
    setImg(null);
    if (!src) return;
    let active = true;
    const next = new Image();
    next.onload = () => active && setImg(next);
    next.src = src;
    return () => {
      active = false;
    };
  }, [src]);
  return img;
}

/** हर साल तय तारीख़ वाले अवसर में कितने दिन बाक़ी हैं */
function daysUntil([month, day]: [number, number]) {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let target = new Date(now.getFullYear(), month - 1, day);
  if (target < today) target = new Date(now.getFullYear() + 1, month - 1, day);
  return Math.round((target.getTime() - today.getTime()) / 86_400_000);
}

function Step({ number, title, hint, children }: { number: number; title: string; hint: string; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-7">
      <div className="mb-5 flex items-center gap-3 border-b border-line pb-4">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sp-crimson-deep text-sm font-bold text-white">
          {number}
        </span>
        <div>
          <h2 className="text-left font-serif text-xl font-bold text-ink">{title}</h2>
          <p className="text-left text-xs text-muted">{hint}</p>
        </div>
      </div>
      {children}
    </section>
  );
}

function FestivalCard() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const t = (hi: string, en: string) => (isEn ? en : hi);

  const [selected, setSelected] = useState<Occasion>(occasions[0]);
  const [today, setToday] = useState(false); // दिन-गिनती सिर्फ़ browser में, ताकि server से मेल न टूटे
  const [name, setName] = useState("");
  const [place, setPlace] = useState("");
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [fullUrl, setFullUrl] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const leader = useImage(LEADER_PHOTO);
  const sender = useImage(photoUrl);

  // सबसे नज़दीकी तय तारीख़ वाला त्योहार पहले से चुना रहे
  useEffect(() => {
    const next = occasions
      .filter((o) => o.date)
      .sort((a, b) => daysUntil(a.date!) - daysUntil(b.date!))[0];
    setSelected(next);
    setToday(true);
  }, []);

  useEffect(
    () => () => {
      if (photoUrl) URL.revokeObjectURL(photoUrl);
    },
    [photoUrl],
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    let active = true;
    const style = getComputedStyle(canvas);
    const sans = style.fontFamily;
    const serif = getComputedStyle(canvas.parentElement!).fontFamily;
    const draw = () =>
      active && drawCard(ctx, { occasion: selected, isEn, name, place, leader, sender, serif, sans });
    draw();
    // web font लोड होने के बाद दोबारा बनाएँ
    const sample = `${selected.titleHi} ${selected.msgHi} राजन त्रिवेदी ${name} ${place}`;
    Promise.all([
      document.fonts.load(`700 80px ${serif}`, sample),
      document.fonts.load(`500 32px ${sans}`, sample),
    ]).then(draw, draw);
    return () => {
      active = false;
    };
  }, [selected, isEn, name, place, leader, sender]);

  useEffect(() => {
    if (!fullUrl) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setFullUrl(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [fullUrl]);

  const makeFile = () =>
    new Promise<File | null>((resolve) =>
      canvasRef.current?.toBlob(
        (blob) => resolve(blob && new File([blob], `${selected.id}-ecard.png`, { type: "image/png" })),
        "image/png",
      ),
    );

  const save = (file: File) => {
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = file.name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const download = async () => {
    const file = await makeFile();
    if (file) save(file);
  };

  const share = async () => {
    setNote("");
    const file = await makeFile();
    if (!file) return;
    if (navigator.canShare?.({ files: [file] })) {
      // share sheet बंद करने पर error आता है, उसे अनदेखा करें
      await navigator.share({ files: [file] }).catch(() => {});
      return;
    }
    save(file);
    window.open("https://web.whatsapp.com/", "_blank", "noopener");
    setNote(t("कार्ड डाउनलोड हो गया है। WhatsApp में इसे जोड़कर भेजें।", "The card has been downloaded. Attach it in WhatsApp to send it."));
  };

  const inputClass =
    "w-full rounded-xl border border-line bg-ivory px-4 py-3 text-sm text-ink outline-none focus:border-sp-red";

  return (
    <div className="surface-ivory">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.6fr_1fr] lg:items-start lg:px-8 lg:py-14">
        <div className="space-y-6">
          <Step number={1} title={t("अवसर चुनें", "Choose an occasion")} hint={t("त्योहार और राष्ट्रीय पर्व", "Festivals and national days")}>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {occasions.map((o) => {
                const active = o.id === selected.id;
                const days = today && o.date ? daysUntil(o.date) : null;
                return (
                  <button
                    key={o.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelected(o)}
                    className={`relative rounded-xl border p-2.5 text-left transition-colors ${active ? "border-sp-red ring-1 ring-sp-red" : "border-line hover:border-sp-red"}`}
                  >
                    <span className="flex h-12 items-center justify-center rounded-lg text-[#e9c46a]" style={{ background: `linear-gradient(120deg, ${o.colors[0]}, ${o.colors[1]})` }}>
                      ◆
                    </span>
                    <span className="mt-2 block text-xs font-semibold leading-snug text-ink">{o[lang]}</span>
                    {days !== null && days <= 45 && (
                      <span className="mt-1.5 inline-block rounded-full bg-cream px-2 py-0.5 text-[10px] font-semibold text-sp-red">
                        {days === 0 ? t("आज", "Today") : t(`${days} दिन में`, `In ${days} days`)}
                      </span>
                    )}
                    {active && (
                      <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-sp-red text-white">
                        <Check className="h-3 w-3" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </Step>

          <Step number={2} title={t("अपना नाम और फ़ोटो जोड़ें", "Add your name and photo")} hint={t("कार्ड पर आपका नाम भेजने वाले के रूप में दिखेगा", "Your name appears on the card as the sender")}>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-xs font-semibold text-ink">
                {t("आपका नाम", "Your name")}
                <input value={name} onChange={(e) => setName(e.target.value)} maxLength={32} placeholder={t("जैसे: रमेश कुमार", "e.g. Ramesh Kumar")} className={`${inputClass} mt-1.5`} />
              </label>
              <label className="text-xs font-semibold text-ink">
                {t("गाँव / पद (वैकल्पिक)", "Village / role (optional)")}
                <input value={place} onChange={(e) => setPlace(e.target.value)} maxLength={36} placeholder={t("जैसे: ग्राम ससान", "e.g. Sasan village")} className={`${inputClass} mt-1.5`} />
              </label>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <span className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-dashed border-sp-red/40 bg-cream text-sp-red">
                {photoUrl ? <img src={photoUrl} alt="" className="h-full w-full object-cover" /> : <ImagePlus className="h-6 w-6" />}
              </span>
              <label className="cursor-pointer rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-ink hover:border-sp-red focus-within:border-sp-red">
                {t("अपनी फ़ोटो चुनें", "Choose your photo")}
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) setPhotoUrl(URL.createObjectURL(file));
                    e.target.value = "";
                  }}
                />
              </label>
              {photoUrl && (
                <button type="button" onClick={() => setPhotoUrl(null)} className="inline-flex items-center gap-1 text-xs font-semibold text-muted hover:text-sp-red">
                  <X className="h-3.5 w-3.5" />
                  {t("हटाएँ", "Remove")}
                </button>
              )}
            </div>
            <p className="mt-3 text-left text-xs text-muted">{t("वैकल्पिक। फ़ोटो आपके फ़ोन में ही रहती है, कहीं अपलोड नहीं होती।", "Optional. Your photo stays on your device and is not uploaded.")}</p>
          </Step>

          <Step number={3} title={t("कार्ड भेजें", "Send the card")} hint={t("WhatsApp स्टेटस और Facebook के लिए तैयार", "Ready for WhatsApp status and Facebook")}>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={share} className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-sp-green-dark px-6 py-3.5 text-sm font-semibold text-white hover:bg-sp-green">
                <Share2 className="h-4 w-4" />
                {t("WhatsApp पर भेजें", "Share on WhatsApp")}
              </button>
              <button type="button" onClick={download} className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-ink px-6 py-3.5 text-sm font-semibold text-ink hover:border-sp-red hover:text-sp-red">
                <Download className="h-4 w-4" />
                {t("डाउनलोड करें", "Download")}
              </button>
            </div>
            {note && <p role="status" className="mt-3 text-left text-sm text-sp-green-dark">{note}</p>}
          </Step>
        </div>

        <aside className="order-first rounded-2xl bg-sp-crimson-deep p-4 shadow-xl lg:sticky lg:top-24 lg:order-none">
          <div className="mb-3 flex items-center justify-between text-xs font-semibold text-white">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-sp-green" />
              {t("कार्ड की झलक", "Live preview")}
            </span>
            <span className="text-white/70">{selected[lang]}</span>
          </div>
          <button
            type="button"
            onClick={() => setFullUrl(canvasRef.current?.toDataURL("image/png") ?? null)}
            aria-label={t("पूरा कार्ड खोलें", "Open the full card")}
            className="block w-full cursor-zoom-in font-serif"
          >
            <canvas ref={canvasRef} width={CARD_W} height={CARD_H} className="h-auto w-full rounded-lg font-sans" />
          </button>
          <p className="mt-3 !text-center text-xs text-white/70">{t("पूरा देखने के लिए कार्ड पर क्लिक करें", "Click the card to view it in full")}</p>
        </aside>
      </div>

      {fullUrl && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4" onClick={() => setFullUrl(null)}>
          <img src={fullUrl} alt={isEn ? selected.titleEn : selected.titleHi} className="max-h-full max-w-full rounded-lg" />
          <button
            type="button"
            autoFocus
            onClick={() => setFullUrl(null)}
            aria-label={t("बंद करें", "Close")}
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-sp-red"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      )}
    </div>
  );
}

type Tab = "festival" | "samman";

export default function ECardPage() {
  const { lang } = useLanguage();
  const t = (hi: string, en: string) => (lang === "en" ? en : hi);
  const [tab, setTab] = useState<Tab>("festival");

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("tab") === "samman") setTab("samman");
  }, []);

  // पते में टैब भी रहे, ताकि साझा किया हुआ लिंक सीधे वहीं खुले
  const openTab = (next: Tab) => {
    setTab(next);
    const url = new URL(window.location.href);
    if (next === "samman") url.searchParams.set("tab", next);
    else url.searchParams.delete("tab");
    window.history.replaceState(null, "", url);
  };

  const tabs: [Tab, string][] = [
    ["festival", lang === "en" ? "Festivals & Days" : "त्योहार और पर्व"],
    ["samman", lang === "en" ? "Yuva Gaurav Samman" : "युवा गौरव सम्मान"],
  ];

  return (
    <div className="surface-ivory">

      <div className="mx-auto max-w-xl px-4 pt-8">
        <div className="grid grid-cols-2 gap-1 rounded-xl bg-cream p-1.5">
          {tabs.map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={tab === id}
              onClick={() => openTab(id)}
              className={`rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors ${tab === id ? "bg-sp-red text-white shadow-sm" : "text-ink hover:text-sp-red"}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <header className="mx-auto max-w-3xl px-4 pt-10 text-center">
            <h1 className="!text-center font-serif text-3xl font-bold !leading-[1.3] text-ink sm:text-5xl">
              {tab === "festival" ? t("अपने नाम से शुभकामनाएँ भेजें", "Send greetings in your name") : t("युवा गौरव सम्मान", "Yuva Gaurav Samman")}
            </h1>
            <p className="mt-4 !text-center text-ink-soft">
              {tab === "festival"
                ? t("अवसर चुनें, अपना नाम और फ़ोटो जोड़ें, और कार्ड डाउनलोड करें या साझा करें।", "Pick an occasion, add your name and photo, then download or share the card.")
                : t("अपने क्षेत्र की प्रतिभाओं की उपलब्धियों का सम्मान करें और उनका व्यक्तिगत बधाई कार्ड बनाएं।", "Has someone from your village made you proud? Celebrate them with a card of honour and share the joy.")}
            </p>
            <nav aria-label="Breadcrumb" className="mt-5 flex items-center justify-center gap-2 text-sm">
              <Link href="/" className="text-muted hover:text-sp-red">{t("होम", "Home")}</Link>
              <ChevronRight className="h-3.5 w-3.5 text-muted" />
              <span className="font-semibold text-sp-red">{t("ई-कार्ड", "E-Card")}</span>
            </nav>
      </header>

      {/* दोनों बने रहते हैं, ताकि टैब बदलने पर भरी हुई जानकारी न मिटे */}
      <div hidden={tab !== "festival"}>
        <FestivalCard />
      </div>
      <div hidden={tab !== "samman"}>
        <SammanMaker />
      </div>
    </div>
  );
}
