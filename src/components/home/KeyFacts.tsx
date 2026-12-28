"use client";

import { useLanguage } from "@/context/LanguageContext";
import { LAST_UPDATED } from "@/data/faq";

// सिर्फ़ वही तथ्य जो परिचय पेज पर पहले से हैं। Search और AI जवाब इसी सार को पढ़ते हैं।
const content = {
  en: {
    title: "Rajan Trivedi at a Glance",
    summary:
      "Rajan Trivedi is a Samajwadi Party leader from Sasan village in Bighapur tehsil, Unnao district, Uttar Pradesh. He is active in the 166 Bhagwant Nagar assembly constituency.",
    caption: "Key facts",
    facts: [
      ["Name", "Rajan Trivedi"],
      ["Party", "Samajwadi Party"],
      ["Constituency", "166 Bhagwant Nagar, Unnao"],
      ["Village", "Sasan, Post Behta Bhawani, Tehsil Bighapur"],
      ["Education", "University of Lucknow"],
      ["Birthday", "6 June"],
    ],
    question: "What are Rajan Trivedi's priorities for Bhagwant Nagar?",
    priorities: [
      "Farming and the Sharda canal",
      "Relief from stray cattle",
      "Youth, education and sports",
      "Healthcare",
      "Roads and bridges",
      "Religious tourism",
    ],
    byline: "Published by Team Rajan Trivedi. Last updated:",
  },
  hi: {
    title: "राजन त्रिवेदी एक नज़र में",
    summary:
      "राजन त्रिवेदी उत्तर प्रदेश के उन्नाव ज़िले की बीघापुर तहसील के ग्राम ससान से समाजवादी पार्टी के नेता हैं। वे 166 भगवंत नगर विधानसभा में सक्रिय हैं।",
    caption: "मुख्य तथ्य",
    facts: [
      ["नाम", "राजन त्रिवेदी"],
      ["दल", "समाजवादी पार्टी"],
      ["विधानसभा", "166 भगवंत नगर, उन्नाव"],
      ["गाँव", "ससान, पोस्ट बेहटा भवानी, तहसील बीघापुर"],
      ["शिक्षा", "लखनऊ विश्वविद्यालय"],
      ["जन्मदिन", "6 जून"],
    ],
    question: "भगवंत नगर के लिए राजन त्रिवेदी की प्राथमिकताएँ क्या हैं?",
    priorities: ["कृषि और शारदा नहर", "छुट्टा पशुओं से राहत", "युवा, शिक्षा और खेल", "स्वास्थ्य", "सड़क और पुल", "धार्मिक पर्यटन"],
    byline: "प्रकाशक: टीम राजन त्रिवेदी। अंतिम अपडेट:",
  },
};

export default function KeyFacts() {
  const { lang } = useLanguage();
  const text = content[lang];
  const date = new Date(LAST_UPDATED).toLocaleDateString(lang === "en" ? "en-IN" : "hi-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h2 className="text-center font-serif text-3xl text-ink sm:text-4xl">{text.title}</h2>
        <p className="mt-4 text-ink-soft">{text.summary}</p>

        <table className="mt-6 w-full border-collapse text-sm">
          <caption className="sr-only">{text.caption}</caption>
          <tbody>
            {text.facts.map(([label, value]) => (
              <tr key={label} className="border-b border-line">
                <th scope="row" className="w-2/5 py-2.5 pr-4 text-left font-semibold text-ink">
                  {label}
                </th>
                <td className="py-2.5 text-ink-soft">{value}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h3 className="mt-8 font-serif text-2xl text-ink">{text.question}</h3>
        <ol className="mt-3 grid list-decimal gap-x-8 gap-y-1 pl-5 text-ink-soft sm:grid-cols-2">
          {text.priorities.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>

        <p className="mt-6 text-xs text-muted">
          {text.byline} <time dateTime={LAST_UPDATED}>{date}</time>
        </p>
      </div>
    </section>
  );
}
