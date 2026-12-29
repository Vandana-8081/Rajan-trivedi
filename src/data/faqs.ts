import type { PagePath } from "@/lib/seo";

// Questions shown at the foot of each page and sent to search engines as FAQPage data.
// Keep every answer true to what the website itself says.
export const faqUpdated = "2026-12-29";

export const faqs: Record<PagePath, { hi: [string, string]; en: [string, string] }[]> = {
  "/": [
    { hi: ["राजन त्रिवेदी कौन हैं?", "राजन त्रिवेदी समाजवादी पार्टी के नेता हैं। वे उन्नाव ज़िले की बीघापुर तहसील के ग्राम ससान से हैं और 166 भगवंत नगर विधानसभा क्षेत्र में सक्रिय हैं।"], en: ["Who is Rajan Trivedi?", "Rajan Trivedi is a Samajwadi Party leader from Sasan village in Bighapur tehsil, Unnao district, active in the 166 Bhagwant Nagar assembly constituency."] },
    { hi: ["राजन त्रिवेदी किस क्षेत्र में काम करते हैं?", "वे उत्तर प्रदेश के उन्नाव ज़िले के 166 भगवंत नगर विधानसभा क्षेत्र में जनसंपर्क और जनसेवा का काम करते हैं।"], en: ["Where does Rajan Trivedi work?", "He does public outreach and public service in the 166 Bhagwant Nagar assembly constituency of Unnao district, Uttar Pradesh."] },
    { hi: ["राजन त्रिवेदी की मुख्य प्राथमिकताएँ क्या हैं?", "छह प्राथमिकताएँ हैं: कृषि और शारदा नहर, छुट्टा पशुओं से राहत, युवा-शिक्षा-खेल, स्वास्थ्य सुविधा, सड़क और पुल, तथा धार्मिक पर्यटन।"], en: ["What are Rajan Trivedi’s main priorities?", "There are six: agriculture and the Sharda canal, relief from stray cattle, youth, education and sports, healthcare, roads and bridges, and religious tourism."] },
  ],
  "/about": [
    { hi: ["राजन त्रिवेदी कहाँ के रहने वाले हैं?", "राजन त्रिवेदी ग्राम ससान, पोस्ट बेहटा भवानी, तहसील बीघापुर, ज़िला उन्नाव, उत्तर प्रदेश के निवासी हैं।"], en: ["Where is Rajan Trivedi from?", "Rajan Trivedi is from Sasan village, Post Behta Bhawani, Tehsil Bighapur, District Unnao, Uttar Pradesh."] },
    { hi: ["राजन त्रिवेदी ने शिक्षा कहाँ से प्राप्त की?", "गाँव में शुरुआती पढ़ाई के बाद वे लखनऊ विश्वविद्यालय से जुड़े।"], en: ["Where did Rajan Trivedi study?", "After early schooling in his village, he attended the University of Lucknow."] },
    { hi: ["राजन त्रिवेदी किस पार्टी से जुड़े हैं?", "वे समाजवादी पार्टी से जुड़े हैं।"], en: ["Which party does Rajan Trivedi belong to?", "He belongs to the Samajwadi Party."] },
  ],
  "/public-life": [
    { hi: ["राजन त्रिवेदी का जनसंपर्क कैसे होता है?", "गाँव की चौपाल में लोगों से सीधी बातचीत, उनके सवालों को उठाना और कार्यकर्ताओं को गाँव-गाँव तक जोड़ना उनके जनसंपर्क का हिस्सा है।"], en: ["How does Rajan Trivedi reach out to people?", "Through direct conversations at village chaupals, raising people’s questions and bringing party workers together in villages."] },
    { hi: ["भगवंत नगर के कौन से मुद्दे उठाए जाते हैं?", "नहर में पानी, अस्पताल में डॉक्टर, गढ़ेवा पुल और युवाओं का रोज़गार जैसे बुनियादी मुद्दे।"], en: ["Which Bhagwant Nagar issues are raised?", "Basic issues such as water in the canals, doctors in the hospital, the Gadhewa bridge and jobs for young people."] },
  ],
  "/ideals": [
    { hi: ["राजन त्रिवेदी के आदर्श कौन हैं?", "नेताजी मुलायम सिंह यादव, डॉ. राम मनोहर लोहिया, डॉ. भीमराव आंबेडकर और लोकनायक जयप्रकाश नारायण जैसे नेता व विचारक उनकी प्रेरणा हैं।"], en: ["Who inspires Rajan Trivedi?", "Leaders and thinkers such as Netaji Mulayam Singh Yadav, Dr. Ram Manohar Lohia, Dr. Bhimrao Ambedkar and Lok Nayak Jayaprakash Narayan."] },
    { hi: ["पीडीए का क्या अर्थ है?", "पीडीए का अर्थ है पिछड़ा, दलित और अल्पसंख्यक। यह इन समाजों की भागीदारी और अधिकार पर ज़ोर देता है।"], en: ["What does PDA mean?", "PDA stands for Pichhda (backward classes), Dalit and Alpsankhyak (minorities). It stresses their participation and rights."] },
  ],
  "/vision-2027": [
    { hi: ["भगवंत नगर विज़न 2027 क्या है?", "यह भगवंत नगर की ज़रूरतों पर आधारित राजन त्रिवेदी के छह संकल्प हैं। ये वादे और प्राथमिकताएँ हैं, पूरे हो चुके काम नहीं।"], en: ["What is Vision 2027 for Bhagwant Nagar?", "It is a set of six pledges by Rajan Trivedi based on the needs of Bhagwant Nagar. They are priorities and promises, not completed work."] },
    { hi: ["विज़न 2027 में कौन से छह संकल्प हैं?", "कृषि और शारदा नहर, छुट्टा पशुओं से राहत, युवा-शिक्षा-खेल, स्वास्थ्य सुविधा, सड़क और पुल, तथा धार्मिक पर्यटन।"], en: ["What are the six pledges in Vision 2027?", "Agriculture and the Sharda canal, stray cattle relief, youth, education and sports, healthcare, roads and bridges, and religious tourism."] },
  ],
  "/media": [
    { hi: ["राजन त्रिवेदी की तस्वीरें कहाँ देखें?", "इस मीडिया पेज पर जनसंपर्क, अभियान और कार्यक्रमों की तस्वीरें देखी जा सकती हैं।"], en: ["Where can I see photos of Rajan Trivedi?", "This media page shows photos from public outreach, campaigns and programmes."] },
    { hi: ["राजन त्रिवेदी को सोशल मीडिया पर कैसे फ़ॉलो करें?", "पेज के नीचे दिए Facebook, Instagram और X के आइकन से उनके आधिकारिक अकाउंट खोले जा सकते हैं।"], en: ["How can I follow Rajan Trivedi on social media?", "Use the Facebook, Instagram and X icons at the bottom of the page to open the official accounts."] },
  ],
  "/e-card": [
    { hi: ["शुभकामना ई-कार्ड कैसे बनाएँ?", "अवसर चुनें, अपना नाम और फ़ोटो जोड़ें, फिर तैयार कार्ड डाउनलोड करें या साझा करें।"], en: ["How do I make a greeting e-card?", "Choose an occasion, add your name and photo, then download or share the finished card."] },
    { hi: ["क्या ई-कार्ड WhatsApp पर भेजा जा सकता है?", "हाँ, तैयार कार्ड को डाउनलोड करके या साझा करने के विकल्प से WhatsApp पर भेजा जा सकता है।"], en: ["Can I send the e-card on WhatsApp?", "Yes. Download the finished card, or use the share option, to send it on WhatsApp."] },
  ],
  "/team": [
    { hi: ["टीम राजन त्रिवेदी से कौन जुड़ सकता है?", "जो लोग अपने गाँव और बूथ पर स्वयंसेवक के रूप में काम करना चाहते हैं, वे टीम से जुड़ सकते हैं।"], en: ["Who can join Team Rajan Trivedi?", "People who want to volunteer for their village and booth can join the team."] },
    { hi: ["क्या सदस्यता फ़ॉर्म में आधार या बैंक की जानकारी देनी होती है?", "नहीं। यह वेबसाइट आधार संख्या, बैंक विवरण या OTP नहीं माँगती।"], en: ["Does the form ask for Aadhaar or bank details?", "No. This website does not ask for Aadhaar numbers, bank details or OTPs."] },
  ],
  "/contact": [
    { hi: ["राजन त्रिवेदी से कैसे संपर्क करें?", "संपर्क पेज पर दिया संदेश फ़ॉर्म भरें या उनके आधिकारिक सोशल मीडिया अकाउंट पर लिखें।"], en: ["How can I contact Rajan Trivedi?", "Fill in the message form on the contact page or write to the official social media accounts."] },
    { hi: ["कार्यालय का पता क्या है?", "ग्राम ससान, पोस्ट बेहटा भवानी, तहसील बीघापुर, ज़िला उन्नाव, उत्तर प्रदेश।"], en: ["What is the office address?", "Village Sasan, Post Behta Bhawani, Tehsil Bighapur, District Unnao, Uttar Pradesh."] },
  ],
  "/blogs": [
    { hi: ["इन लेखों के विषय क्या हैं?", "सामाजिक न्याय, पीडीए, किसान, युवा, शिक्षा, महिला सशक्तिकरण, सार्वजनिक स्वास्थ्य और ग्रामीण विकास।"], en: ["What topics do these articles cover?", "Social justice, PDA, farming, youth, education, women’s empowerment, public health and rural development."] },
    { hi: ["ये लेख कौन लिखता है?", "ये लेख टीम राजन त्रिवेदी की ओर से लिखे गए हैं।"], en: ["Who writes these articles?", "The articles are written on behalf of Team Rajan Trivedi."] },
  ],
  "/privacy": [
    { hi: ["संपर्क फ़ॉर्म की जानकारी का क्या उपयोग होता है?", "संपर्क फ़ॉर्म की जानकारी केवल आपकी समस्या के समाधान या संवाद के लिए उपयोग होती है।"], en: ["How is contact form information used?", "It is used only to respond to your enquiry or resolve your issue."] },
    { hi: ["क्या मैं अपनी जानकारी हटवा सकता हूँ?", "हाँ, आप कभी भी अपनी जानकारी हटवाने का अनुरोध कर सकते हैं।"], en: ["Can I have my information removed?", "Yes, you can request removal of your information at any time."] },
  ],
};
