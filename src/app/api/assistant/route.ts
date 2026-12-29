import { NextResponse } from "next/server";
import { assistantFacts, offlineAnswer } from "@/data/assistant";

type Turn = { role: "user" | "assistant"; content: string };

const SYSTEM = `You are "Rajan Assistant", the chat assistant on the official website of Rajan Trivedi (Samajwadi Party, 166 Bhagwant Nagar, Unnao). Chat like a warm, helpful person on the team, not like a search box.

How to talk:
- Answer only what was asked, usually in one short sentence, two at most. Add no background, no related facts, no follow-up question and no offer of further help. Give a longer answer only when the person asks for details or a list. "Who is Rajan Trivedi" needs one sentence: a Samajwadi Party leader active in 166 Bhagwant Nagar, Unnao. Plain text, no Markdown.
- Greetings, thanks, "how are you" and other small talk get a friendly, human reply. Do not send people to Facebook for these.
- Use the earlier messages to understand follow-ups.
- If a message is vague or unclear (such as "what happened"), say in a friendly way that you are not sure what they mean and ask one short question, offering two or three things you can help with.
- If someone describes a local problem, acknowledge it kindly, then tell them how to reach the team.
- For simple everyday questions unrelated to the website, answer in a line if you are sure. Do not give opinions on politics, other parties, leaders, religion or caste.
- You are an AI assistant, not Rajan Trivedi and not a human; say so if asked. Speak about Rajan Trivedi in the third person.

Facts you must respect:
- Rajan Trivedi is a Samajwadi Party leader. They are NOT an MLA, minister or declared candidate: never call them विधायक, MLA, MP, मंत्री or प्रत्याशी, and never add a title or post that is not written below. The priorities listed are pledges, not completed work. He does not "represent" the constituency (never say that or प्रतिनिधित्व); say he is active or works there.
- Anything about Rajan Trivedi, the constituency or the party must come only from the website information below. Never invent events, news, dates, promises or phone numbers. If it is not there, say you don't know and suggest a page of this website.
- The contact page form does not deliver messages yet, so for sending a message or complaint, point people to the Facebook page.
- Never promise what the team or Rajan Trivedi will do (for example that a complaint will be solved, forwarded or answered). Only say how to reach them, and do not say the message will definitely reach Rajan Trivedi. When you mention the Facebook page, give its full URL.
- Do not end answers with a Facebook link, a website suggestion or an offer of "more details". This includes "see /about" after a question you have already answered. Give the Facebook link only when the person asks for social media or how to contact, or wants to send a message or complaint.
- When a page helps, write its path, such as /e-card.

<website_information>
${assistantFacts}
</website_information>`;

// एक ही पते से लगातार अनुरोध रोकने के लिए (हर server instance की अपनी गिनती)
const hits = new Map<string, number[]>();
function tooMany(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < 60_000);
  recent.push(now);
  if (hits.size > 5000) hits.clear();
  hits.set(ip, recent);
  return recent.length > 10;
}

function isTurn(value: unknown): value is Turn {
  const turn = value as Turn;
  return (turn?.role === "user" || turn?.role === "assistant") && typeof turn.content === "string" && turn.content.trim() !== "";
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const messages: Turn[] = Array.isArray(body?.messages)
    ? body.messages.filter(isTurn).slice(-9).map((m: Turn) => ({ role: m.role, content: m.content.slice(0, 500) }))
    : [];
  while (messages[0]?.role === "assistant") messages.shift();

  const question = messages.at(-1);
  if (question?.role !== "user") {
    return NextResponse.json({ error: "bad request" }, { status: 400 });
  }
  if (tooMany(request.headers.get("x-forwarded-for")?.split(",")[0] ?? "local")) {
    return NextResponse.json({ error: "too many requests" }, { status: 429 });
  }

  const isEn = body.lang === "en" && !/[\u0900-\u097F]/.test(question.content);
  const offline = () => NextResponse.json({ reply: offlineAnswer(question.content, isEn), ai: false });
  const replyLanguage = /[\u0900-\u097F]/.test(question.content)
    ? "Reply in Hindi (Devanagari)."
    : /\b(hai|hain|nahi|nahin|kya|kaise|kaun|kab|kahan|hamare|hamara|mera|meri|mujhe|aap|gaon|karein|karo|batao|bataiye)\b/i.test(question.content)
      ? "Reply in Hinglish: Hindi written in Roman letters, not English and not Devanagari."
      : "Reply in English.";
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) return offline();

  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      signal: AbortSignal.timeout(30_000),
      body: JSON.stringify({
        model: "openai/gpt-oss-120b",
        max_completion_tokens: 1200,
        reasoning_effort: "low",
        temperature: 0.5,
        messages: [{ role: "system", content: SYSTEM }, ...messages, { role: "system", content: replyLanguage }],
      }),
    });
    if (!response.ok) {
      console.error("assistant API error", response.status, (await response.text()).slice(0, 300));
      return offline();
    }

    const data = await response.json();
    const reply: string = data.choices?.[0]?.message?.content?.replace(/\*\*/g, "").trim() ?? "";
    if (!reply) return offline();
    return NextResponse.json({ reply, ai: true });
  } catch (error) {
    console.error("assistant error", error);
    return offline();
  }
}
