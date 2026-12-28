import { FocusArea, SloganItem, StatItem } from "@/types";

export const homeData = {
  hero: {
    eyebrow: "166 भगवंत नगर विधानसभा · उन्नाव · समाजवादी पार्टी",
    headline: "माटी से जुड़ा रिश्ता, भगवंत नगर के हक़ की आवाज़",
    subHeadline:
      "ग्राम ससान, बेहटा भवानी के राजन त्रिवेदी। समाजवादी विचार के साथ किसान, नौजवान, महिला और हर वंचित परिवार के सम्मान के लिए समर्पित।",
    englishSubLabel: "Rajan Trivedi, Samajwadi Party leader, 166 Bhagwant Nagar, Unnao",
    portraitImage: "/images/rajan-trivedi-portrait.jpg",
    collageImage: "/images/akhilesh-yadav-office.jpg",
    ctas: [
      { label: "टीम से जुड़ें", href: "/team", variant: "primary" as const },
      { label: "संपर्क करें", href: "/contact", variant: "secondary" as const },
      { label: "विज़न 2027 पढ़ें", href: "/vision-2027", variant: "outline" as const },
    ],
  },
  slogans: [
    {
      text: "सबकी पीड़ा, सबके दुःख का अंत होगा, जब सत्ता में समाजवाद होगा!",
      sourceLabel: "Instagram / Facebook Reel",
      url: "https://www.instagram.com/rajan.trivedi.585/reel/Df4gDHVTkm1/",
      date: "18 नवंबर 2026",
    },
    {
      text: "सत्ताईस का संकल्प, पीडीए का प्रणपत्र। जन-मन का मैनिफेस्टो!",
      sourceLabel: "Facebook Live",
      url: "https://www.facebook.com/Rajantrivedii/videos/2228701081397659/",
      date: "26 नवंबर 2026",
    },
    {
      text: "वोट बचेगा तो संविधान बचेगा।",
      sourceLabel: "Instagram पोस्ट",
      url: "https://www.instagram.com/rajan.trivedi.585/p/Df3_uXlzFhB/",
      date: "17 नवंबर 2026",
    },
  ] as SloganItem[],
  intro: {
    heading: "राजनीति, जो गाँव की चौपाल से शुरू होती है",
    paragraphs: [
      "उन्नाव की बीघापुर तहसील के ग्राम ससान, बेहटा भवानी से आने वाले राजन त्रिवेदी समाजवादी पार्टी के समर्पित नेता हैं। डॉ. राम मनोहर लोहिया, लोकनायक जेपी और श्रद्धेय मुलायम सिंह यादव 'नेताजी' के विचारों से प्रेरित होकर वे श्री अखिलेश यादव जी के नेतृत्व व श्री शिवपाल सिंह यादव जी के मार्गदर्शन में जनसेवा के लिए कार्यरत हैं।",
      "166 भगवंत नगर में उनका संकल्प साफ़ है कि किसानों को नहर का पानी, अस्पतालों में डॉक्टर, गढ़ेवा पुल का निर्माण और युवाओं के रोज़गार जैसे बुनियादी सवालों को मज़बूती से उठाया जाए तथा पीडीए व संविधान का संदेश हर परिवार तक पहुँचे।",
    ],
    pillars: [
      {
        title: "बैसवारा की मिट्टी से जुड़ाव",
        text: "ग्राम ससान और पूरे भगवंत नगर के हर परिवार के सुख-दुःख में सीधी भागीदारी।",
      },
      {
        title: "पीडीए व संविधान का संकल्प",
        text: "पिछड़ा, दलित और अल्पसंख्यक समाज की भागीदारी तथा हर नागरिक के मताधिकार की रक्षा।",
      },
      {
        title: "बुनियादी विकास की लड़ाई",
        text: "नहर में पानी, 100 बेड अस्पताल में डॉक्टर, गढ़ेवा पुल और युवाओं के रोज़गार के लिए संघर्ष।",
      },
    ],
    image: "/images/chaupal-outreach.jpg",
  },
  statsAsOf: "दिसंबर 2026 तक",
  stats: [
    {
      label: "Facebook Followers",
      value: "64K",
      detail: "आधिकारिक पेज Rajantrivedii",
    },
    {
      label: "X Followers",
      value: "3,668",
      detail: "@Rajan4unnao + @RajantrivediSP",
    },
    {
      label: "सर्वाधिक देखा गया वीडियो",
      value: "8.4K",
      detail: "युवाओं के मुद्दे पर वक्तव्य",
    },
    {
      label: "विधानसभा क्षेत्र",
      value: "166",
      detail: "भगवंत नगर, उन्नाव",
    },
  ] as StatItem[],
  focusAreas: [
    {
      id: "kisan",
      title: "किसान और सिंचाई",
      description: "नहर की टेल तक पानी, समय पर सफ़ाई और फ़सल का सही दाम।",
      href: "/vision-2027#kisan",
      iconName: "sprout",
    },
    {
      id: "yuva",
      title: "नौजवान और शिक्षा",
      description: "पढ़ाई, खेल और रोज़गार के मौके अपने ही ब्लॉक में।",
      href: "/vision-2027#yuva",
      iconName: "graduation",
    },
    {
      id: "swasthya",
      title: "स्वास्थ्य सुविधा",
      description: "बीघापुर के 100 बेड अस्पताल में डॉक्टर, जाँच और ऑपरेशन की सुविधा।",
      href: "/vision-2027#swasthya",
      iconName: "heart",
    },
    {
      id: "sadak",
      title: "सड़क और पुल",
      description: "गढ़ेवा पुल की बहाली और गाँव-गाँव तक पक्की सड़क।",
      href: "/vision-2027#sadak",
      iconName: "road",
    },
    {
      id: "paryatan",
      title: "आस्था और पर्यटन",
      description: "माँ चंद्रिका देवी धाम, बक्सर में बिजली, घाट और यात्री सुविधाएँ।",
      href: "/vision-2027#paryatan",
      iconName: "landmark",
    },
  ] as FocusArea[],
};
