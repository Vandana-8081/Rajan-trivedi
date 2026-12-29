import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

// At most 5 messages per 10 minutes from one address
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  if (limited(ip)) return NextResponse.json({ error: "rate" }, { status: 429 });

  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return NextResponse.json({ error: "invalid" }, { status: 400 });

  const text = (key: string, max: number) => String(body[key] ?? "").trim().slice(0, max);
  const oneLine = (key: string, max: number) => text(key, max).replace(/[\r\n]+/g, " ");

  // Hidden field that people never fill in; bots do
  if (text("website", 200)) return NextResponse.json({ ref: "MSG-0000" });

  const name = oneLine("name", 80);
  const phone = oneLine("phone", 20);
  const email = oneLine("email", 120);
  const panchayat = oneLine("panchayat", 120);
  const enquiry = oneLine("enquiry", 60);
  const subject = oneLine("subject", 150);
  const message = text("message", 3000);
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (name.length < 2 || !/^\d{10}$/.test(phone.replace(/\D/g, "").slice(-10)) || !subject || message.length < 10) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  const user = process.env.SMTP_USER;
  // Google shows the app password in groups of four; the spaces are not part of it
  const pass = process.env.SMTP_APP_PASSWORD?.replace(/\s/g, "");
  if (!user || !pass) return NextResponse.json({ error: "not-configured" }, { status: 503 });

  const ref = `MSG-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

  try {
    const transport = nodemailer.createTransport({ service: "gmail", auth: { user, pass } });
    await transport.sendMail({
      from: { name: "Website Contact Form", address: user },
      to: process.env.CONTACT_TO || user,
      replyTo: validEmail ? email : undefined,
      subject: `[${ref}] ${subject}`,
      text: [
        `Reference: ${ref}`,
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Email: ${email || "-"}`,
        `Village / Panchayat: ${panchayat || "-"}`,
        `Enquiry type: ${enquiry || "-"}`,
        `Subject: ${subject}`,
        "",
        message,
      ].join("\n"),
    });
  } catch (error) {
    console.error("Contact mail failed:", error instanceof Error ? error.message : error);
    return NextResponse.json({ error: "send-failed" }, { status: 502 });
  }

  return NextResponse.json({ ref });
}
