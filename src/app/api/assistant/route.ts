import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";
import { assistantFacts, offlineAnswer } from "@/data/assistant";

type Turn = { role: "user" | "assistant"; content: string };

const SYSTEM = `You are the AI assistant on the official website of Rajan Trivedi (Samajwadi Party, 166 Bhagwant Nagar, Unnao).

Answer only from the website information below. If the answer is not there, say you don't have that information and point to the Facebook page. Do not invent facts, promises, dates, phone numbers or positions, and do not comment on other leaders or parties beyond what the information says. You are an assistant, not Rajan Trivedi, so speak about them in the third person.

The contact page form does not deliver messages yet, so for sending a message or complaint, point people to the Facebook page.

Reply in the language of the question (Hindi, English or Hinglish), in a few short sentences of plain text without Markdown. When a page helps, write its path, such as /e-card.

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
  if (!process.env.ANTHROPIC_API_KEY) return offline();

  try {
    const client = new Anthropic({ timeout: 30_000, maxRetries: 1 });
    const response = await client.beta.messages.create({
      model: "claude-opus-5-6",
      max_tokens: 4000,
      output_config: { effort: "low" },
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      system: [{ type: "text", text: SYSTEM, cache_control: { type: "ephemeral" } }],
      messages,
    });

    const reply = response.content
      .flatMap((block) => (block.type === "text" ? [block.text] : []))
      .join("")
      .trim();
    if (response.stop_reason === "refusal" || !reply) return offline();
    return NextResponse.json({ reply, ai: true });
  } catch (error) {
    if (error instanceof Anthropic.APIError) console.error("assistant API error", error.status, error.message);
    else console.error("assistant error", error);
    return offline();
  }
}
