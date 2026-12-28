export interface IdealPerson {
  id: string;
  nameHi: string;
  nameEn: string;
  years?: string;
  image: string;
  essenceHi: string;
  essenceEn: string;
  detailsHi: string;
  detailsEn: string;
}

export const featuredIdeal: IdealPerson = {
  id: "mulayam-singh-yadav",
  nameHi: "मुलायम सिंह यादव",
  nameEn: "Mulayam Singh Yadav",
  years: "1939 – 2022",
  image: "/images/ideals/mulayam-singh-yadav.webp",
  essenceHi:
    "सैफ़ई, इटावा में जन्मे मुलायम सिंह यादव ने 1992 में समाजवादी पार्टी की स्थापना की। उन्होंने उत्तर प्रदेश के मुख्यमंत्री और भारत के रक्षा मंत्री के रूप में देश की सेवा की।",
  essenceEn:
    "Born in Saifai, Etawah, Mulayam Singh Yadav founded the Samajwadi Party in 1992. He served as Chief Minister of Uttar Pradesh and as India's Defence Minister.",
  detailsHi:
    "नेताजी मुलायम सिंह यादव भारतीय राजनीति में किसानों, पिछड़ों, अल्पसंख्यकों और आम जनमानस की सबसे मज़बूत आवाज़ रहे। एक शिक्षक और पहलवान से लेकर उत्तर प्रदेश के तीन बार मुख्यमंत्री और देश के रक्षा मंत्री बनने तक, उनका पूरा जीवन सामाजिक न्याय और लोकतांत्रिक संघर्ष को समर्पित रहा।",
  detailsEn:
    "Netaji Mulayam Singh Yadav stood as one of the strongest voices for farmers, backward classes, minorities, and ordinary citizens. From a teacher and wrestler to three-time Chief Minister of Uttar Pradesh and Defence Minister of India, his life remained dedicated to social justice and grassroots empowerment.",
};

