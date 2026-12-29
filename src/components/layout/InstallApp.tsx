"use client";

import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface InstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export default function InstallApp() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const [promptEvent, setPromptEvent] = useState<InstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const [help, setHelp] = useState<"ios" | "other" | null>(null);

  useEffect(() => {
    // Already opened as an installed app
    if (window.matchMedia("(display-mode: standalone)").matches) setInstalled(true);

    const onPrompt = (e: Event) => {
      e.preventDefault();
      setPromptEvent(e as InstallPromptEvent);
      setHelp(null);
    };
    const onInstalled = () => setInstalled(true);
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  const install = async () => {
    if (promptEvent) {
      await promptEvent.prompt();
      await promptEvent.userChoice;
      // The browser allows each prompt to be used only once
      setPromptEvent(null);
      return;
    }
    // Some browsers (iPhone among them) give no prompt, so explain the manual way
    setHelp(/iphone|ipad|ipod/i.test(navigator.userAgent) ? "ios" : "other");
  };

  if (installed) return null;

  return (
    <div>
      <button
        type="button"
        onClick={install}
        className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
      >
        <Download aria-hidden="true" className="h-4 w-4" />
        {isEn ? "Install App" : "ऐप इंस्टॉल करें"}
      </button>
      {help && (
        <p role="status" className="mt-2 !text-left text-xs leading-5 text-white/85">
          {help === "ios"
            ? isEn
              ? "In Safari, tap Share, then “Add to Home Screen”."
              : "Safari में Share दबाएँ, फिर “Add to Home Screen” चुनें।"
            : isEn
              ? "Open your browser menu and choose “Install app” or “Add to Home screen”."
              : "ब्राउज़र का मेन्यू खोलें और “Install app” या “Add to Home screen” चुनें।"}
        </p>
      )}
    </div>
  );
}
