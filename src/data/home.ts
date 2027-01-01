import { SloganItem } from "@/types";

export const homeData = {
  hero: {
    eyebrow: "उत्तर प्रदेश · समाजवादी पार्टी",
    headline: "माटी से जुड़ा रिश्ता, जनता के हक़ की आवाज़",
    subHeadline:
      "ग्राम ससान, बेहटा भवानी के राजन त्रिवेदी। समाजवादी विचार के साथ किसान, नौजवान, महिला और हर वंचित परिवार के सम्मान के लिए समर्पित।",
    englishSubLabel: "Rajan Trivedi, Samajwadi Party leader, Uttar Pradesh",
    portraitImage: "/images/rajan-trivedi-portrait.jpg",
    collageImage: "/images/akhilesh-yadav-office.jpg",
    ctas: [
      { label: "टीम से जुड़ें", href: "/team", variant: "primary" as const },
      { label: "संपर्क करें", href: "/contact", variant: "secondary" as const },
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
    heading: "सेवा, संघर्ष और संवाद",
    paragraphs: [
      "उन्नाव की बीघापुर तहसील के ग्राम ससान, बेहटा भवानी से आने वाले राजन त्रिवेदी समाजवादी पार्टी के समर्पित नेता हैं। डॉ. राम मनोहर लोहिया, लोकनायक जेपी और श्रद्धेय मुलायम सिंह यादव 'नेताजी' के विचारों से प्रेरित होकर वे श्री अखिलेश यादव जी के नेतृत्व व श्री शिवपाल सिंह यादव जी के मार्गदर्शन में जनसेवा के लिए कार्यरत हैं।",
      "उनका संकल्प साफ़ है कि किसानों के हक़, बेहतर इलाज और युवाओं के रोज़गार जैसे बुनियादी सवालों को मज़बूती से उठाया जाए तथा पीडीए व संविधान का संदेश हर परिवार तक पहुँचे।",
    ],
    pillars: [
      {
        title: "बैसवारा की मिट्टी से जुड़ाव",
        text: "गाँव-गाँव के हर परिवार के सुख-दुःख में सीधी भागीदारी।",
      },
      {
        title: "पीडीए व संविधान का संकल्प",
        text: "पिछड़ा, दलित और अल्पसंख्यक समाज की भागीदारी तथा हर नागरिक के मताधिकार की रक्षा।",
      },
    ],
    image: "/images/chaupal-outreach.jpg",
  },
};
