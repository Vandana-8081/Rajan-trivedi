export type SammanCategoryId = "education" | "government" | "sports" | "talent";

export interface SammanTheme {
  bgTop: string;
  bgBottom: string;
  ribbonBg: string;
  ribbonText: string;
  cardSurface: string;
  accentPrimary: string;
  accentSecondary: string;
  gold: string;
  darkText: string;
  mutedText: string;
  badgeBg: string;
  badgeText: string;
}

export interface SammanCategory {
  id: SammanCategoryId;
  titleHi: string;
  titleEn: string;
  subtitleHi: string;
  subtitleEn: string;
  iconName: "graduation" | "award" | "trophy" | "sparkles";
  suggestions: string[];
  quoteHi: string;
  quoteEn: string;
  theme: SammanTheme;
}

export const SAMMAN_CATEGORIES: SammanCategory[] = [
  {
    id: "education",
    titleHi: "शिक्षा व परीक्षा",
    titleEn: "Academic Excellence",
    subtitleHi: "बोर्ड, स्नातक व प्रतियोगी परीक्षाओं में सफलता",
    subtitleEn: "Toppers, graduates and exam achievers",
    iconName: "graduation",
    suggestions: [
      "हाईस्कूल परीक्षा उत्तीर्ण",
      "इंटरमीडिएट में शानदार सफलता",
      "स्नातक में उत्कृष्ट प्रदर्शन",
      "प्रतियोगी परीक्षा में सफलता",
      "कक्षा में प्रथम स्थान",
      "ज़िला टॉपर",
      "नीट परीक्षा में सफलता",
      "जे.ई.ई. परीक्षा में सफलता",
      "नवोदय विद्यालय में चयन",
      "छात्रवृत्ति परीक्षा में सफलता",
      "पीएचडी की उपाधि प्राप्त",
    ],
    quoteHi:
      "शिक्षा उज्ज्वल भविष्य की नींव है। आपकी यह सफलता पूरे बैसवारा क्षेत्र के युवाओं के लिए प्रेरणास्रोत है।",
    quoteEn:
      "Your hard work has opened a bright new door. Every young dreamer in Baiswara now believes a little more.",
    theme: {
      bgTop: "#FDF9F1",
      bgBottom: "#F4EAD8",
      ribbonBg: "#6E0F1A",
      ribbonText: "#FDF9F1",
      cardSurface: "#FDF9F1",
      accentPrimary: "#8F1622",
      accentSecondary: "#0B6E3A",
      gold: "#C9A24D",
      darkText: "#292524",
      mutedText: "#57534E",
      badgeBg: "#F9ECEC",
      badgeText: "#8F1622",
    },
  },
  {
    id: "government",
    titleHi: "सरकारी सेवा / भर्ती",
    titleEn: "Service to the Nation",
    subtitleHi: "पुलिस, सेना, शिक्षक व सरकारी सेवाओं में चयन",
    subtitleEn: "Those who now serve in uniform, classrooms and offices",
    iconName: "award",
    suggestions: [
      "सरकारी सेवा में चयन",
      "पुलिस भर्ती में चयन",
      "भारतीय सेना में चयन",
      "शिक्षक पद पर चयन",
      "लेखपाल पद पर चयन",
      "ग्राम विकास अधिकारी पद पर चयन",
      "रेलवे में चयन",
      "बैंक सेवा में चयन",
      "स्वास्थ्य विभाग में चयन",
      "पी.सी.एस. परीक्षा में चयन",
      "सिविल सेवा (IAS/IPS) में चयन",
      "अग्निवीर भर्ती में चयन",
    ],
    quoteHi:
      "आपकी मेहनत और समर्पण ने पूरे क्षेत्र का मान बढ़ाया है। जनसेवा के नए सफर के लिए अनंत शुभकामनाएं।",
    quoteEn:
      "You have earned the chance to serve. May you carry the values of your village wherever duty takes you.",
    theme: {
      bgTop: "#F8FBF8",
      bgBottom: "#EAF3EC",
      ribbonBg: "#143A6B",
      ribbonText: "#FDF9F1",
      cardSurface: "#FDF9F1",
      accentPrimary: "#0B6E3A",
      accentSecondary: "#8F1622",
      gold: "#C9A24D",
      darkText: "#292524",
      mutedText: "#44403C",
      badgeBg: "#E9F4EC",
      badgeText: "#08572D",
    },
  },
  {
    id: "sports",
    titleHi: "खेलकूद व टूर्नामेंट",
    titleEn: "Sporting Glory",
    subtitleHi: "क्रिकेट, कबड्डी व एथलेटिक्स में जीत",
    subtitleEn: "Champions of the field, track and akhada",
    iconName: "trophy",
    suggestions: [
      "क्रिकेट टूर्नामेंट विजेता",
      "कबड्डी प्रतियोगिता में विजय",
      "खेल प्रतियोगिता में उत्कृष्ट प्रदर्शन",
      "मैन ऑफ द मैच",
      "दौड़ प्रतियोगिता में प्रथम स्थान",
      "कुश्ती दंगल में विजय",
      "वॉलीबॉल टूर्नामेंट विजेता",
      "ज़िला स्तरीय प्रतियोगिता में पदक",
      "राज्य स्तरीय प्रतियोगिता में चयन",
      "राष्ट्रीय प्रतियोगिता में चयन",
      "बेस्ट खिलाड़ी सम्मान",
    ],
    quoteHi:
      "आपके जुनून, अनुशासन और शानदार प्रदर्शन पर हमें गर्व है। आपकी जीत का यह सफर निरंतर आगे बढ़े।",
    quoteEn:
      "You played with heart and won ours too. Keep chasing bigger arenas and brighter medals.",
    theme: {
      bgTop: "#FDF9F1",
      bgBottom: "#EDF4EE",
      ribbonBg: "#0B5B34",
      ribbonText: "#FDF9F1",
      cardSurface: "#FDF9F1",
      accentPrimary: "#8F1622",
      accentSecondary: "#0B6E3A",
      gold: "#C9A24D",
      darkText: "#292524",
      mutedText: "#57534E",
      badgeBg: "#F9EFEA",
      badgeText: "#8F1622",
    },
  },
  {
    id: "talent",
    titleHi: "विशेष प्रतिभा / कला",
    titleEn: "Art, Talent & Society",
    subtitleHi: "सांस्कृतिक, कला, संगीत व सामाजिक योगदान",
    subtitleEn: "Artists, performers and changemakers",
    iconName: "sparkles",
    suggestions: [
      "सांस्कृतिक प्रतियोगिता में सफलता",
      "कला एवं संगीत में उत्कृष्ट प्रदर्शन",
      "सामाजिक कार्य में उत्कृष्ट योगदान",
      "विशेष प्रतिभा सम्मान",
      "गायन प्रतियोगिता में प्रथम स्थान",
      "नृत्य प्रतियोगिता में प्रथम स्थान",
      "चित्रकला में विशेष स्थान",
      "साहित्य एवं लेखन में उपलब्धि",
      "पर्यावरण संरक्षण में योगदान",
      "रक्तदान एवं जनसेवा सम्मान",
      "प्रगतिशील किसान सम्मान",
    ],
    quoteHi:
      "आपकी प्रतिभा और समर्पण समाज के लिए प्रेरणा हैं। अपनी प्रतिभा से यूं ही बैसवारा का गौरव बढ़ाते रहें।",
    quoteEn:
      "Your gift adds colour to our lives and our land. May the whole world get to know your name.",
    theme: {
      bgTop: "#FDF9F1",
      bgBottom: "#F4E9DF",
      ribbonBg: "#4C1C5C",
      ribbonText: "#FDF9F1",
      cardSurface: "#FDF9F1",
      accentPrimary: "#6D101B",
      accentSecondary: "#0B6E3A",
      gold: "#C9A24D",
      darkText: "#292524",
      mutedText: "#57534E",
      badgeBg: "#F6EAE7",
      badgeText: "#6D101B",
    },
  },
];

