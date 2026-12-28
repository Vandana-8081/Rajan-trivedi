import { getRequestLang, hindiPath, pageMetadata, SITE_URL } from "@/lib/seo";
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
    </div>
  );
}
