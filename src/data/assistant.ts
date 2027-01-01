import { biographyData } from "@/data/biography";
import { siteConfig } from "@/data/siteConfig";

/** सहायक सिर्फ़ इसी जानकारी से जवाब देता है */
export const assistantFacts = JSON.stringify({
  leader: siteConfig.leaderName,
  party: siteConfig.party,
  biography: biographyData,
  socialChannels: siteConfig.socialChannels,
  officeAddress: siteConfig.campOffice.address,
  emergencyHelplines: siteConfig.emergencyHelplines,
  pages: {
    "/about": "परिचय / About",
    "/public-life": "जनजीवन / Public life",
    "/ideals": "हमारे आदर्श / Our ideals",
    "/media": "मीडिया",
    "/e-card": "शुभकामना कार्ड / Greeting card",
    "/team": "टीम से जुड़ें / Join the team",
    "/contact": "संपर्क / Contact",
  },
});

const facebook = siteConfig.socialChannels[0].url;

// API key न होने पर इन तय जवाबों से काम चलता है
const topics: { words: string[]; hi: string; en: string }[] = [
  {
    words: ["संपर्क", "फ़ोन", "फोन", "पता", "कार्यालय", "शिकायत", "contact", "phone", "office", "address", "complaint", "sampark"],
    hi: `कार्यालय का पता: ${siteConfig.campOffice.address}। संदेश भेजने के लिए Facebook पर लिखें: ${facebook}`,
    en: `Office: Village Sasan, Post Behta Bhawani, Tehsil Bighapur, Dist. Unnao. To send a message, write on Facebook: ${facebook}`,
  },
  {
    words: ["टीम", "जुड़", "स्वयंसेवक", "join", "volunteer", "team", "judna"],
    hi: "टीम से जुड़ने के लिए यह पेज देखें: /team",
    en: "To join the team, see: /team",
  },
  {
    words: ["शुभकामना", "कार्ड", "card", "greeting", "shubhkamna"],
    hi: "अपने नाम और फ़ोटो वाला शुभकामना कार्ड यहाँ बनाएँ: /e-card",
    en: "Make a greeting card with your name and photo here: /e-card",
  },
  {
    words: ["facebook", "instagram", "twitter", "social", "सोशल"],
    hi: `सोशल मीडिया: ${siteConfig.socialChannels.slice(0, 3).map((s) => s.url).join(" , ")}`,
    en: `Social media: ${siteConfig.socialChannels.slice(0, 3).map((s) => s.url).join(" , ")}`,
  },
  {
    words: ["राजन", "परिचय", "कौन", "rajan", "about", "who", "kaun", "parichay"],
    hi: "राजन त्रिवेदी समाजवादी पार्टी के नेता हैं। वे उन्नाव ज़िले के ग्राम ससान के निवासी हैं, और लखनऊ विश्वविद्यालय से जुड़े रहे हैं। विस्तार से: /about",
    en: "Rajan Trivedi is a Samajwadi Party leader from Sasan village in Unnao, associated with Lucknow University. More: /about",
  },
];

export function offlineAnswer(question: string, isEn: boolean) {
  const q = question.toLowerCase();
  // अंग्रेज़ी शब्द पूरे शब्द की शुरुआत से मिलें ("pul" किसी और शब्द के बीच में न पकड़े)
  const has = (word: string) => (/^[a-z]/.test(word) ? new RegExp(`\\b${word}`).test(q) : q.includes(word));
  const topic = topics.find((t) => t.words.some(has));
  if (topic) return isEn ? topic.en : topic.hi;
  return isEn
    ? "I don't have that information. Please see /about."
    : "इसकी जानकारी मेरे पास नहीं है। कृपया /about देखें।";
}