/** English wording of the achievement options; the Hindi text is the stored value */
export const ACHIEVEMENT_EN: Record<string, string> = {
  "हाईस्कूल परीक्षा उत्तीर्ण": "A Proud High School Pass",
  "इंटरमीडिएट में शानदार सफलता": "Shone Bright in Intermediate",
  "स्नातक में उत्कृष्ट प्रदर्शन": "Graduated with Distinction",
  "प्रतियोगी परीक्षा में सफलता": "Cracked a Competitive Exam",
  "कक्षा में प्रथम स्थान": "Topped the Class",
  "ज़िला टॉपर": "District Topper",
  "नीट परीक्षा में सफलता": "Cracked NEET: A Doctor in the Making",
  "जे.ई.ई. परीक्षा में सफलता": "Cracked JEE: An Engineer in the Making",
  "नवोदय विद्यालय में चयन": "Selected for Navodaya Vidyalaya",
  "छात्रवृत्ति परीक्षा में सफलता": "Cleared the Scholarship Examination",
  "पीएचडी की उपाधि प्राप्त": "Now a Doctorate Holder",
  "सरकारी सेवा में चयन": "Stepped into Government Service",
  "पुलिस भर्ती में चयन": "Now Part of the Police Force",
  "भारतीय सेना में चयन": "Joined the Indian Army",
  "शिक्षक पद पर चयन": "A New Teacher for Tomorrow",
  "लेखपाल पद पर चयन": "Selected as Lekhpal",
  "ग्राम विकास अधिकारी पद पर चयन": "Selected as Village Development Officer",
  "रेलवे में चयन": "Selected in the Railways",
  "बैंक सेवा में चयन": "Selected for Banking Service",
  "स्वास्थ्य विभाग में चयन": "Selected in the Health Department",
  "पी.सी.एस. परीक्षा में चयन": "Selected through the PCS Examination",
  "सिविल सेवा (IAS/IPS) में चयन": "Selected for Civil Services (IAS/IPS)",
  "अग्निवीर भर्ती में चयन": "Selected as Agniveer",
  "क्रिकेट टूर्नामेंट विजेता": "Champions on the Cricket Field",
  "कबड्डी प्रतियोगिता में विजय": "Victory in Kabaddi Competition",
  "खेल प्रतियोगिता में उत्कृष्ट प्रदर्शन": "A Stellar Show in Sports",
  "मैन ऑफ द मैच": "Man of the Match",
  "दौड़ प्रतियोगिता में प्रथम स्थान": "First Place in Running",
  "कुश्ती दंगल में विजय": "Victory in Wrestling",
  "वॉलीबॉल टूर्नामेंट विजेता": "Volleyball Tournament Winner",
  "ज़िला स्तरीय प्रतियोगिता में पदक": "Medal in District Level Competition",
  "राज्य स्तरीय प्रतियोगिता में चयन": "Selected for State Level Competition",
  "राष्ट्रीय प्रतियोगिता में चयन": "Selected for National Competition",
  "बेस्ट खिलाड़ी सम्मान": "Best Player Award",
  "सांस्कृतिक प्रतियोगिता में सफलता": "Success in Cultural Competition",
  "कला एवं संगीत में उत्कृष्ट प्रदर्शन": "Excellence in Art and Music",
  "सामाजिक कार्य में उत्कृष्ट योगदान": "Outstanding Contribution to Social Work",
  "विशेष प्रतिभा सम्मान": "Special Talent Honour",
  "गायन प्रतियोगिता में प्रथम स्थान": "First Place in Singing",
  "नृत्य प्रतियोगिता में प्रथम स्थान": "First Place in Dance",
  "चित्रकला में विशेष स्थान": "Special Recognition in Painting",
  "साहित्य एवं लेखन में उपलब्धि": "Achievement in Literature and Writing",
  "पर्यावरण संरक्षण में योगदान": "Contribution to Environmental Protection",
  "रक्तदान एवं जनसेवा सम्मान": "Honour for Blood Donation and Public Service",
  "प्रगतिशील किसान सम्मान": "Progressive Farmer Award",
};
