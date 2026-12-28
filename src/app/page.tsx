import FaqSection from "@/components/home/FaqSection";
import KeyFacts from "@/components/home/KeyFacts";
import { faqs, LAST_UPDATED, officialSources } from "@/data/faq";
import { getRequestLang, hindiPath, OG_IMAGE, PAGES, pageMetadata, SITE_NAME, SITE_URL } from "@/lib/seo";
import HeroSlider from "@/components/home/HeroSlider";
import AboutSection from "@/components/home/AboutSection";
import ConnectSection from "@/components/home/ConnectSection";
import JourneySlider from "@/components/home/JourneySlider";
import IdealsSection from "@/components/home/IdealsSection";
import DirectCardsSection from "@/components/home/DirectCardsSection";
import MediaPreviewSection from "@/components/home/MediaPreviewSection";
import SocialMediaSection from "@/components/home/SocialMediaSection";

export const generateMetadata = () => pageMetadata("/");

export default async function HomePage() {
  const lang = await getRequestLang();
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: lang,
    mainEntity: faqs.map((faq) => ({ "@type": "Question", name: faq[lang].q, acceptedAnswer: { "@type": "Answer", text: faq[lang].a } })),
  };

  const team = { "@type": "Organization", name: `Team ${SITE_NAME}`, url: SITE_URL };
  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: PAGES["/"][lang].title,
    description: PAGES["/"][lang].description,
    url: `${SITE_URL}${lang === "hi" ? hindiPath("/") : "/"}`,
    inLanguage: lang,
    dateModified: LAST_UPDATED,
    author: team,
    publisher: team,
    about: { "@type": "Person", name: SITE_NAME },
    primaryImageOfPage: `${SITE_URL}${OG_IMAGE.url}`,
    citation: officialSources.map((source) => source.url),
  };

  return (
    <div>
      <link rel="canonical" href={`${SITE_URL}${lang === "hi" ? hindiPath("/") : "/"}`} />
      <link rel="alternate" hrefLang="en" href={`${SITE_URL}/`} />
      <link rel="alternate" hrefLang="hi" href={`${SITE_URL}${hindiPath("/")}`} />
      <link rel="alternate" hrefLang="x-default" href={`${SITE_URL}/`} />
      <HeroSlider />
      <AboutSection />
      <ConnectSection />
      <JourneySlider />
      <DirectCardsSection />
      <IdealsSection />
      <MediaPreviewSection />
      <SocialMediaSection />
      <KeyFacts />
      <FaqSection />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </div>
  );
}
