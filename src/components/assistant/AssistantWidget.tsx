"use client";

import Link from "next/link";
import { FormEvent, useEffect, useRef, useState } from "react";
import { MessageSquare, Send, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

type Turn = { role: "user" | "assistant"; content: string };

const LINK = /(https?:\/\/[^\s,।]+[^\s,।.)]|\/(?:parichay|abhiyan|ideals|vision-2027|media|e-card|team|contact)\b)/g;

/** जवाब में आए पेज और वेब पते क्लिक करने लायक बनाता है */
function Linked({ text, onNavigate }: { text: string; onNavigate: () => void }) {
  return text.split(LINK).map((part, i) => {
    if (i % 2 === 0) return part;
    const external = part.startsWith("http");
    return (
      <Link key={i} href={part} onClick={external ? undefined : onNavigate} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} className="break-all font-semibold text-sp-red underline">
        {part}
      </Link>
    );
  });
}

export default function AssistantWidget() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const t = (hi: string, en: string) => (isEn ? en : hi);

  const [open, setOpen] = useState(false);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [turns, busy, error, open]);

  const ask = async (question: string) => {
    const content = question.trim();
    if (!content || busy) return;
    const next: Turn[] = [...turns, { role: "user", content }];
    setTurns(next);
    setText("");
    setError("");
    setBusy(true);
    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next, lang }),
      });
      if (!res.ok) throw new Error(String(res.status));
      const { reply } = await res.json();
      setTurns([...next, { role: "assistant", content: reply }]);
    } catch {
      setError(t("जवाब नहीं मिल पाया। थोड़ी देर बाद फिर कोशिश करें।", "Couldn’t get a reply. Please try again shortly."));
    } finally {
      setBusy(false);
    }
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    ask(text);
  };

  const suggestions = [
  t("राजन त्रिवेदी के बारे में बताइए", "Tell me about Rajan Trivedi"),
t("राजन त्रिवेदी की राजनीतिक यात्रा क्या है?", "What is Rajan Trivedi's political journey?"),
t("कार्यालय से संपर्क कैसे करें?", "How can I contact the office?"),
  ];

  // हर जवाब के बाद आगे पूछने के आसान विकल्प
  const quickReplies = [
    t("उनकी प्राथमिकताएँ क्या हैं?", "What are the priorities?"),
    t("टीम से कैसे जुड़ें?", "How can I join the team?"),
    t("संपर्क कैसे करें?", "How do I contact?"),
  ];

  const bubble = "max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-left text-sm leading-6";

  if (!open) {
    return (
      <button type="button" onClick={() => setOpen(true)} aria-label={t("सहायक से पूछें", "Ask assistant")} title={t("सहायक से पूछें", "Ask assistant")} className="fixed bottom-3 right-3 sm:bottom-5 sm:right-5 z-[55] flex h-14 w-14 sm:h-[68px] sm:w-[68px] items-center justify-center rounded-full bg-sp-red text-white shadow-[0_10px_30px_rgba(224,38,47,0.35)] transition hover:scale-105 hover:bg-sp-red-dark motion-reduce:transition-none">
        <MessageSquare className="h-5 w-5" strokeWidth={2.1}>
          <path d="M8 9h8" />
          <path d="M8 13h5" />
        </MessageSquare>
      </button>
    );
  }

  return (
    <div role="dialog" aria-label={t("राजन सहायक", "Rajan Assistant")} onKeyDown={(e) => e.key === "Escape" && setOpen(false)} className="fixed bottom-4 right-4 z-[55] flex h-[32rem] max-h-[calc(100dvh-6rem)] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-2xl">
      <div className="flex items-start justify-between bg-sp-crimson-deep px-4 py-3 text-white">
        <div>
          <p className="text-left font-serif text-lg font-bold leading-tight">{t("राजन सहायक", "Rajan Assistant")}</p>
          <p className="text-left text-xs text-white/70">{t("हिंदी या English में पूछें", "Ask in Hindi or English")}</p>
        </div>
        <button type="button" onClick={() => setOpen(false)} aria-label={t("बंद करें", "Close")} className="rounded-full p-1.5 hover:bg-white/15">
          <X className="h-5 w-5" />
        </button>
      </div>
      <div className="sp-split-rule" />

      <div ref={listRef} aria-live="polite" className="flex-1 space-y-3 overflow-y-auto bg-cream p-4">
        <p className={`${bubble} bg-white shadow-sm`}>
          {t("नमस्ते! मैं इस website और राजन त्रिवेदी से जुड़ी सार्वजनिक जानकारी खोजने में मदद कर सकता हूँ।", "Hello! I can help you explore this website and public information about Rajan Trivedi.")}
        </p>
        {turns.length === 0 &&
          suggestions.map((s) => (
            <button key={s} type="button" onClick={() => ask(s)} className="block rounded-full border border-line bg-white px-4 py-2 text-left text-sm text-ink hover:border-sp-red hover:text-sp-red">
              {s}
            </button>
          ))}
        {turns.map((turn, i) => (
          <p key={i} className={`${bubble} ${turn.role === "user" ? "ml-auto w-fit bg-sp-red text-white" : "bg-white shadow-sm"}`}>
            {turn.role === "user" ? turn.content : <Linked text={turn.content} onNavigate={() => setOpen(false)} />}
          </p>
        ))}
        {busy && (
          <div role="status" aria-label={t("लिख रहा है…", "Typing…")} className="flex w-fit gap-1 rounded-2xl bg-white px-4 py-4 shadow-sm">
            {[0, 150, 300].map((delay) => (
              <span key={delay} style={{ animationDelay: `${delay}ms` }} className="h-2 w-2 animate-bounce rounded-full bg-muted motion-reduce:animate-none" />
            ))}
          </div>
        )}
        {!busy && turns.at(-1)?.role === "assistant" && (
          <div className="flex flex-wrap gap-2">
            {quickReplies.map((reply) => (
              <button key={reply} type="button" onClick={() => ask(reply)} className="rounded-full border border-line bg-white px-3 py-1.5 text-xs text-ink hover:border-sp-red hover:text-sp-red">
                {reply}
              </button>
            ))}
          </div>
        )}
        {error && <p role="alert" className="text-left text-sm text-sp-red">{error}</p>}
      </div>

      <form onSubmit={submit} className="flex items-center gap-2 border-t border-line p-3">
        <input autoFocus value={text} onChange={(e) => setText(e.target.value)} maxLength={500} placeholder={t("अपना सवाल लिखें…", "Type your question…")} aria-label={t("आपका सवाल", "Your question")} className="min-w-0 flex-1 rounded-full border border-line bg-ivory px-4 py-2.5 text-sm text-ink outline-none focus:border-sp-red" />
        <button type="submit" disabled={busy || !text.trim()} aria-label={t("भेजें", "Send")} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sp-red text-white disabled:opacity-50">
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}
