"use client";

import { useEffect, useRef } from "react";
import { ExternalLink, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export interface Detail {
  image?: string;
  place?: string;
  title: string;
  tag: string;
  date?: string;
  lead?: string;
  summary: string;
  points?: string[];
  objective?: string;
  cta?: { label: string; href: string };
}

// Native <dialog> gives focus trapping and Escape to close
export default function DetailDialog({ detail, onClose }: { detail: Detail | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const { lang } = useLanguage();
  const isEn = lang === "en";

  useEffect(() => {
    const dialog = ref.current;
    if (!detail || !dialog) return;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
      dialog.close();
    };
  }, [detail]);

  if (!detail) return null;

  return (
    <dialog
      ref={ref}
      aria-labelledby="activity-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="m-auto w-[calc(100%-2rem)] max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white p-0 text-ink shadow-2xl backdrop:bg-black/70"
    >
      <div className="relative">
        {detail.image ? (
          <img src={detail.image} alt={detail.title} className="w-full max-h-[55vh] object-contain bg-ink" />
        ) : (
          <div className="h-16 footer-crimson" />
        )}
        <button
          type="button"
          onClick={onClose}
          aria-label={isEn ? "Close" : "बंद करें"}
          className="absolute right-3 top-3 w-10 h-10 rounded-full bg-black/70 hover:bg-sp-red text-white flex items-center justify-center transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
      <div className="p-6 sm:p-8 space-y-4">
        <p className="text-xs font-semibold text-sp-red">
          {[detail.tag, detail.date, detail.place, detail.lead].filter(Boolean).join(" · ")}
        </p>
        <h2 id="activity-title" className="font-serif text-2xl sm:text-3xl leading-[1.4]">
          {detail.title}
        </h2>
        <p className="text-ink-soft leading-relaxed">{detail.summary}</p>
        {detail.points && (
          <ul className="space-y-2 text-sm">
            {detail.points.map((point) => (
              <li key={point} className="rounded-lg border border-line bg-ivory px-3 py-2">
                {point}
              </li>
            ))}
          </ul>
        )}
        {detail.objective && (
          <p className="border-t border-line pt-4 text-sm text-ink-soft">
            <strong className="text-ink">{isEn ? "Objective: " : "उद्देश्य: "}</strong>
            {detail.objective}
          </p>
        )}
        {detail.cta && (
          <a
            href={detail.cta.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-sp-crimson hover:bg-sp-red text-white text-sm font-semibold"
          >
            {detail.cta.label}
            <ExternalLink className="w-4 h-4" />
          </a>
        )}
      </div>
    </dialog>
  );
}
