"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type Lang = "hi" | "en";

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
});

export function LanguageProvider({ children, initialLang = "en" }: { children: ReactNode; initialLang?: Lang }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  useEffect(() => {
    // URL में ?lang=hi हो तो वही भाषा रहे, पुरानी पसंद उसे न बदले
    if (new URLSearchParams(window.location.search).get("lang") === "hi") return;

    const saved = localStorage.getItem("site_lang");
    if (saved === "en" || saved === "hi") {
      setLangState(saved);
      document.documentElement.lang = saved;
    }
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    localStorage.setItem("site_lang", next);
    document.documentElement.lang = next;

    const url = new URL(window.location.href);
    if (next === "hi") url.searchParams.set("lang", "hi");
    else url.searchParams.delete("lang");
    window.history.replaceState(null, "", url);
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
