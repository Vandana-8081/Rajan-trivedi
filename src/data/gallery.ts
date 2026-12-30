export type GalleryCategory = "leadership" | "campaign" | "outreach" | "culture" | "portrait";

export type GalleryPhoto = {
  src: string;
  width: number;
  height: number;
  category: GalleryCategory;
  hi: string;
  en: string;
};

// क्रम जैसा लिखा है वैसा ही दिखता है। एक फ़ोटो केवल एक बार रखें (हीरो वाली भी नहीं दोहरानी)।
export const galleryHero = "/images/party/netaji.jpg";

export const galleryPhotos: GalleryPhoto[] = [
  { src: "/images/journey/slide-1.jpg", width: 1000, height: 750, category: "leadership", hi: "श्रद्धेय नेताजी के साथ भेंट", en: "A meeting with Netaji" },
  { src: "/images/journey/slide-2.jpg", width: 825, height: 717, category: "leadership", hi: "श्री अखिलेश यादव जी के साथ कार्यालय में", en: "At the office with Shri Akhilesh Yadav" },
  { src: "/images/735776478_enhanced.jpg", width: 1000, height: 1000, category: "leadership", hi: "श्री अखिलेश यादव जी के साथ", en: "With Shri Akhilesh Yadav" },
  { src: "/images/495600493_enhanced.jpg", width: 484, height: 802, category: "leadership", hi: "श्री अखिलेश यादव जी के साथ संवाद", en: "In conversation with Shri Akhilesh Yadav" },
  { src: "/images/journey/slide-9.jpg", width: 1000, height: 602, category: "leadership", hi: "श्री अखिलेश यादव जी के साथ कार्यक्रम", en: "At a programme with Shri Akhilesh Yadav" },
  { src: "/images/736493647_enhanced.jpg", width: 1000, height: 913, category: "leadership", hi: "नेतृत्व के साथ संवाद", en: "With the party leadership" },
  { src: "/images/journey/slide-6.jpg", width: 1000, height: 795, category: "leadership", hi: "नेताजी के जन्मदिन पर केक समारोह", en: "Cake ceremony on Netaji’s birthday" },
  { src: "/images/journey/slide-7.jpg", width: 1000, height: 892, category: "leadership", hi: "श्री शिवपाल सिंह यादव जी के साथ यात्रा", en: "Travelling with Shri Shivpal Singh Yadav" },
  { src: "/images/482322729_enhanced.jpg", width: 546, height: 658, category: "leadership", hi: "श्री शिवपाल सिंह यादव जी का सम्मान", en: "Felicitating Shri Shivpal Singh Yadav" },
  { src: "/images/481911344_enhanced.jpg", width: 480, height: 1000, category: "leadership", hi: "श्री शिवपाल सिंह यादव जी के साथ मंच पर", en: "On stage with Shri Shivpal Singh Yadav" },
  { src: "/images/491274091_enhanced.jpg", width: 978, height: 1000, category: "leadership", hi: "वरिष्ठ नेतृत्व के साथ पुष्पहार स्वागत", en: "Garland welcome with senior leaders" },
  { src: "/images/473237942_enhanced.jpg", width: 1000, height: 750, category: "leadership", hi: "पार्टी नेताओं के साथ भेंट", en: "Meeting fellow party leaders" },
  { src: "/images/138697692_enhanced.jpg", width: 1000, height: 750, category: "campaign", hi: "खुली जीप में जनसंपर्क रोड शो", en: "Road show in an open jeep" },
  { src: "/images/padyatra-campaign.jpg", width: 1000, height: 750, category: "campaign", hi: "पदयात्रा में कार्यकर्ताओं का जोश", en: "Workers on a foot march" },
  { src: "/images/123244502_enhanced.jpg", width: 1000, height: 934, category: "campaign", hi: "साइकिल के साथ कार्यकर्ता", en: "With party workers and a bicycle" },
  { src: "/images/door-to-door-manifesto.jpg", width: 1000, height: 750, category: "campaign", hi: "घर-घर प्रणपत्र अभियान", en: "Door-to-door manifesto campaign" },
  { src: "/images/119743547_enhanced.jpg", width: 750, height: 1000, category: "campaign", hi: "कार्यकर्ताओं के साथ प्रदर्शन", en: "Demonstration with party workers" },
  { src: "/images/473177930_enhanced.jpg", width: 1000, height: 750, category: "campaign", hi: "झंडों के बीच कार्यकर्ताओं के साथ", en: "With workers amid party flags" },
  { src: "/images/473432230_enhanced.jpg", width: 1000, height: 750, category: "campaign", hi: "जनसंपर्क के दौरान स्वागत", en: "A welcome during outreach" },
  { src: "/images/475647524_enhanced.jpg", width: 1000, height: 673, category: "campaign", hi: "जनता का अभिवादन", en: "Greeting the crowd" },
  { src: "/images/131134829_enhanced.jpg", width: 1000, height: 484, category: "campaign", hi: "भीड़ और पुलिस के बीच", en: "Amid the crowd and police" },
  { src: "/images/chaupal-outreach.jpg", width: 1000, height: 563, category: "outreach", hi: "गाँव की चौपाल और संवाद", en: "Village chaupal and dialogue" },
  { src: "/images/office-meeting-netaji.jpg", width: 1000, height: 750, category: "outreach", hi: "कार्यकर्ताओं के साथ बैठक", en: "Meeting with party workers" },
  { src: "/images/473601791_enhanced.jpg", width: 1000, height: 750, category: "outreach", hi: "कार्यकर्ताओं के साथ", en: "Together with party workers" },
  { src: "/images/481263908_enhanced.jpg", width: 1000, height: 667, category: "outreach", hi: "जनसभा में उपस्थित नागरिक", en: "Citizens at a public meeting" },
  { src: "/images/123143901_enhanced.jpg", width: 1000, height: 563, category: "outreach", hi: "ग्रामीणों के साथ", en: "With villagers" },
  { src: "/images/473591959_enhanced.jpg", width: 1000, height: 496, category: "outreach", hi: "बस्ती में लोगों से मुलाक़ात", en: "Meeting residents in the neighbourhood" },
  { src: "/images/132004665_enhanced.jpg", width: 1000, height: 450, category: "outreach", hi: "ज़रूरतमंदों को सहयोग", en: "Support for those in need" },
  { src: "/images/696767522_enhanced.jpg", width: 1000, height: 750, category: "outreach", hi: "छात्राओं का सम्मान", en: "Honouring students" },
  { src: "/images/469612207_enhanced.jpg", width: 1000, height: 750, category: "outreach", hi: "कार्यालय में सामूहिक भेंट", en: "A group visit at the office" },
  { src: "/images/469821203_enhanced.jpg", width: 1000, height: 657, category: "outreach", hi: "पुष्पगुच्छ से अभिनंदन", en: "Greeting with a bouquet" },
  { src: "/images/473157287_enhanced.jpg", width: 1000, height: 750, category: "outreach", hi: "पुष्पहार से स्वागत", en: "Welcomed with garlands" },
  { src: "/images/131026253_enhanced.jpg", width: 1000, height: 750, category: "outreach", hi: "साथियों के साथ", en: "With companions" },
  { src: "/images/event-lamp-lighting.jpg", width: 960, height: 720, category: "culture", hi: "दीप प्रज्वलन", en: "Lamp lighting ceremony" },
  { src: "/images/event-garland-welcome.jpg", width: 960, height: 720, category: "culture", hi: "समारोह में पुष्पहार स्वागत", en: "Garland welcome at a function" },
  { src: "/images/146374661_enhanced.jpg", width: 1000, height: 750, category: "culture", hi: "स्मृति-चिह्न भेंट", en: "Presentation of a memento" },
  { src: "/images/143023871_enhanced.jpg", width: 750, height: 1000, category: "culture", hi: "मंच से संबोधन", en: "Address from the stage" },
  { src: "/images/158783462_enhanced.jpg", width: 1000, height: 667, category: "culture", hi: "सामूहिक दीप प्रज्वलन", en: "Lighting the lamp together" },
  { src: "/images/158799064_enhanced.jpg", width: 1000, height: 667, category: "culture", hi: "सर्वधर्म सहभागिता", en: "People of all faiths together" },
  { src: "/images/164832291_enhanced.jpg", width: 1000, height: 667, category: "culture", hi: "पुष्प उत्सव", en: "A festival of flowers" },
  { src: "/images/120648915_enhanced.jpg", width: 750, height: 1000, category: "culture", hi: "मंदिर में दर्शन", en: "Darshan at a temple" },
  { src: "/images/132597617_enhanced.jpg", width: 1000, height: 469, category: "culture", hi: "देवी दरबार में पुष्प अर्पण", en: "Offering flowers at the shrine" },
  { src: "/images/476169603_enhanced.jpg", width: 1000, height: 750, category: "culture", hi: "धार्मिक आयोजन में सहभागिता", en: "Taking part in a religious event" },
  { src: "/images/489629861_enhanced.jpg", width: 1000, height: 657, category: "culture", hi: "उत्सव में स्वागत", en: "A festive welcome" },
  { src: "/images/484146232_enhanced.jpg", width: 1000, height: 750, category: "culture", hi: "श्रद्धांजलि सभा", en: "Tribute meeting" },
  { src: "/images/rajan-trivedi-portrait.jpg", width: 667, height: 1000, category: "portrait", hi: "राजन त्रिवेदी", en: "Rajan Trivedi" },
  { src: "/images/612318786_enhanced.jpg", width: 667, height: 1000, category: "portrait", hi: "राजन त्रिवेदी", en: "Rajan Trivedi" },
  { src: "/images/131979673_enhanced.jpg", width: 602, height: 1000, category: "portrait", hi: "राजन त्रिवेदी", en: "Rajan Trivedi" },
];
