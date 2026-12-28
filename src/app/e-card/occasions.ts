export type Occasion = {
  id: string;
  hi: string;
  en: string;
  titleHi: string;
  titleEn: string;
  msgHi: string;
  msgEn: string;
  colors: [string, string];
  /** हर साल एक ही तारीख़ वाले अवसर: [महीना, दिन] */
  date?: [number, number];
  motif: "star" | "diya" | "splash" | "crescent" | "kite";
};

const festival = (
  id: string, hi: string, en: string, msgHi: string, msgEn: string, colors: [string, string],
  motif: Occasion["motif"] = "star", date?: [number, number],
): Occasion => ({
  id, hi, en, msgHi, msgEn, colors, motif, date,
  titleHi: `${hi} की शुभकामनाएँ`,
  titleEn: `Happy ${en}`,
});

export const occasions: Occasion[] = [
  festival("new-year", "नव वर्ष", "New Year", "नया साल आपके परिवार के लिए सुख, स्वास्थ्य और सफलता लेकर आए।", "May the new year bring joy, health and success to your family.", ["#3b2410", "#0f0a06"], "star", [1, 1]),
  festival("sankranti", "मकर संक्रांति", "Makar Sankranti", "सूर्य का उत्तरायण आपके जीवन में नई ऊर्जा और समृद्धि लाए।", "May this harvest festival bring new energy and prosperity.", ["#1666b0", "#082a4d"], "kite", [1, 14]),
  festival("republic-day", "गणतंत्र दिवस", "Republic Day", "संविधान, समता और भाईचारे का संकल्प सदा अटल रहे।", "May our resolve for the Constitution, equality and fraternity stay firm.", ["#0d7a3c", "#05301a"], "star", [1, 26]),
  festival("holi", "होली", "Holi", "रंगों का यह पर्व आपके जीवन में प्रेम और सद्भाव घोले।", "May the festival of colours fill your life with love and harmony.", ["#c2185b", "#4a0a3a"], "splash"),
  festival("ram-navami", "श्री राम नवमी", "Ram Navami", "मर्यादा और सेवा का भाव हम सबके जीवन में बना रहे।", "May the spirit of dignity and service stay with us all.", ["#d35400", "#5a1d00"], "diya"),
  festival("eid", "ईद", "Eid", "यह ईद भाईचारे, अमन और खुशहाली का पैग़ाम लाए।", "May this Eid bring brotherhood, peace and prosperity.", ["#12704a", "#06281b"], "crescent"),
  festival("independence-day", "स्वतंत्रता दिवस", "Independence Day", "अमर शहीदों को नमन। आज़ादी और लोकतंत्र सदा सलामत रहें।", "Salute to our martyrs. May freedom and democracy endure.", ["#b4531a", "#0c4a2a"], "star", [8, 15]),
  festival("raksha-bandhan", "रक्षाबंधन", "Raksha Bandhan", "स्नेह और विश्वास का यह बंधन सदा मज़बूत रहे।", "May this bond of affection and trust grow ever stronger.", ["#a3224a", "#3f0a1c"]),
  festival("janmashtami", "जन्माष्टमी", "Janmashtami", "श्रीकृष्ण की कृपा से आपके घर में आनंद और समृद्धि रहे।", "May Shri Krishna bless your home with joy and prosperity.", ["#24348c", "#0b1138"]),
  festival("navratri", "विजयादशमी", "Vijayadashami", "सत्य और न्याय की विजय का यह पर्व आपको शक्ति दे।", "May the victory of truth and justice give you strength.", ["#c51f28", "#4a0a10"], "diya"),
  festival("diwali", "दीपावली", "Diwali", "दीपों का प्रकाश आपके घर-आँगन को सुख और समृद्धि से भर दे।", "May the light of lamps fill your home with happiness and prosperity.", ["#14505c", "#061f26"], "diya"),
  festival("chhath", "छठ पूजा", "Chhath Puja", "छठी मैया आपके परिवार को आरोग्य और खुशहाली दें।", "May Chhathi Maiya bless your family with health and well-being.", ["#e06a10", "#6b2400"], "diya"),
  festival("christmas", "क्रिसमस", "Christmas", "प्रेम, शांति और सेवा का संदेश हर घर तक पहुँचे।", "May the message of love, peace and service reach every home.", ["#8c1c1c", "#2e0606"], "star", [12, 25]),
];
