"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface PageHeroProps {
  breadcrumb: string;
  title: string;
  subtitle: string;
  image?: string;
  dark?: boolean;
}

export default function PageHero({
  breadcrumb,
  title,
  subtitle,
  image,
  dark = false,
}: PageHeroProps) {
  const { lang } = useLanguage();

  return (
    <section
      className={`relative overflow-hidden ${
        dark
          ? "bg-gradient-to-br from-sp-crimson-deep via-[#5f0c14] to-[#2c0508] text-white"
          : "bg-gradient-to-br from-cream via-ivory to-tint text-ink"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className={image ? "lg:col-span-7 space-y-4" : "lg:col-span-10 space-y-4"}>
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-medium">
              <Link
                href="/"
                className={dark ? "text-white/75 hover:text-white" : "text-muted hover:text-sp-red"}
              >
                {lang === "en" ? "Home" : "होम"}
              </Link>
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
              <span className={dark ? "text-white" : "text-sp-red"}>{breadcrumb}</span>
            </nav>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl leading-tight">
              {title}
            </h1>


            <p
              className={`text-base sm:text-lg max-w-2xl leading-relaxed ${
                dark ? "text-white/85" : "text-ink-soft"
              }`}
            >
              {subtitle}
            </p>
          </div>

          {image && (
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden shadow-xl border-2 border-sp-green/40 aspect-[4/3]">
                <img
                  src={image}
                  alt={title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="sp-split-rule" />
    </section>
  );
}