export const idealsList: IdealPerson[] = [
  {
    id: "ram-manohar-lohia",
    nameHi: "डॉ. राम मनोहर लोहिया",
    nameEn: "Dr. Ram Manohar Lohia",
    years: "1910 – 1967",
    image: "/images/ideals/ram-manohar-lohia.webp",
    essenceHi:
      "लोहिया एक स्वतंत्रता सेनानी और भारतीय समाजवाद के सबसे प्रभावशाली विचारकों में थे। उन्होंने जाति-भेद, लैंगिक असमानता और आर्थिक विषमता के ख़िलाफ़ 'सप्त क्रांति' का विचार दिया।",
    essenceEn:
      "Lohia was a freedom fighter and one of the most influential thinkers of Indian socialism. He put forward the idea of \"Sapta Kranti\" (seven revolutions) against caste divisions, gender inequality and economic disparity.",
    detailsHi:
      "डॉ. लोहिया ने समाजवाद को भारतीय परिस्थितियों से जोड़ा। 'पिछड़ा पावे सौ में साठ' और मातृभाषा में शिक्षा व प्रशासन के उनके विचारों ने भारतीय राजनीति को नई दिशा दी।",
    detailsEn:
      "Dr. Lohia rooted socialism in Indian realities. His calls for affirmative representation for marginalized communities and public life in people's own languages reshaped Indian democratic politics.",
  },
  {
    id: "br-ambedkar",
    nameHi: "डॉ. भीमराव आंबेडकर",
    nameEn: "Dr. Bhimrao Ambedkar",
    years: "1891 – 1956",
    image: "/images/ideals/br-ambedkar.webp",
    essenceHi:
      "डॉ. आंबेडकर संविधान प्रारूप समिति के अध्यक्ष और स्वतंत्र भारत के पहले क़ानून मंत्री थे। उन्होंने जीवन भर छुआछूत और भेदभाव के ख़िलाफ़ संघर्ष किया और शिक्षा को बराबरी का रास्ता माना।",
    essenceEn:
      "Dr. Ambedkar chaired the Drafting Committee of the Constitution and was independent India's first Law Minister. He fought untouchability and social discrimination throughout his life and saw education as the path to equality.",
    detailsHi:
      "बाबा साहेब ने 'शिक्षित बनो, संगठित रहो और संघर्ष करो' का संदेश दिया। भारतीय संविधान के माध्यम से उन्होंने हर नागरिक को समान अधिकार, स्वतंत्रता और बंधुत्व की गारंटी दी।",
    detailsEn:
      "Babasaheb gave the timeless call to 'Educate, Agitate, Organize'. Through the Constitution of India, he guaranteed equal rights, liberty, and fraternity to every citizen.",
  },
  {
    id: "mahatma-gandhi",
    nameHi: "महात्मा गांधी",
    nameEn: "Mahatma Gandhi",
    years: "1869 – 1948",
    image: "/images/ideals/mahatma-gandhi.webp",
    essenceHi:
      "पोरबंदर में जन्मे मोहनदास करमचंद गांधी ने सत्य और अहिंसा के बल पर स्वतंत्रता आंदोलन का नेतृत्व किया। असहयोग, दांडी मार्च और भारत छोड़ो आंदोलन उनके नेतृत्व के प्रमुख अध्याय हैं।",
    essenceEn:
      "Born in Porbandar, Mohandas Karamchand Gandhi led the freedom movement through truth and non-violence. Non-Cooperation, the Dandi March and the Quit India Movement are key chapters of his leadership.",
    detailsHi:
      "बापू ने ग्राम स्वराज, अंतिम पंक्ति के व्यक्ति के उत्थान (अंत्योदय) और नैतिक राजनीति का मार्ग दिखाया। उनकी अहिंसक सत्याग्रह पद्धति आज भी पूरी दुनिया के लिए प्रेरणा है।",
    detailsEn:
      "Bapu showed the path of Gram Swaraj, uplifting the last person in line, and ethical public life. His philosophy of non-violent satyagraha continues to inspire movements worldwide.",
  },
  {
    id: "janeshwar-mishra",
    nameHi: "जनेश्वर मिश्र",
    nameEn: "Janeshwar Mishra",
    years: "1933 – 2010",
    image: "/images/ideals/janeshwar-mishra.webp",
    essenceHi:
      "बलिया से आने वाले जनेश्वर मिश्र लोहिया जी के विचारों के समर्पित अनुयायी थे और उन्हें 'छोटे लोहिया' कहा जाता था। वे समाजवादी आंदोलन के प्रमुख स्तंभ और कई बार केंद्रीय मंत्री रहे।",
    essenceEn:
      "Hailing from Ballia, Janeshwar Mishra was a devoted follower of Lohia's ideas and came to be called \"Chhote Lohia\". He was a leading figure of the socialist movement and served several times as a Union Minister.",
    detailsHi:
      "अपनी सादगी, बेबाकी और वैचारिक प्रतिबद्धता के लिए प्रसिद्ध जनेश्वर मिश्र जी ने संसद और सड़क दोनों पर आम जनता, युवाओं और वंचितों की आवाज़ बुलंद की।",
    detailsEn:
      "Known for his simplicity, fearlessness, and ideological clarity, Janeshwar Mishra championed the cause of youth, workers, and the marginalized both inside Parliament and on the streets.",
  },
  {
    id: "karpoori-thakur",
    nameHi: "जननायक कर्पूरी ठाकुर",
    nameEn: "Jannayak Karpoori Thakur",
    years: "1924 – 1988",
    image: "/images/ideals/karpoori-thakur.webp",
    essenceHi:
      "पितौझिया (अब कर्पूरी ग्राम), समस्तीपुर में जन्मे कर्पूरी ठाकुर बिहार के मुख्यमंत्री रहे। अपनी सादगी, ईमानदारी और पिछड़े व वंचित वर्गों के आरक्षण ढाँचे के लिए उन्हें 'जननायक' कहा गया।",
    essenceEn:
      "Born in Pitaunjhia (now Karpoori Gram), Samastipur, Karpoori Thakur served as Chief Minister of Bihar. He was called \"Jannayak\" for his simplicity, integrity and his reservation framework for backward and marginalised groups.",
    detailsHi:
      "जननायक कर्पूरी ठाकुर ने सामाजिक न्याय, मातृभाषा में शिक्षा और ग़रीबों के सम्मान के लिए ऐतिहासिक निर्णय लिए। उनका सादा जीवन और उच्च विचार आज भी जनसेवा का आदर्श है।",
    detailsEn:
      "Jannayak Karpoori Thakur took historic steps for social justice, mother-tongue education, and dignity of the poor. His austere life and integrity remain a benchmark in public service.",
  },
  {
    id: "jayaprakash-narayan",
    nameHi: "लोकनायक जयप्रकाश नारायण",
    nameEn: "Loknayak Jayaprakash Narayan",
    years: "1902 – 1979",
    image: "/images/ideals/jayaprakash-narayan.webp",
    essenceHi:
      "जयप्रकाश नारायण स्वतंत्रता सेनानी और समाजवादी नेता थे जिन्होंने 1942 के आंदोलन में बड़ी भूमिका निभाई। 1974 में उन्होंने 'संपूर्ण क्रांति' का आह्वान किया, जिसने लोकतंत्र की रक्षा के आंदोलन को दिशा दी।",
    essenceEn:
      "Jayaprakash Narayan was a freedom fighter and socialist leader who played a major role in the 1942 movement. In 1974 he gave the call for \"Sampoorna Kranti\" (Total Revolution), which shaped the movement to defend democracy.",
    detailsHi:
      "लोकनायक जेपी ने सत्ता की बजाय हमेशा जनता और लोकतांत्रिक मूल्यों को सर्वोपरि रखा। भ्रष्टाचार के ख़िलाफ़ और नागरिक स्वतंत्रता के पक्ष में उनका संघर्ष भारतीय लोकतंत्र की धरोहर है।",
    detailsEn:
      "Loknayak JP always placed people's power and democratic values above office. His struggle for civil liberties and accountability remains a cornerstone of Indian democracy.",
  },
  {
    id: "maharana-pratap",
    nameHi: "महाराणा प्रताप",
    nameEn: "Maharana Pratap",
    years: "1540 – 1597",
    image: "/images/ideals/maharana-pratap.webp",
    essenceHi:
      "महाराणा प्रताप मेवाड़ के शासक थे। 1576 के हल्दीघाटी युद्ध और उसके बाद के कठिन वर्षों में भी उन्होंने अपने राज्य के स्वाभिमान की रक्षा का संघर्ष जारी रखा।",
    essenceEn:
      "Maharana Pratap was the ruler of Mewar. Through the Battle of Haldighati in 1576 and the hard years that followed, he kept up the struggle to defend his kingdom's dignity.",
    detailsHi:
      "अदम्य साहस, आत्मसम्मान और मातृभूमि के प्रति समर्पण के प्रतीक महाराणा प्रताप ने हर कठिन परिस्थिति में झुकने के बजाय संघर्ष का मार्ग चुना।",
    detailsEn:
      "A symbol of indomitable courage, self-respect, and devotion to the motherland, Maharana Pratap chose struggle over submission in the face of every adversity.",
  },
  {
    id: "chaudhary-charan-singh",
    nameHi: "चौधरी चरण सिंह",
    nameEn: "Chaudhary Charan Singh",
    years: "1902 – 1987",
    image: "/images/ideals/chaudhary-charan-singh.webp",
    essenceHi:
      "चौधरी चरण सिंह उत्तर प्रदेश के मुख्यमंत्री और बाद में भारत के प्रधानमंत्री रहे। उन्हें किसानों और ग्रामीण अर्थव्यवस्था के सबसे मुखर समर्थकों में गिना जाता है; 2024 में उन्हें मरणोपरांत भारत रत्न से सम्मानित किया गया।",
    essenceEn:
      "Chaudhary Charan Singh served as Chief Minister of Uttar Pradesh and later as Prime Minister of India. He is regarded as one of the most vocal champions of farmers and the rural economy, and was posthumously awarded the Bharat Ratna in 2024.",
    detailsHi:
      "देश की समृद्धि का रास्ता खेत और खलिहान से होकर गुज़रता है। चौधरी साहब का यह सिद्धांत आज भी किसान हितैषी नीतियों का आधार है।",
    detailsEn:
      "The path to the nation's prosperity passes through its fields and villages. Chaudhary Sahab's guiding principle remains the foundation of pro-farmer policy.",
  },
];
