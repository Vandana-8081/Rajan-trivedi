"use client";

import { useEffect } from "react";
import { hyphenateSync } from "hyphen/en-us";
import { useLanguage } from "@/context/LanguageContext";

const SOFT_HYPHEN = "\u00AD";

// Justified English paragraphs पर शब्दों के बीच बड़े gap न आएँ, इसलिए लंबे शब्दों में soft hyphen जोड़ते हैं।
export default function Hyphenation() {
  const { lang } = useLanguage();

  useEffect(() => {
    if (lang !== "en") return;

    const apply = () => {
      document.querySelectorAll("main p, footer p").forEach((paragraph) => {
        // Center या left वाले text में शब्द तोड़ने की ज़रूरत नहीं
        if (getComputedStyle(paragraph).textAlign !== "justify") return;
        paragraph.childNodes.forEach((node) => {
          const text = node.nodeValue;
          if (node.nodeType !== Node.TEXT_NODE || !text || text.includes(SOFT_HYPHEN)) return;
          const next = hyphenateSync(text);
          if (next !== text) node.nodeValue = next;
        });
      });
    };

    apply();
    const observer = new MutationObserver(apply);
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    return () => observer.disconnect();
  }, [lang]);

  return null;
}
