"use client";

import Link from "next/link";
import { ExternalLink, MapPin, MessageSquare } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { useLanguage } from "@/context/LanguageContext";
import InstallApp from "@/components/layout/InstallApp";

const footerLinkLabelsEn: Record<string, string> = {
  "/": "Home",
  "/about": "About",
  "/public-life": "Public Life",
  "/blogs": "Blogs",
  "/ideals": "Our Ideals",
  "/e-card": "E-Card",
  // "/vision-2027": "Vision 2027",
  "/media": "Media",
  "/team": "Join Team",
  "/contact": "Contact",
  // "/privacy": "Privacy Policy",
};

export default function Footer() {
  const { lang, setLang } = useLanguage();
  const isEn = lang === "en";

  const fbUrl =
    siteConfig.socialChannels.find((s) => s.platform === "Facebook")?.url ||
    "https://www.facebook.com/Rajantrivedii";
  const igUrl =
    siteConfig.socialChannels.find((s) => s.platform === "Instagram")?.url ||
    "https://www.instagram.com/rajan.trivedi.585";
  const xUrl =
    siteConfig.socialChannels.find((s) => s.platform.startsWith("X"))?.url ||
    "https://x.com/RajantrivediSP";

  return (
    <footer className="relative footer-crimson text-white">
      <svg
        viewBox="0 0 1440 40"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-6 md:-top-9 block h-[calc(1.5rem+1px)] w-full md:h-[calc(2.25rem+1px)]"
      >
        <path d="M0 40V22C240 4 480 36 720 22S1200 6 1440 24V40Z" fill="#4a0a10" />
        <path
          d="M0 22C240 4 480 36 720 22S1200 6 1440 24"
          fill="none"
          stroke="rgba(127, 23, 37, 0.35)"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pb-5 border-b border-white/15">
          {/* Left Column (4 cols): Logo + Tagline + Social Icons */}
          <div className="md:col-span-4 space-y-3">
            <Link
              href="/"
              className="inline-block px-4 py-2.5 rounded-xl bg-white shadow-md"
              aria-label={isEn ? "Rajan Trivedi" : siteConfig.leaderName}
            >
              <img
                src="/images/rajan-trivedi-logo.png"
                alt={isEn ? "Rajan Trivedi" : siteConfig.leaderName}
                className="h-9 w-auto object-contain"
              />
            </Link>

            <p className="max-w-xs !text-left text-sm leading-7 text-white/85">
              {isEn
                ? "Village Sasan • Socialist Ideology • Public Service"
                : "ग्राम ससान • समाजवादी विचारधारा • जनसेवा"}
            </p>

            <div className="flex items-center gap-3 pt-1">
              <a
                href={igUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-12 h-12 rounded-full border border-white/25 flex items-center justify-center text-white/90 hover:bg-white/15 hover:text-white transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
                </svg>
              </a>
              <a
                href={fbUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-12 h-12 rounded-full border border-white/25 flex items-center justify-center text-white/90 hover:bg-white/15 hover:text-white transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                  <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.7V5c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1V11H7.8v3h2.6v8h3.1z" />
                </svg>
              </a>
              <a
                href={xUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="w-12 h-12 rounded-full border border-white/25 flex items-center justify-center text-white/90 hover:bg-white/15 hover:text-white transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                  <path d="M18.244 2H21.5l-7.11 8.13L22.75 22h-6.54l-5.12-6.7L5.22 22H1.96l7.6-8.69L1.5 2h6.7l4.63 6.12L18.244 2zm-1.14 18h1.8L7.23 3.9H5.3L17.104 20z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Middle Column (4 cols): Key Pages */}
          <div className="md:col-span-4">
            <h3 className="mb-3 text-lg font-bold uppercase tracking-wide text-white">
              {isEn ? "Key Pages" : "महत्वपूर्ण लिंक"}
            </h3>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-base">
              <li>
                <Link href="/" className="text-white/80 hover:text-white transition-colors">
                  {isEn ? "Home" : "होम"}
                </Link>
              </li>
              {siteConfig.footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    {isEn ? footerLinkLabelsEn[link.href] || link.label : link.label}
                  </Link>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => setLang(isEn ? "hi" : "en")}
                  className="text-white/80 hover:text-white transition-colors text-left"
                >
                  {isEn ? "हिंदी" : "English"}
                </button>
              </li>
            </ul>
          </div>

          {/* Right Column (4 cols): Contact */}
          <div className="md:col-span-4">
            <h3 className="mb-3 text-lg font-bold uppercase tracking-wide text-white">
              {isEn ? "Contact" : "संपर्क"}
            </h3>
            <ul className="space-y-2 text-base leading-7 text-white/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-5 h-5 text-sp-green shrink-0 mt-1" />
                <span>
                  {isEn
                    ? "Village Sasan, Post Behta Bhawani, Tehsil Bighapur, Dist. Unnao (UP)"
                    : siteConfig.campOffice.address}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageSquare className="w-5 h-5 text-sp-green shrink-0" />
                <Link
                  href="/contact"
                  className="hover:text-white underline-offset-4 hover:underline transition-colors"
                >
                  {isEn ? "166 Bhagwant Nagar · Contact Us" : "166 भगवंत नगर · संपर्क करें"}
                </Link>
              </li>
            </ul>

            <div className="mt-4">
              <InstallApp />
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-4 flex flex-col items-start lg:items-center gap-3 text-xs text-white/75 lg:grid lg:grid-cols-[1fr_auto_1fr]">
          <p>{isEn ? "© 2026 Rajan Trivedi. All rights reserved." : siteConfig.copyright}</p>
          <a
            href="https://praibadvisors.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="order-first lg:order-none self-center whitespace-nowrap inline-flex items-center gap-2 rounded-full border border-white/25 px-4 sm:px-5 py-1.5 transition-colors hover:bg-white/10"
          >
            {isEn ? "Designed & Developed by" : "डिज़ाइन और विकास:"}
            <strong className="font-bold text-white">PRAIB Advisors</strong>
            <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
          </a>
          <span className="lg:justify-self-end lg:pr-20">{isEn ? "Uttar Pradesh · India" : "उत्तर प्रदेश · भारत"}</span>
        </div>
      </div>
    </footer>
  );
}
