import { biographyData } from "@/data/biography";
import { siteConfig } from "@/data/siteConfig";
import { visionData } from "@/data/vision2027";

/** सहायक सिर्फ़ इसी जानकारी से जवाब देता है */
export const assistantFacts = JSON.stringify({
  leader: siteConfig.leaderName,
  party: siteConfig.party,
  constituency: siteConfig.constituency,
  biography: biographyData,
  vision2027: { intro: visionData.hero, pillars: visionData.pillars },
  socialChannels: siteConfig.socialChannels,
  officeAddress: siteConfig.campOffice.address,
  emergencyHelplines: siteConfig.emergencyHelplines,
  pages: {
    "/parichay": "परिचय / About",
    "/abhiyan": "जनजीवन / Public life",
    "/ideals": "हमारे आदर्श / Our ideals",
    "/vision-2027": "विज़न 2027",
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
    words: ["नहर", "किसान", "खेती", "सिंचाई", "canal", "farmer", "irrigation", "kisan", "nahar"],
    hi: "कृषि और शारदा नहर: बुआई से पहले नहर की सफ़ाई और टेल तक पानी, खराब नलकूपों की मरम्मत, और बीघापुर-सुमेरपुर में कोल्ड स्टोरेज का संकल्प। पूरा विज़न: /vision-2027",
    en: "Agriculture and the Sharda canal: timely canal cleaning with water up to the tail end, repair of state tube wells, and cold storage in Bighapur-Sumerpur. Full vision: /vision-2027",
  },
  {
    words: ["अस्पताल", "डॉक्टर", "स्वास्थ्य", "hospital", "doctor", "health", "aspatal"],
    hi: "स्वास्थ्य: बीघापुर के 100 बेड अस्पताल के खाली पद भरवाना, अल्ट्रासाउंड-ऑपरेशन चालू कराना और मोबाइल स्वास्थ्य वैन। पूरा विज़न: /vision-2027",
    en: "Health: filling vacant posts at the 100-bed Bighapur hospital, restarting ultrasound and surgery, and mobile health vans. Full vision: /vision-2027",
  },
  {
    words: ["युवा", "रोज़गार", "रोजगार", "शिक्षा", "खेल", "youth", "job", "education", "sport", "yuva", "rozgar"],
    hi: "युवा: सुमेरपुर व बीघापुर के स्टेडियम पूरे कराना, ग्राम पंचायतों में खेल मैदान, पुस्तकालय और कौशल प्रशिक्षण। पूरा विज़न: /vision-2027",
    en: "Youth: completing the Sumerpur and Bighapur stadiums, playgrounds, libraries and skill training. Full vision: /vision-2027",
  },
  {
    words: ["सड़क", "पुल", "पशु", "गोशाला", "धाम", "विज़न", "विजन", "संकल्प", "road", "bridge", "cattle", "temple", "vision", "issue", "sadak", "pul"],
    hi: "विज़न 2027 के छह संकल्प: कृषि व नहर, छुट्टा पशुओं से राहत, युवा-शिक्षा-खेल, स्वास्थ्य, सड़क-पुल और धार्मिक पर्यटन। विस्तार से: /vision-2027",
    en: "Vision 2027 has six pledges: farming and canals, stray cattle relief, youth and education, health, roads and bridges, and religious tourism. Details: /vision-2027",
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
    hi: "राजन त्रिवेदी समाजवादी पार्टी के नेता हैं। वे उन्नाव ज़िले के ग्राम ससान के निवासी हैं, लखनऊ विश्वविद्यालय से जुड़े रहे हैं और 166 भगवंत नगर विधानसभा में सक्रिय हैं। विस्तार से: /parichay",
    en: "Rajan Trivedi is a Samajwadi Party leader from Sasan village in Unnao, associated with Lucknow University and active in the 166 Bhagwant Nagar assembly constituency. More: /parichay",
  },
];

export function offlineAnswer(question: string, isEn: boolean) {
  const q = question.toLowerCase();
  // अंग्रेज़ी शब्द पूरे शब्द की शुरुआत से मिलें ("pul" किसी और शब्द के बीच में न पकड़े)
  const has = (word: string) => (/^[a-z]/.test(word) ? new RegExp(`\\b${word}`).test(q) : q.includes(word));
  const topic = topics.find((t) => t.words.some(has));
  if (topic) return isEn ? topic.en : topic.hi;
  return isEn
    ? `I don't have that information. Please see /parichay or ask on Facebook: ${facebook}`
    : `इसकी जानकारी मेरे पास नहीं है। /parichay देखें या Facebook पर पूछें: ${facebook}`;
}
