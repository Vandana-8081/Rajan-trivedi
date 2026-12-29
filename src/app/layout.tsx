import type { Metadata } from "next";
import "./globals.css";
import { siteConfig } from "@/data/siteConfig";
import { getRequestLang, OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/seo";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AssistantWidget from "@/components/assistant/AssistantWidget";
import PageSchema from "@/components/seo/PageSchema";
import Hyphenation from "@/components/layout/Hyphenation";
import { LanguageProvider } from "@/context/LanguageContext";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: siteConfig.seo.title,
  description: siteConfig.seo.description,
  keywords: siteConfig.seo.keywords,
  authors: [{ name: `Team ${SITE_NAME}`, url: SITE_URL }],
  publisher: `Team ${SITE_NAME}`,
  openGraph: {
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    siteName: SITE_NAME,
    locale: "en_IN",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: { card: "summary_large_image", title: siteConfig.seo.title, description: siteConfig.seo.description, images: [OG_IMAGE.url] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
};

// Google को बताने के लिए कि यह वेबसाइट किस व्यक्ति की है
const siteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: SITE_URL,
  inLanguage: ["en", "hi"],
  about: { "@id": `${SITE_URL}/#person` },
  publisher: { "@type": "Organization", name: `Team ${SITE_NAME}`, url: SITE_URL },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  description: "Samajwadi Party leader from Sasan village, Unnao, active in the 166 Bhagwant Nagar assembly constituency.",
  knowsAbout: ["Agriculture and irrigation", "Youth and education", "Public health", "Rural development", "Social justice"],
  name: SITE_NAME,
  alternateName: "राजन त्रिवेदी",
  url: SITE_URL,
  image: `${SITE_URL}${OG_IMAGE.url}`,
  jobTitle: "Leader of Samajwadi Party",
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of Lucknow" },
  affiliation: { "@type": "Organization", name: "Samajwadi Party" },
  address: { "@type": "PostalAddress", addressLocality: "Sasan, Bighapur, Unnao", addressRegion: "Uttar Pradesh", addressCountry: "IN" },
  sameAs: siteConfig.socialChannels.map((channel) => channel.url),
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const lang = await getRequestLang();

  return (
    <html lang={lang}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Karma:wght@400;500;600;700&family=Playfair+Display:wght@700;800&family=Rozha+One&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-ivory text-ink antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([personSchema, siteSchema]) }} />
        <LanguageProvider initialLang={lang}>
          <Navbar />
          <main className="flex-1">
            {children}
            <PageSchema />
          </main>
          <Footer />
          <AssistantWidget />
          <Hyphenation />
        </LanguageProvider>
      </body>
    </html>
  );
}
