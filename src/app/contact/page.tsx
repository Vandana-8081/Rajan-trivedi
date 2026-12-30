"use client";

import { useState, FormEvent } from "react";
import { MapPin, Building2, CheckCircle2, AlertCircle, Send, Share2 } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { useLanguage } from "@/context/LanguageContext";

const enquiryOptions = [
  { value: "general", hi: "सामान्य पूछताछ", en: "General Enquiry" },
  { value: "public-issue", hi: "जनसमस्या", en: "Public Issue" },
  { value: "media", hi: "मीडिया पूछताछ", en: "Media Enquiry" },
  { value: "event", hi: "कार्यक्रम का निमंत्रण", en: "Event Invitation" },
  { value: "meeting", hi: "मुलाक़ात का अनुरोध", en: "Meeting Request" },
  { value: "other", hi: "अन्य", en: "Other" },
];

export default function ContactPage() {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [panchayat, setPanchayat] = useState("");
  const [enquiryType, setEnquiryType] = useState("general");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [website, setWebsite] = useState("");

  const mainSocials = siteConfig.socialChannels.filter((s) => s.note === "मुख्य लिंक");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (
      name.trim().length < 2 ||
      !/^\d{10}$/.test(phone.replace(/\D/g, "").slice(-10)) ||
      !subject.trim() ||
      message.trim().length < 10
    ) {
      setError(
        isEn
          ? "Please fill all required (*) fields with a valid 10-digit phone number and message."
          : "कृपया सभी आवश्यक (*) खाने भरें और कम से कम 10 अक्षरों का संदेश लिखें।"
      );
      return;
    }

    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          panchayat,
          enquiry: enquiryOptions.find((o) => o.value === enquiryType)?.en,
          subject,
          message,
          website,
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ref) throw new Error();
      setSubmittedRef(data.ref);
    } catch {
      setError(
        isEn
          ? "Your message could not be sent. Please try again later or reach us on social media."
          : "आपका संदेश भेजा नहीं जा सका। कुछ देर बाद फिर कोशिश करें या सोशल मीडिया पर संपर्क करें।"
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <div>
      <h1 className="sr-only">{isEn ? "Contact Rajan Trivedi" : "राजन त्रिवेदी से संपर्क करें"}</h1>
      {/* Full-width photo banner */}
      <section className="w-full bg-cream">
        <img
          src="/images/contact-team.jpg"
          alt={isEn ? "Rajan Trivedi with Samajwadi Party workers" : "समाजवादी पार्टी के कार्यकर्ताओं के साथ राजन त्रिवेदी"}
          width={2400}
          height={688}
          className="block w-full h-auto max-sm:aspect-[2/1] max-sm:object-cover max-sm:object-[40%_50%]"
        />
        <div className="sp-split-rule" />
      </section>

      <section className="surface-ivory py-14 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct & Official Contact */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <h2 className="font-serif text-3xl sm:text-4xl text-ink leading-tight">
                {isEn ? "Direct and official contact" : "सीधा और आधिकारिक संपर्क"}
              </h2>
              <p className="text-ink-soft text-sm sm:text-base pt-2 leading-relaxed">
                {isEn
                  ? "Use the contact channels below for public matters, programmes and formal communication."
                  : "जनहित के मुद्दों, कार्यक्रमों और औपचारिक संवाद के लिए नीचे दिए गए माध्यमों का उपयोग करें।"}
              </p>
            </div>

            <div className="space-y-4">
              <div className="bg-white rounded-2xl border border-line p-5 shadow-sm flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-cream text-sp-red flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-muted">
                    {isEn ? "Location" : "स्थान"}
                  </p>
                  <p className="text-sm font-medium text-ink mt-1 leading-relaxed">
                    {isEn
                      ? "Village Sasan, Post Behta Bhawani, Tehsil Bighapur, Dist. Unnao, Uttar Pradesh"
                      : siteConfig.campOffice.address}
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-line p-5 shadow-sm flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-sp-green/10 text-sp-green-dark flex items-center justify-center shrink-0">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-muted">
                    {isEn ? "Constituency" : "विधानसभा क्षेत्र"}
                  </p>
                  <p className="text-sm font-medium text-ink mt-1">
                    {isEn ? "166 Bhagwant Nagar Assembly, Unnao" : siteConfig.constituency}
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-line p-5 shadow-sm space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted">
                  <Share2 className="w-4 h-4 text-sp-red" />
                  <span>{isEn ? "Social Channels" : "सोशल मीडिया"}</span>
                </div>
                <div className="flex items-center gap-3">
                  {mainSocials.map((ch) => {
                    const name = ch.platform.split(" ")[0];
                    return (
                      <a
                        key={ch.url}
                        href={ch.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${name} (${ch.handle})`}
                        title={`${name} · ${ch.handle}`}
                        className="w-11 h-11 rounded-full bg-ivory hover:bg-sp-red border border-line hover:border-sp-red flex items-center justify-center text-ink hover:text-white transition-colors shadow-sm"
                      >
                        {name === "Facebook" && (
                          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                            <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.7V5c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1V11H7.8v3h2.6v8h3.1z" />
                          </svg>
                        )}
                        {name === "Instagram" && (
                          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current" strokeWidth="2" aria-hidden="true">
                            <rect x="2" y="2" width="20" height="20" rx="5" />
                            <circle cx="12" cy="12" r="4" />
                            <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
                          </svg>
                        )}
                        {name === "X" && (
                          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                            <path d="M18.244 2H21.5l-7.11 8.13L22.75 22h-6.54l-5.12-6.7L5.22 22H1.96l7.6-8.69L1.5 2h6.7l4.63 6.12L18.244 2zm-1.14 18h1.8L7.23 3.9H5.3L17.104 20z" />
                          </svg>
                        )}
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Send a Message Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl border border-line shadow-sm p-6 sm:p-8 lg:p-10">
              <h2 className="font-serif text-2xl sm:text-3xl text-ink mb-6">
                {isEn ? "Send a message" : "संदेश भेजें"}
              </h2>

              {submittedRef ? (
                <div className="p-6 rounded-2xl bg-sp-green/10 border border-sp-green/30 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-sp-green mx-auto" />
                  <h3 className="font-serif text-2xl text-ink">
                    {isEn ? "Message Received" : "आपका संदेश प्राप्त हो गया है"}
                  </h3>
                  <p className="text-sm text-ink-soft">
                    {isEn ? "Reference ID:" : "संदर्भ संख्या:"}{" "}
                    <strong className="text-sp-crimson">{submittedRef}</strong>
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRef(null);
                      setName("");
                      setPhone("");
                      setEmail("");
                      setPanchayat("");
                      setSubject("");
                      setMessage("");
                    }}
                    className="mt-2 inline-flex items-center gap-2 px-5 py-2 rounded-full bg-sp-red text-white text-xs font-semibold hover:bg-sp-red-dark transition-colors"
                  >
                    {isEn ? "Send another message" : "नया संदेश भेजें"}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {error && (
                    <div className="p-3.5 rounded-xl bg-sp-red/10 border border-sp-red/30 text-xs sm:text-sm text-sp-red flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-ink mb-1.5">
                        {isEn ? "Full Name *" : "पूरा नाम *"}
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={isEn ? "e.g. Rajesh Kumar" : "उदा. राजेश कुमार"}
                        className="w-full px-4 py-2.5 rounded-xl border border-line bg-ivory/40 text-sm text-ink focus:outline-none focus:border-sp-red"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-ink mb-1.5">
                        {isEn ? "Phone Number *" : "फ़ोन नंबर *"}
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-2.5 rounded-xl border border-line bg-ivory/40 text-sm text-ink focus:outline-none focus:border-sp-red"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-ink mb-1.5">
                        {isEn ? "Email Address (Optional)" : "ईमेल (वैकल्पिक)"}
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. name@example.com"
                        className="w-full px-4 py-2.5 rounded-xl border border-line bg-ivory/40 text-sm text-ink focus:outline-none focus:border-sp-red"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-ink mb-1.5">
                        {isEn ? "Village / Panchayat" : "गाँव / ग्राम पंचायत"}
                      </label>
                      <input
                        type="text"
                        value={panchayat}
                        onChange={(e) => setPanchayat(e.target.value)}
                        placeholder={isEn ? "e.g. Sasan / Bighapur" : "उदा. ससान / बीघापुर"}
                        className="w-full px-4 py-2.5 rounded-xl border border-line bg-ivory/40 text-sm text-ink focus:outline-none focus:border-sp-red"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-ink mb-1.5">
                        {isEn ? "Enquiry Type *" : "किस बारे में लिख रहे हैं *"}
                      </label>
                      <select
                        value={enquiryType}
                        onChange={(e) => setEnquiryType(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-line bg-ivory/40 text-sm text-ink focus:outline-none focus:border-sp-red"
                      >
                        {enquiryOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {isEn ? opt.en : opt.hi}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-ink mb-1.5">
                        {isEn ? "Subject *" : "विषय *"}
                      </label>
                      <input
                        type="text"
                        required
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder={isEn ? "e.g. Road repair / Public issue" : "उदा. सड़क मरम्मत / जनसमस्या"}
                        className="w-full px-4 py-2.5 rounded-xl border border-line bg-ivory/40 text-sm text-ink focus:outline-none focus:border-sp-red"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-ink mb-1.5">
                      {isEn ? "Message or Grievance Details *" : "अपना संदेश या समस्या लिखें *"}
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={
                        isEn
                          ? "Please describe the issue, village location, or topic you wish to bring to attention..."
                          : "कृपया अपनी समस्या, गाँव का स्थान या संदेश विस्तार से लिखें..."
                      }
                      className="w-full px-4 py-3 rounded-xl border border-line bg-ivory/40 text-sm text-ink focus:outline-none focus:border-sp-red"
                    />
                  </div>

                  {/* Hidden from people; catches bots */}
                  <input
                    type="text"
                    name="website"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="hidden"
                  />

                  <button
                    type="submit"
                    disabled={sending}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-sp-red hover:bg-sp-red-dark text-white text-sm font-semibold shadow-md transition-colors disabled:opacity-60"
                  >
                    <Send className="w-4 h-4" />
                    <span>{sending ? (isEn ? "Sending..." : "भेजा जा रहा है...") : isEn ? "Send message" : "संदेश भेजें"}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
