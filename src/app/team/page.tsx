"use client";

import Link from "next/link";
import { useState, FormEvent } from "react";
import { CheckCircle2, AlertCircle, ChevronRight, Users } from "lucide-react";
import TeamShowcase from "@/components/team/TeamShowcase";
import { teamData } from "@/data/team";
import { useLanguage } from "@/context/LanguageContext";

export default function TeamPage() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [age, setAge] = useState("");
  const [area, setArea] = useState("");
  const [interest, setInterest] = useState("");
  const [message, setMessage] = useState("");

  const [error, setError] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const t = (hi: string, en: string) => (isEn ? en : hi);

  // value हिन्दी में ही रहती है, सिर्फ़ दिखने वाला नाम भाषा के साथ बदलता है
  const roleNamesEn: Record<string, string> = {
    "बूथ प्रहरी": "Booth Volunteer",
    "गाँव समन्वयक": "Village Coordinator",
    "डिजिटल साथी": "Digital Volunteer",
    "किसान व महिला प्रतिनिधि": "Farmer & Women Representative",
  };

  const inputClass =
    "w-full px-3.5 py-2.5 rounded-xl border border-line bg-ivory/40 text-sm focus:outline-none focus:border-sp-red";

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const valid = fullName.trim().length >= 3 && /^\d{10}$/.test(mobile) && area.trim() !== "";
    setError(!valid);
    if (!valid) return;

    setSubmittedRef(`TRT-2026-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  const resetForm = () => {
    setSubmittedRef(null);
    setFullName("");
    setMobile("");
    setAge("");
    setArea("");
    setInterest("");
    setMessage("");
  };

  return (
    <div>
      {/* Hero: फ़ोटो गैलरी जैसा बैनर */}
      <section className="relative overflow-hidden bg-sp-crimson-deep lg:h-[calc(100dvh-77px)] lg:min-h-[520px]">
        <div className="relative h-[52svh] min-h-[300px] lg:absolute lg:inset-y-0 lg:left-0 lg:h-auto lg:w-[66%]">
          <img
            src={teamData.hero.image}
            alt={isEn ? "With party workers" : "कार्यकर्ताओं के साथ"}
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover [object-position:40%_30%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-sp-crimson-deep via-transparent via-30% to-transparent lg:bg-gradient-to-l lg:via-transparent lg:via-20%" />
        </div>

        <div className="relative z-10 px-6 pb-8 pt-4 text-white sm:px-10 lg:absolute lg:inset-y-0 lg:right-[2%] lg:flex lg:w-[34%] lg:items-center lg:px-8">
          <div className="w-full">
            <h1 className="text-left font-serif text-3xl !leading-[1.3] !text-white sm:text-4xl lg:text-5xl">
              {isEn ? "Stronger Booths, Stronger Bhagwant Nagar" : teamData.hero.title}
            </h1>
            <p className="mt-4 !text-left leading-7 text-white/80">
              {isEn ? "Join Team Rajan Trivedi. Your village, your booth, your responsibility." : teamData.hero.subtitle}
            </p>
            <nav aria-label="Breadcrumb" className="mt-5 flex items-center gap-2 text-sm text-white/70">
              <Link href="/" className="hover:text-white">
                {isEn ? "Home" : "मुखपृष्ठ"}
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <span>{isEn ? "Join Team" : "टीम से जुड़ें"}</span>
            </nav>
          </div>
        </div>
      </section>
      <div aria-hidden="true" className="flex h-[5px]">
        <span className="flex-1 bg-sp-red" />
        <span className="flex-1 bg-sp-green" />
      </div>

      <TeamShowcase />

      {/* Registration Form */}
      <section id="register" className="surface-tint py-16 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl border border-line shadow-xl p-6 sm:p-10">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-line">
              <div className="w-11 h-11 rounded-full bg-sp-red/10 text-sp-red flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl text-ink">
                  {t("टीम राजन त्रिवेदी सदस्यता फ़ॉर्म", "Team Rajan Trivedi Membership Form")}
                </h2>
                <p className="text-xs text-muted">
                  {t("लाल निशान (*) वाले खाने भरना आवश्यक है", "Fields marked with (*) are required")}
                </p>
              </div>
            </div>

            {submittedRef ? (
              <div className="p-6 rounded-2xl bg-sp-green/10 border border-sp-green/30 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-sp-green mx-auto" />
                <h3 className="font-serif text-2xl text-ink">{t("पंजीकरण सफल!", "Registration successful!")}</h3>
                <p className="text-sm sm:text-base text-ink-soft">
                  {isEn ? (
                    <>
                      Thank you, <strong>{fullName}</strong>! You are registered. Your reference number is{" "}
                      <strong className="text-sp-crimson">{submittedRef}</strong>. The team will contact you soon.
                    </>
                  ) : (
                    <>
                      धन्यवाद, <strong>{fullName}</strong> जी! आपका पंजीकरण हो गया है। आपकी संदर्भ संख्या{" "}
                      <strong className="text-sp-crimson">{submittedRef}</strong> है। टीम जल्द आपसे संपर्क करेगी।
                    </>
                  )}
                </p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="mt-2 px-5 py-2 rounded-full bg-sp-crimson text-white text-xs font-semibold"
                >
                  {t("नया पंजीकरण करें", "Register another")}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {error && (
                  <div className="p-4 rounded-xl bg-sp-red/10 border border-sp-red/30 flex items-center gap-2.5 text-sm text-sp-red font-medium">
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    <span>{t("कुछ जानकारी अधूरी है। कृपया लाल निशान वाले खाने भरें।", "Some details are missing. Please fill in the fields marked in red.")}</span>
                  </div>
                )}

                <div>
                  <label htmlFor="team-name" className="block text-sm font-semibold text-ink mb-1">
                    {t("पूरा नाम", "Full Name")} <span className="text-sp-red">*</span>
                  </label>
                  <input
                    id="team-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    maxLength={60}
                    placeholder={t("अपना पूरा नाम लिखें", "Enter your full name")}
                    className={inputClass}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div className="sm:col-span-2">
                    <label htmlFor="team-mobile" className="block text-sm font-semibold text-ink mb-1">
                      {t("मोबाइल नंबर (10 अंक)", "Mobile Number (10 digits)")} <span className="text-sp-red">*</span>
                    </label>
                    <div className="flex items-center rounded-xl border border-line bg-ivory/40 focus-within:border-sp-red">
                      <span className="pl-3.5 text-sm text-muted">+91</span>
                      <input
                        id="team-mobile"
                        type="tel"
                        inputMode="numeric"
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))}
                        placeholder={t("10 अंकों का मोबाइल नंबर", "10-digit mobile number")}
                        className="min-w-0 flex-1 bg-transparent px-3 py-2.5 text-sm focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="team-age" className="block text-sm font-semibold text-ink mb-1">
                      {t("आयु वर्ग", "Age Group")}
                    </label>
                    <select id="team-age" value={age} onChange={(e) => setAge(e.target.value)} className={inputClass}>
                      <option value="">{t("चुनें", "Select")}</option>
                      {["18-25", "26-35", "36-50", "51-60", "60+"].map((g) => (
                        <option key={g} value={g}>
                          {g} {t("वर्ष", "years")}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="team-area" className="block text-sm font-semibold text-ink mb-1">
                    {t("गाँव या मोहल्ला", "Village or Locality")} <span className="text-sp-red">*</span>
                  </label>
                  <input
                    id="team-area"
                    type="text"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    maxLength={100}
                    placeholder={t("गाँव / मोहल्ले का नाम", "Name of village / locality")}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="team-interest" className="block text-sm font-semibold text-ink mb-1">
                    {t("किस भूमिका में जुड़ना चाहते हैं", "Which role would you like to join in")}
                  </label>
                  <select
                    id="team-interest"
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className={inputClass}
                  >
                    <option value="">{t("चुनें", "Select")}</option>
                    {teamData.roles.map((r) => (
                      <option key={r.title} value={r.title}>
                        {isEn ? roleNamesEn[r.title] ?? r.title : r.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="team-message" className="block text-sm font-semibold text-ink mb-1">
                    {t("गाँव की सबसे बड़ी समस्या (अधिकतम 300 अक्षर)", "Biggest problem in your village (max 300 characters)")}
                  </label>
                  <textarea
                    id="team-message"
                    rows={4}
                    maxLength={300}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t("अपने गाँव की मुख्य समस्या लिखें...", "Describe the main problem in your village...")}
                    className={inputClass}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-sp-red hover:bg-sp-red-dark text-white text-sm font-semibold shadow-md transition-colors"
                >
                  {t("मैं तैयार हूँ, मुझे जोड़ें", "I am ready, add me")}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
