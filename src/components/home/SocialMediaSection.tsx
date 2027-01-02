"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { useLanguage } from "@/context/LanguageContext";
import type { SocialFeed } from "@/types/social";

// Token के बिना दिखने वाली Facebook posts: नई post दिखानी हो तो उसका link सबसे ऊपर जोड़ें
const facebookVideos = [
  "https://www.facebook.com/Rajantrivedii/videos/1209721118283101/",
  "https://www.facebook.com/Rajantrivedii/videos/1589616853190642/",
  "https://www.facebook.com/reel/1877744110035941/",
];

export default function SocialMediaSection() {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  const fbUrl =
    siteConfig.socialChannels.find((s) => s.platform === "Facebook")?.url ||
    "https://www.facebook.com/Rajantrivedii";
  const igUrl =
    siteConfig.socialChannels.find((s) => s.platform === "Instagram")?.url ||
    "https://www.instagram.com/rajan.trivedi.585";

  const [feed, setFeed] = useState<SocialFeed | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/social")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: SocialFeed | null) => {
        if (active && data) setFeed(data);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  // Facebook का embed तय चौड़ाई माँगता है, इसलिए card की चौड़ाई नापते हैं
  const listRef = useRef<HTMLDivElement>(null);
  const [embedWidth, setEmbedWidth] = useState(0);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const measure = () => setEmbedWidth(Math.min(500, Math.floor(el.clientWidth)));
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    measure();
    return () => observer.disconnect();
  }, [feed]);

  // Token लगा हो तो ताज़ा posts अपने आप, वरना ऊपर दिए links
  const fbItems = (feed?.facebook ?? []).map((p) => ({
    url: p.url,
    title: p.text || (isEn ? "Facebook post" : "Facebook पोस्ट"),
    meta: new Date(p.date).toLocaleDateString(isEn ? "en-IN" : "hi-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }),
    image: p.image,
  }));

  return (
    <section className="surface-cream py-16 sm:py-20 border-t border-line">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <h2 className="font-serif text-3xl sm:text-4xl text-ink">
            {isEn ? "Latest from Social Media" : "सोशल मीडिया से ताज़ा अपडेट"}
          </h2>
          <p className="!text-center text-ink-soft text-sm sm:text-base mt-2">
            {isEn
              ? "Live updates, recent posts, and outreach highlights from Facebook and Instagram."
              : "Facebook और Instagram से ताज़ा अपडेट, पोस्ट और जनसंपर्क की झलकियाँ।"}
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1: Facebook Live Header + Posts */}
          <div className="bg-white rounded-3xl border border-line shadow-sm overflow-hidden flex flex-col min-h-[540px]">
            <div className="px-5 py-3.5 border-b border-line flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-[#1877F2] text-white flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                    <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.7V5c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1V11H7.8v3h2.6v8h3.1z" />
                  </svg>
                </span>
                <span className="font-semibold text-sm text-ink">Facebook</span>
              </div>
              <a
                href={fbUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-ink-soft hover:text-sp-red"
              >
                <span>{isEn ? "Open page" : "पेज खोलें"}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="p-4 flex-1 flex flex-col gap-3">
              {fbItems.length === 0 ? (
                <div ref={listRef} className="h-[500px] overflow-y-auto overflow-x-hidden space-y-3">
                  {embedWidth > 0 &&
                    facebookVideos.map((link) => (
                      <iframe
                        key={link}
                        title="Rajan Trivedi Facebook post"
                        src={`https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(link)}&width=${embedWidth}&show_text=true`}
                        width={embedWidth}
                        height={Math.round(embedWidth * 0.573) + 125}
                        className="block mx-auto border-0"
                        allow="encrypted-media; picture-in-picture; web-share"
                        allowFullScreen
                        loading="lazy"
                      />
                    ))}
                </div>
              ) : (
              <div className="flex-1 flex flex-col justify-between divide-y divide-line">
                {fbItems.map((post) => (
                  <a
                    key={post.url}
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 flex items-center gap-3 group"
                  >
                    {post.image && (
                      <img
                        src={post.image}
                        alt=""
                        loading="lazy"
                        className="w-14 h-14 rounded-xl object-cover shrink-0"
                      />
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-semibold text-[#1877F2]">{post.meta}</p>
                      <p className="text-left text-sm font-medium text-ink line-clamp-2 group-hover:text-sp-red transition-colors">
                        {post.title}
                      </p>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-muted shrink-0 group-hover:text-sp-red" />
                  </a>
                ))}
              </div>
              )}
            </div>
          </div>

          {/* Card 2: Instagram Direct Embed */}
          <div className="bg-white rounded-3xl border border-line shadow-sm overflow-hidden flex flex-col min-h-[540px]">
            <div className="px-5 py-3.5 border-b border-line flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#f58529] via-[#dd2a7b] to-[#8134af] text-white flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="2" aria-hidden="true">
                    <rect x="2" y="2" width="20" height="20" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
                  </svg>
                </span>
                <span className="font-semibold text-sm text-ink">Instagram</span>
              </div>
              <a
                href={igUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-ink-soft hover:text-sp-red"
              >
                <span>{isEn ? "Open profile" : "प्रोफ़ाइल देखें"}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="p-3 bg-white flex-1">
              <iframe
                title="Rajan Trivedi Instagram Live Updates"
                src="https://www.instagram.com/rajan.trivedi.585/embed"
                className="w-full h-[500px] border-0 rounded-xl"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
