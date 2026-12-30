"use client";

import { useEffect, useRef, useState, type ChangeEvent, type ReactNode } from "react";
import {
  AlertCircle,
  Award,
  Check,
  Download,
  GraduationCap,
  ImagePlus,
  RefreshCw,
  RotateCcw,
  Share2,
  Sparkles,
  Trash2,
  Trophy,
  X,
  ZoomIn,
} from "lucide-react";
import { useLanguage, type Lang } from "@/context/LanguageContext";
import { ACHIEVEMENT_EN, SAMMAN_CATEGORIES, type SammanCategory } from "@/data/samman";
import {
  SAMMAN_CARD_H,
  SAMMAN_CARD_W,
  SAMMAN_LEADER_PHOTO,
  drawSammanCard,
} from "@/components/samman/drawSammanCard";

const iconMap = {
  graduation: GraduationCap,
  award: Award,
  trophy: Trophy,
  sparkles: Sparkles,
};

const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10 MB
const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

function useLoadedImage(src: string | null) {
  const [img, setImg] = useState<HTMLImageElement | null>(null);

  useEffect(() => {
    setImg(null);
    if (!src) return;
    let active = true;
    const next = new Image();
    next.onload = () => {
      if (active) setImg(next);
    };
    next.onerror = () => {
      if (active) setImg(null);
    };
    next.src = src;
    return () => {
      active = false;
    };
  }, [src]);

  return img;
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

export default function SammanMaker({ forcedLang }: { forcedLang?: Lang }) {
  const { lang, setLang } = useLanguage();
  const isEn = (forcedLang ?? lang) === "en";
  const t = (hi: string, en: string) => (isEn ? en : hi);

  useEffect(() => {
    if (forcedLang && forcedLang !== lang) {
      setLang(forcedLang);
    }
  }, [forcedLang, lang, setLang]);

  const [category, setCategory] = useState<SammanCategory>(SAMMAN_CATEGORIES[0]);
  const [name, setName] = useState("");
  const [guardianOrOrg, setGuardianOrOrg] = useState("");
  const [village, setVillage] = useState("");
  const [achievement, setAchievement] = useState(SAMMAN_CATEGORIES[0].suggestions[0]);
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [photoZoom, setPhotoZoom] = useState(1);
  const [photoOffsetX, setPhotoOffsetX] = useState(0);
  const [photoOffsetY, setPhotoOffsetY] = useState(0);

  const [formError, setFormError] = useState<string | null>(null);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [fullUrl, setFullUrl] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const leaderImg = useLoadedImage(SAMMAN_LEADER_PHOTO);
  const achieverImg = useLoadedImage(photoUrl);

  useEffect(() => {
    return () => {
      if (photoUrl) URL.revokeObjectURL(photoUrl);
    };
  }, [photoUrl]);

  useEffect(() => {
    if (!fullUrl) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setFullUrl(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [fullUrl]);

  // Listed options are stored in Hindi and shown in the chosen language; typed text is kept as is
  const achievementText = isEn ? (ACHIEVEMENT_EN[achievement] ?? achievement) : achievement;

  // Live canvas render + font wait
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let active = true;
    const sans = getComputedStyle(canvas).fontFamily || "sans-serif";
    const serif = (canvas.parentElement && getComputedStyle(canvas.parentElement).fontFamily) || "serif";

    const render = () => {
      if (!active) return;
      drawSammanCard(ctx, {
        category,
        name,
        guardianOrOrg,
        village,
        achievement: achievementText,
        isEn,
        achieverImg,
        leaderImg,
        photoZoom,
        photoOffsetX,
        photoOffsetY,
        serif,
        sans,
      });
    };

    render();

    const sample = `★ युवा गौरव सम्मान पत्र ★ ${category.titleHi} ${category.quoteHi} ${name} ${village} ${achievement} राजन त्रिवेदी शुभेच्छु`;
    Promise.all([
      document.fonts.ready,
      document.fonts.load(`700 60px ${serif}`, sample),
      document.fonts.load(`600 28px ${sans}`, sample),
    ])
      .then(render)
      .catch(() => {});

    return () => {
      active = false;
    };
  }, [
    category,
    name,
    guardianOrOrg,
    village,
    achievementText,
    isEn,
    achieverImg,
    leaderImg,
    photoZoom,
    photoOffsetX,
    photoOffsetY,
  ]);

  const isCustom = !category.suggestions.includes(achievement);

  const handleCategoryChange = (next: SammanCategory) => {
    setCategory(next);
    const wasDefaultChip = SAMMAN_CATEGORIES.some((c) => c.suggestions.includes(achievement));
    if (!achievement.trim() || wasDefaultChip) {
      setAchievement(next.suggestions[0]);
    }
    setFormError(null);
  };

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    setPhotoError(null);
    const file = e.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_TYPES.has(file.type)) {
      setPhotoError(
        t(
          "केवल JPG, PNG या WebP फ़ोटो ही अपलोड करें।",
          "Please upload only a JPG, PNG, or WebP image.",
        ),
      );
      e.target.value = "";
      return;
    }

    if (file.size > MAX_FILE_BYTES) {
      setPhotoError(
        t(
          "फ़ोटो का आकार 10 MB से अधिक नहीं होना चाहिए।",
          "Photo size must not exceed 10 MB.",
        ),
      );
      e.target.value = "";
      return;
    }

    if (photoUrl) URL.revokeObjectURL(photoUrl);
    setPhotoUrl(URL.createObjectURL(file));
    setPhotoZoom(1);
    setPhotoOffsetX(0);
    setPhotoOffsetY(0);
  };

  const removePhoto = () => {
    if (photoUrl) URL.revokeObjectURL(photoUrl);
    setPhotoUrl(null);
    setPhotoZoom(1);
    setPhotoOffsetX(0);
    setPhotoOffsetY(0);
    setPhotoError(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const validate = (): boolean => {
    if (name.trim().length < 2) {
      setFormError(
        t("कृपया सम्मान पाने वाले का नाम लिखें।", "Please enter the achiever's name."),
      );
      return false;
    }
    if (village.trim().length < 2) {
      setFormError(
        t("कृपया गाँव या क्षेत्र का नाम लिखें।", "Please enter the village or area name."),
      );
      return false;
    }
    if (achievement.trim().length < 3) {
      setFormError(
        t("कृपया उपलब्धि चुनें या लिखें।", "Please select or enter an achievement."),
      );
      return false;
    }
    setFormError(null);
    return true;
  };

  const exportPngBlob = async (): Promise<Blob | null> => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    try {
      await document.fonts.ready;
      return await new Promise<Blob | null>((resolve) =>
        canvas.toBlob((blob) => resolve(blob), "image/png", 1),
      );
    } catch {
      return null;
    }
  };

  const triggerDownload = (blob: Blob) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const safeName = (name.trim() || "samman").replace(/[^a-zA-Z0-9\u0900-\u097F_-]+/g, "-");
    a.href = url;
    a.download = `yuva-gaurav-samman-${safeName}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  };

  const handleDownload = async () => {
    setStatusMsg(null);
    if (!validate()) return;
    setBusy(true);
    try {
      const blob = await exportPngBlob();
      if (!blob) {
        setFormError(
          t("कार्ड डाउनलोड करने में त्रुटि हुई। कृपया पुनः प्रयास करें।", "Could not export the card. Please try again."),
        );
        return;
      }
      triggerDownload(blob);
      setStatusMsg(t("HD कार्ड डाउनलोड हो गया है।", "HD card downloaded successfully."));
    } finally {
      setBusy(false);
    }
  };

  const handleShare = async () => {
    setStatusMsg(null);
    if (!validate()) return;
    setBusy(true);
    try {
      const pageUrl = typeof window !== "undefined" ? window.location.href : "";
      const shareText = t(
        `${name.trim()} को ${achievement.trim()} की शानदार सफलता पर\nराजन त्रिवेदी जी की ओर से हार्दिक बधाई एवं शुभकामनाएं।\nआप भी अपना युवा गौरव सम्मान कार्ड बनाएं।\n${pageUrl}`,
        `So proud of ${name.trim()}! Heartiest congratulations from Rajan Trivedi.\n${achievementText.trim()}\nCreate your own Yuva Gaurav Samman card.\n${pageUrl}`,
      );

      const blob = await exportPngBlob();
      if (blob && typeof navigator !== "undefined" && "share" in navigator) {
        const file = new File([blob], "yuva-gaurav-samman.png", { type: "image/png" });
        const canShareFile =
          typeof navigator.canShare === "function" && navigator.canShare({ files: [file] });

        if (canShareFile) {
          try {
            await navigator.share({
              title: t("युवा गौरव सम्मान", "Yuva Gaurav Samman"),
              text: shareText,
              files: [file],
            });
            setStatusMsg(t("कार्ड सफलतापूर्वक शेयर किया गया।", "Card shared successfully."));
            return;
          } catch (err) {
            if (err instanceof Error && err.name === "AbortError") {
              return;
            }
          }
        }
      }

      // Fallback: download PNG and open WhatsApp text share
      if (blob) triggerDownload(blob);
      const waUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");
      setStatusMsg(
        t(
          "कार्ड डाउनलोड हो गया है और WhatsApp शेयर खुल गया है।",
          "Card downloaded and WhatsApp share opened.",
        ),
      );
    } finally {
      setBusy(false);
    }
  };

  const handleReset = () => {
    setCategory(SAMMAN_CATEGORIES[0]);
    setName("");
    setGuardianOrOrg("");
    setVillage("");
    setAchievement(SAMMAN_CATEGORIES[0].suggestions[0]);
    removePhoto();
    setFormError(null);
    setStatusMsg(null);
  };

  return (
    <div>
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.6fr_1fr] lg:items-start lg:px-8 lg:py-14">
        <div className="min-w-0 space-y-6">
          <Step number={1} title={t("सम्मान श्रेणी चुनें", "What are we celebrating?")} hint={t("4 विशेष डिज़ाइन", "Pick the kind of achievement")}>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {SAMMAN_CATEGORIES.map((cat) => {
                const Icon = iconMap[cat.iconName];
                const active = cat.id === category.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    aria-pressed={active}
                    title={isEn ? cat.subtitleEn : cat.subtitleHi}
                    onClick={() => handleCategoryChange(cat)}
                    className={`relative flex flex-col justify-start rounded-xl border p-2.5 text-left transition-colors ${active ? "border-sp-red ring-1 ring-sp-red" : "border-line hover:border-sp-red"}`}
                  >
                    <span
                      className="flex h-16 items-center justify-center rounded-lg text-[#e9c46a]"
                      style={{ background: `linear-gradient(120deg, ${cat.theme.ribbonBg}, #1f0a0c)` }}
                    >
                      <Icon className="h-7 w-7" />
                    </span>
                    <span className="mt-2 block text-xs font-semibold leading-snug text-ink">
                      {isEn ? cat.titleEn : cat.titleHi}
                    </span>
                    {active && (
                      <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-sp-red text-white">
                        <Check className="h-3 w-3" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            <p className="mt-3 text-left text-xs text-muted">{isEn ? category.subtitleEn : category.subtitleHi}</p>
          </Step>

          <Step number={2} title={t("प्रतिभा का विवरण भरें", "Tell us about the achiever")} hint={t("ये जानकारी कार्ड पर दिखेगी", "Their name and village go on the card")}>
            <div className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="samman-name" className="block text-xs font-semibold text-[#292524] mb-1.5">
                    {t("प्रतिभा का नाम *", "Achiever's Name *")}
                  </label>
                  <input
                    id="samman-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (formError) setFormError(null);
                    }}
                    maxLength={60}
                    placeholder={t("उदा. आलोक सिंह / प्रिया यादव", "e.g. Alok Singh / Priya Yadav")}
                    className="w-full px-4 py-2.5 rounded-xl border border-line bg-[#FFFAF2]/50 text-sm text-[#292524] focus:outline-none focus:border-[#D9232D]"
                  />
                </div>

                <div>
                  <label htmlFor="samman-village" className="block text-xs font-semibold text-[#292524] mb-1.5">
                    {t("गाँव / क्षेत्र *", "Village / Area *")}
                  </label>
                  <input
                    id="samman-village"
                    type="text"
                    value={village}
                    onChange={(e) => {
                      setVillage(e.target.value);
                      if (formError) setFormError(null);
                    }}
                    maxLength={60}
                    placeholder={t("उदा. ग्राम ससान, बीघापुर", "e.g. Village Sasan, Bighapur")}
                    className="w-full px-4 py-2.5 rounded-xl border border-line bg-[#FFFAF2]/50 text-sm text-[#292524] focus:outline-none focus:border-[#D9232D]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="samman-guardian" className="block text-xs font-semibold text-[#292524] mb-1.5">
                  {t(
                    "पिता / विद्यालय / टीम का नाम (वैकल्पिक)",
                    "Father / School / Team Name (Optional)",
                  )}
                </label>
                <input
                  id="samman-guardian"
                  type="text"
                  value={guardianOrOrg}
                  onChange={(e) => setGuardianOrOrg(e.target.value)}
                  maxLength={70}
                  placeholder={t("उदा. सुपुत्र श्री रमेश सिंह / बीघापुर इंटर कॉलेज", "e.g. S/o Shri Ramesh Singh / Bighapur Inter College")}
                  className="w-full px-4 py-2.5 rounded-xl border border-line bg-[#FFFAF2]/50 text-sm text-[#292524] focus:outline-none focus:border-[#D9232D]"
                />
              </div>

              {/* Achievement Chips + Input */}
              <div className="space-y-2.5">
                <label htmlFor="samman-achievement" className="block text-xs font-semibold text-[#292524]">
                  {t("उपलब्धि चुनें या लिखें *", "Select or Enter Achievement *")}
                </label>

                <select
                  id="samman-achievement"
                  value={isCustom ? "" : achievement}
                  onChange={(e) => {
                    setAchievement(e.target.value);
                    if (formError) setFormError(null);
                  }}
                  className="w-full px-4 py-2.5 rounded-xl border border-line bg-[#FFFAF2]/50 text-sm text-[#292524] focus:outline-none focus:border-[#D9232D]"
                >
                  {category.suggestions.map((option) => (
                    <option key={option} value={option}>
                      {isEn ? ACHIEVEMENT_EN[option] : option}
                    </option>
                  ))}
                  <option value="">{t("अन्य (खुद लिखें)", "Other (type your own)")}</option>
                </select>

                {isCustom && (
                  <input
                    id="samman-achievement-custom"
                    aria-label={t("अपनी उपलब्धि लिखें", "Type your achievement")}
                    type="text"
                    value={achievement}
                    onChange={(e) => {
                      setAchievement(e.target.value);
                      if (formError) setFormError(null);
                    }}
                    maxLength={80}
                    placeholder={t("अपनी उपलब्धि यहाँ लिखें...", "Type custom achievement...")}
                    className="w-full px-4 py-2.5 rounded-xl border border-line bg-[#FFFAF2]/50 text-sm text-[#292524] focus:outline-none focus:border-[#D9232D]"
                  />
                )}
              </div>
            </div>
          </Step>

          <Step number={3} title={t("फ़ोटो जोड़ें", "Put a face to the pride")} hint="JPG, PNG, WebP · Max 10 MB">
            <div className="space-y-4">
              {photoError && (
                <div
                  role="alert"
                  className="p-3 rounded-xl bg-[#D9232D]/10 border border-[#D9232D]/30 text-xs text-[#D9232D] flex items-center gap-2"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{photoError}</span>
                </div>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handlePhotoUpload}
                className="hidden"
              />

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D9232D] hover:bg-[#b81b24] text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors"
                >
                  <ImagePlus className="w-4 h-4" />
                  <span>
                    {photoUrl
                      ? t("फ़ोटो बदलें", "Replace Photo")
                      : t("फ़ोटो अपलोड करें", "Upload Photo")}
                  </span>
                </button>

                {photoUrl && (
                  <button
                    type="button"
                    onClick={removePhoto}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-ivory hover:bg-cream border border-line text-xs sm:text-sm font-semibold text-[#292524] transition-colors"
                  >
                    <Trash2 className="w-4 h-4 text-[#D9232D]" />
                    <span>{t("फ़ोटो हटाएँ", "Remove Photo")}</span>
                  </button>
                )}
              </div>

              {photoUrl && (
                <div className="pt-2 space-y-3 border-t border-line">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#292524] flex items-center gap-1.5">
                      <ZoomIn className="w-3.5 h-3.5 text-[#008C45]" />
                      <span>{t("ज़ूम और स्थिति समायोजित करें", "Adjust Zoom & Position")}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setPhotoZoom(1);
                        setPhotoOffsetX(0);
                        setPhotoOffsetY(0);
                      }}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#D9232D] hover:underline"
                    >
                      <RefreshCw className="w-3 h-3" />
                      <span>{t("सेंटर करें", "Center")}</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <label className="text-xs text-ink-soft space-y-1">
                      <span className="block font-medium">
                        {t("ज़ूम", "Zoom")} ({photoZoom.toFixed(1)}x)
                      </span>
                      <input
                        type="range"
                        min={0.8}
                        max={2.2}
                        step={0.05}
                        value={photoZoom}
                        onChange={(e) => setPhotoZoom(parseFloat(e.target.value))}
                        className="w-full accent-[#D9232D]"
                      />
                    </label>

                    <label className="text-xs text-ink-soft space-y-1">
                      <span className="block font-medium">{t("बाएँ-दाएँ", "Horizontal")}</span>
                      <input
                        type="range"
                        min={-50}
                        max={50}
                        step={1}
                        value={photoOffsetX}
                        onChange={(e) => setPhotoOffsetX(parseInt(e.target.value, 10))}
                        className="w-full accent-[#008C45]"
                      />
                    </label>

                    <label className="text-xs text-ink-soft space-y-1">
                      <span className="block font-medium">{t("ऊपर-नीचे", "Vertical")}</span>
                      <input
                        type="range"
                        min={-50}
                        max={50}
                        step={1}
                        value={photoOffsetY}
                        onChange={(e) => setPhotoOffsetY(parseInt(e.target.value, 10))}
                        className="w-full accent-[#008C45]"
                      />
                    </label>
                  </div>
                </div>
              )}
            </div>
          </Step>

          <Step number={4} title={t("कार्ड भेजें", "Share the good news")} hint={t("WhatsApp स्टेटस और Facebook के लिए तैयार", "Ready for WhatsApp status and Facebook")}>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                disabled={busy}
                onClick={handleShare}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-sp-green-dark px-6 py-3.5 text-sm font-semibold text-white hover:bg-sp-green disabled:opacity-60"
              >
                <Share2 className="h-4 w-4" />
                {t("WhatsApp पर भेजें", "Share on WhatsApp")}
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={handleDownload}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-ink px-6 py-3.5 text-sm font-semibold text-ink hover:border-sp-red hover:text-sp-red disabled:opacity-60"
              >
                <Download className="h-4 w-4" />
                {t("डाउनलोड करें", "Download")}
              </button>
            </div>
            {formError && (
              <p role="alert" className="mt-3 text-left text-sm text-sp-red">{formError}</p>
            )}
            {statusMsg && (
              <p role="status" className="mt-3 text-left text-sm text-sp-green-dark">{statusMsg}</p>
            )}
            <button
              type="button"
              onClick={handleReset}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-muted hover:text-sp-red"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {t("कार्ड रीसेट करें", "Reset card")}
            </button>
          </Step>
        </div>

        <aside className="order-first min-w-0 rounded-2xl bg-sp-crimson-deep p-4 shadow-xl lg:sticky lg:top-24 lg:order-none">
          <div className="mb-3 flex items-center justify-between gap-2 text-xs font-semibold text-white">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-sp-green" />
              {t("कार्ड की झलक", "Live preview")}
            </span>
            <span className="text-white/70">{isEn ? category.titleEn : category.titleHi}</span>
          </div>
          <button
            type="button"
            onClick={() => setFullUrl(canvasRef.current?.toDataURL("image/png") ?? null)}
            aria-label={t("पूरा कार्ड खोलें", "Open the full card")}
            className="block w-full cursor-zoom-in font-serif"
          >
            <canvas
              ref={canvasRef}
              width={SAMMAN_CARD_W}
              height={SAMMAN_CARD_H}
              className="block h-auto w-full rounded-lg font-sans"
            />
          </button>
          <p className="mt-3 !text-center text-xs text-white/70">
            {t("पूरा देखने के लिए कार्ड पर क्लिक करें", "Click the card to view it in full")}
          </p>
        </aside>
      </div>

      {fullUrl && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4"
          onClick={() => setFullUrl(null)}
        >
          <img src={fullUrl} alt={t("युवा गौरव सम्मान कार्ड", "Yuva Gaurav Samman card")} className="max-h-full max-w-full rounded-lg" />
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
