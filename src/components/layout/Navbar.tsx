"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { useLanguage } from "@/context/LanguageContext";

const navLabelsEn: Record<string, string> = {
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
};

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang, setLang } = useLanguage();

  return (
    <header className="sticky top-0 z-50 bg-ivory/95 backdrop-blur-md border-b border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 py-3 flex items-center justify-between gap-2 lg:gap-4">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center group shrink-0" aria-label={lang === "en" ? "Rajan Trivedi Home" : siteConfig.leaderName}>
          <img
            src="/images/rajan-trivedi-logo.png"
            alt={lang === "en" ? "Rajan Trivedi" : siteConfig.leaderName}
            className="h-12 lg:h-11 w-auto object-contain"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-3 xl:gap-5" aria-label="Primary navigation">
          {siteConfig.navLinks.map((link) => {
            const isActive =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-xs xl:text-sm font-medium py-1 whitespace-nowrap transition-colors border-b-2 ${
                  isActive
                    ? "text-sp-red border-sp-red"
                    : "text-ink-soft border-transparent hover:text-sp-red"
                }`}
              >
                {lang === "en" ? navLabelsEn[link.href] || link.label : link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Switcher, CTA & Mobile Toggle */}
        <div className="flex items-center gap-3">
          {/* Language Switcher (हिंदी | EN) */}
          <div
            className="inline-flex items-center rounded-full bg-white border border-line px-2.5 py-1 text-xs font-medium shadow-sm"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => setLang("hi")}
              className={`px-1.5 py-0.5 rounded transition-colors ${
                lang === "hi" ? "font-bold text-sp-red" : "text-muted hover:text-ink"
              }`}
            >
              हिंदी
            </button>
            <span className="text-line px-0.5">|</span>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`px-1.5 py-0.5 rounded transition-colors ${
                lang === "en" ? "font-bold text-sp-red" : "text-muted hover:text-ink"
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden inline-flex items-center justify-center p-2 rounded-lg border border-line bg-white text-sm font-medium text-ink hover:border-sp-red transition-colors"
            aria-label={lang === "en" ? "Open menu" : "मेन्यू खोलें"}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-line px-4 py-4 space-y-2 shadow-lg">
          {siteConfig.navLinks.map((link) => {
            const isActive =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive ? "bg-cream text-sp-red" : "text-ink-soft hover:bg-ivory"
                }`}
              >
                {lang === "en" ? navLabelsEn[link.href] || link.label : link.label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
