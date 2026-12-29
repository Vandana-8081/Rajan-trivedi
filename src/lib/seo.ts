import type { Metadata } from "next";
import { headers } from "next/headers";

// Live domain को NEXT_PUBLIC_SITE_URL में रखें, वरना canonical और sitemap में localhost आएगा
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/+$/, "");
export const SITE_NAME = "Rajan Trivedi";
export const OG_IMAGE = { url: "/images/og-rajan-trivedi.jpg", width: 1200, height: 630, alt: "Rajan Trivedi, Samajwadi Party" };

export const PAGES = {
  "/": {
    en: { title: "Rajan Trivedi Official Website | SP Leader, Unnao", description: "Official website of Rajan Trivedi, Samajwadi Party leader from Sasan village, active in 166 Bhagwant Nagar, Unnao. Know his work and priorities." },
    hi: { title: "राजन त्रिवेदी | सपा नेता, आधिकारिक वेबसाइट", description: "राजन त्रिवेदी सपा नेता की आधिकारिक वेबसाइट। 166 भगवंत नगर, उन्नाव में जनसेवा, जनसंपर्क अभियान, प्राथमिकताएँ और टीम से जुड़ने की जानकारी।" },
  },
  "/about": {
    en: { title: "About Rajan Trivedi | Samajwadi Party Leader", description: "About Rajan Trivedi of village Sasan, Bighapur: roots, education at Lucknow University, ideology and public work in the Samajwadi Party." },
    hi: { title: "राजन त्रिवेदी का परिचय | सपा नेता, उन्नाव", description: "ग्राम ससान, बीघापुर के राजन त्रिवेदी का परिचय: गाँव और जड़ें, लखनऊ विश्वविद्यालय से शिक्षा, विचारधारा और समाजवादी पार्टी में जनसेवा।" },
  },
  "/public-life": {
    en: { title: "Public Life and Campaigns | Rajan Trivedi", description: "Public outreach, padyatra, chaupal meetings and campaigns of Rajan Trivedi, SP leader, across the 166 Bhagwant Nagar constituency of Unnao." },
    hi: { title: "जनजीवन और जनसंपर्क अभियान | राजन त्रिवेदी", description: "166 भगवंत नगर, उन्नाव में सपा नेता राजन त्रिवेदी की पदयात्रा, चौपाल, जनसंपर्क अभियान और जनसेवा से जुड़े कार्यक्रमों की जानकारी।" },
  },
  "/ideals": {
    en: { title: "Our Ideals | Rajan Trivedi, Samajwadi Party", description: "The leaders and thinkers who inspire Rajan Trivedi, including Netaji Mulayam Singh Yadav, Dr. Ram Manohar Lohia and Dr. Bhimrao Ambedkar." },
    hi: { title: "हमारे आदर्श | राजन त्रिवेदी, समाजवादी पार्टी", description: "राजन त्रिवेदी को प्रेरणा देने वाले नेता और विचारक: नेताजी मुलायम सिंह यादव, डॉ. राम मनोहर लोहिया, डॉ. भीमराव आंबेडकर और अन्य।" },
  },
  "/media": {
    en: { title: "Media and Photo Gallery | Rajan Trivedi", description: "Photos, news and social media updates of Rajan Trivedi, Samajwadi Party leader, from public programmes in Bhagwant Nagar and Unnao." },
    hi: { title: "मीडिया और फ़ोटो गैलरी | राजन त्रिवेदी", description: "भगवंत नगर और उन्नाव के कार्यक्रमों से सपा नेता राजन त्रिवेदी की तस्वीरें, समाचार और सोशल मीडिया अपडेट एक ही जगह देखें।" },
  },
  "/e-card": {
    en: { title: "Festival Greeting E-Cards | Rajan Trivedi", description: "Create a festival greeting card with your name and photo on the Rajan Trivedi website, then download it or share it on WhatsApp." },
    hi: { title: "त्योहार शुभकामना ई-कार्ड | राजन त्रिवेदी", description: "राजन त्रिवेदी की वेबसाइट पर अपने नाम और फ़ोटो वाला त्योहार शुभकामना कार्ड बनाएँ, उसे डाउनलोड करें या WhatsApp पर साझा करें।" },
  },
  "/team": {
    en: { title: "Join Team Rajan Trivedi | Volunteer Form", description: "Join Team Rajan Trivedi as a volunteer for your village and booth in Bhagwant Nagar, Unnao. Fill in the short membership form." },
    hi: { title: "टीम राजन त्रिवेदी से जुड़ें | सदस्यता फ़ॉर्म", description: "भगवंत नगर, उन्नाव में अपने गाँव और बूथ के लिए टीम राजन त्रिवेदी से स्वयंसेवक के रूप में जुड़ें। छोटा सा सदस्यता फ़ॉर्म भरें।" },
  },
  "/contact": {
    en: { title: "Contact Rajan Trivedi | Bighapur, Unnao", description: "Contact Rajan Trivedi: Village Sasan, Post Behta Bhawani, Tehsil Bighapur, District Unnao, Uttar Pradesh. Find the address, map and social links." },
    hi: { title: "राजन त्रिवेदी से संपर्क करें | बीघापुर, उन्नाव", description: "राजन त्रिवेदी से संपर्क: ग्राम ससान, पोस्ट बेहटा भवानी, तहसील बीघापुर, ज़िला उन्नाव, उत्तर प्रदेश। पता, मानचित्र और सोशल मीडिया देखें।" },
  },
  "/vision-2027": {
    en: { title: "Vision 2027 for Bhagwant Nagar | Rajan Trivedi", description: "Rajan Trivedi's priorities for Bhagwant Nagar: irrigation, healthcare, youth and education, roads and bridges, and religious tourism." },
    hi: { title: "भगवंत नगर विज़न 2027 | राजन त्रिवेदी", description: "भगवंत नगर के लिए राजन त्रिवेदी की प्राथमिकताएँ: सिंचाई और नहर, स्वास्थ्य, युवा और शिक्षा, सड़क-पुल तथा धार्मिक पर्यटन।" },
  },
  "/blogs": {
    en: { title: "Social Issues and Ideas | Rajan Trivedi", description: "Articles on social justice, PDA and participation, farming, youth and jobs, education, women, public health and rural development." },
    hi: { title: "सामाजिक मुद्दे और विचार | राजन त्रिवेदी", description: "सामाजिक न्याय, पीडीए और भागीदारी, किसान, युवा रोज़गार, शिक्षा, महिला सशक्तिकरण, स्वास्थ्य और ग्रामीण विकास पर लेख पढ़ें।" },
  },
  "/privacy": {
    en: { title: "Privacy Policy | Rajan Trivedi Official Website", description: "How the information you share on the official website of Rajan Trivedi is used, stored and protected, and how to reach the team about it." },
    hi: { title: "गोपनीयता नीति | राजन त्रिवेदी आधिकारिक वेबसाइट", description: "राजन त्रिवेदी की आधिकारिक वेबसाइट पर आपकी साझा की गई जानकारी का उपयोग कैसे होता है और इस बारे में टीम से कैसे संपर्क करें।" },
  },
};

export type PagePath = keyof typeof PAGES;

/** Hindi का अलग URL: वही route, साथ में ?lang=hi */
export const hindiPath = (path: string) => `${path}?lang=hi`;

/** middleware.ts हर request पर x-lang header लगाता है */
export async function getRequestLang(): Promise<"en" | "hi"> {
  return (await headers()).get("x-lang") === "hi" ? "hi" : "en";
}

export async function pageMetadata(path: PagePath): Promise<Metadata> {
  const lang = await getRequestLang();
  const { title, description } = PAGES[path][lang];
  const url = lang === "hi" ? hindiPath(path) : path;

  return {
    title: { absolute: title },
    description,
    // Next.js home के ?lang=hi को हटा देता है, इसलिए "/" के link tags page.tsx में लिखे हैं
    ...(path !== "/" && { alternates: { canonical: url, languages: { en: path, hi: hindiPath(path), "x-default": path } } }),
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: lang === "hi" ? "hi_IN" : "en_IN",
      alternateLocale: lang === "hi" ? "en_IN" : "hi_IN",
      type: "website",
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
  };
}
