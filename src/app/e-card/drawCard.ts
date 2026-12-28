import type { Occasion } from "./occasions";

export const CARD_W = 1080;
export const CARD_H = 1350;
export const LEADER_PHOTO = "/images/rajan-trivedi-cutout.png";

const GOLD = "#e9c46a";
const CREAM = "#ffe9b0";

type CardInput = {
  occasion: Occasion;
  isEn: boolean;
  name: string;
  place: string;
  leader: HTMLImageElement | null;
  sender: HTMLImageElement | null;
  serif: string;
  sans: string;
};

function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number) {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(next).width > maxWidth) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

/** चौड़ाई में समाने तक फ़ॉन्ट छोटा करता है */
function fit(ctx: CanvasRenderingContext2D, text: string, size: number, maxWidth: number, font: (s: number) => string) {
  ctx.font = font(size);
  while (size > 18 && ctx.measureText(text).width > maxWidth) ctx.font = font(--size);
}

/** गोले के अंदर फ़ोटो (object-fit: cover, ऊपर की ओर झुकी) */
function circle(ctx: CanvasRenderingContext2D, img: HTMLImageElement, x: number, y: number, r: number) {
  const scale = (2 * r) / Math.min(img.naturalWidth, img.naturalHeight);
  const w = img.naturalWidth * scale;
  const h = img.naturalHeight * scale;
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.clip();
  ctx.drawImage(img, x - w / 2, y - r - (h - 2 * r) * 0.2, w, h);
  ctx.restore();
}

function ring(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
}

function path(ctx: CanvasRenderingContext2D, color: string, d: string) {
  ctx.fillStyle = color;
  ctx.fill(new Path2D(d));
}

function diamond(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  path(ctx, GOLD, `M${x} ${y - r}L${x + r} ${y}L${x} ${y + r}L${x - r} ${y}Z`);
}

/** बीच में हीरे वाली सुनहरी रेखा */
function divider(ctx: CanvasRenderingContext2D, x: number, y: number, w: number) {
  ctx.fillStyle = GOLD;
  ctx.fillRect(x, y - 1, w / 2 - 16, 2);
  ctx.fillRect(x + w / 2 + 16, y - 1, w / 2 - 16, 2);
  diamond(ctx, x + w / 2, y, 9);
}

/** दोहरा बॉर्डर और चारों कोनों पर पंखुड़ियाँ */
function frame(ctx: CanvasRenderingContext2D) {
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 4;
  ctx.strokeRect(28, 28, CARD_W - 56, CARD_H - 56);
  ctx.lineWidth = 1.5;
  ctx.strokeRect(44, 44, CARD_W - 88, CARD_H - 88);
  for (const [x, y, sx, sy] of [[44, 44, 1, 1], [CARD_W - 44, 44, -1, 1], [44, CARD_H - 44, 1, -1], [CARD_W - 44, CARD_H - 44, -1, -1]]) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(sx, sy);
    for (const angle of [0, Math.PI / 4, Math.PI / 2]) {
      ctx.save();
      ctx.translate(18, 18);
      ctx.rotate(angle);
      path(ctx, GOLD, "M0 0C14 -14 40 -12 52 0C40 12 14 14 0 0Z");
      ctx.restore();
    }
    diamond(ctx, 100, 18, 5);
    diamond(ctx, 18, 100, 5);
    ctx.restore();
  }
}

function mandala(ctx: CanvasRenderingContext2D, x: number, y: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = "rgba(255,233,176,0.13)";
  ctx.lineWidth = 2;
  for (const r of [90, 180, 260]) {
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  for (let i = 0; i < 24; i++) {
    ctx.rotate(Math.PI / 12);
    ctx.stroke(new Path2D("M90 0C150 -44 220 -30 260 0C220 30 150 44 90 0Z"));
  }
  ctx.restore();
}

/** त्योहार का चिह्न, आसपास चमक के साथ */
function motif(ctx: CanvasRenderingContext2D, kind: Occasion["motif"], x: number, y: number) {
  const glow = ctx.createRadialGradient(x, y, 0, x, y, 180);
  glow.addColorStop(0, "rgba(255,210,110,0.45)");
  glow.addColorStop(1, "rgba(255,210,110,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(x - 180, y - 180, 360, 360);

  // तय जगहों पर छोटी टिमटिमाहट
  for (const [dx, dy, r] of [[-170, -20, 6], [-120, 70, 4], [-90, -80, 3], [110, -60, 7], [160, 40, 4], [70, 90, 3], [-200, 60, 3], [200, -30, 3]]) {
    diamond(ctx, x + dx, y + dy, r);
  }

  ctx.save();
  ctx.translate(x, y);
  ctx.shadowColor = "#ffd27a";
  ctx.shadowBlur = 30;
  if (kind === "star") {
    path(ctx, "#ffd77a", "M0 -78L20 -26L76 -24L32 11L47 66L0 35L-47 66L-32 11L-76 -24L-20 -26Z");
  } else if (kind === "diya") {
    path(ctx, "#ffb52e", "M0 -90C34 -48 34 -14 0 2C-34 -14 -34 -48 0 -90Z");
    path(ctx, "#fff3c4", "M0 -52C14 -32 14 -14 0 -5C-14 -14 -14 -32 0 -52Z");
    path(ctx, "#d9722a", "M-92 8H92C78 66 38 78 0 78C-38 78 -78 66 -92 8Z");
    path(ctx, GOLD, "M-98 0H98V14H-98Z");
  } else if (kind === "crescent") {
    path(ctx, CREAM, "M20 -76C-90 -70 -96 76 20 80C50 80 72 68 86 50C0 66 -46 -34 20 -76Z");
    path(ctx, CREAM, "M50 -34L58 -12L82 -12L63 2L70 24L50 11L30 24L37 2L18 -12L42 -12Z");
  } else if (kind === "kite") {
    path(ctx, "#ff8a3d", "M0 -88L68 -6L0 76L-68 -6Z");
    path(ctx, "#ffd77a", "M0 -88L68 -6L0 -6Z");
    path(ctx, "#ffd77a", "M0 -6L0 76L-68 -6Z");
    ctx.strokeStyle = CREAM;
    ctx.lineWidth = 3;
    ctx.stroke(new Path2D("M0 76C40 100 -30 110 20 132"));
  } else {
    for (const [dx, dy, r, color] of [[-50, -10, 46, "#ffca3a"], [30, -34, 40, "#2ec4b6"], [40, 30, 48, "#ff5d8f"], [-20, 42, 34, "#8ac926"]] as const) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(dx, dy, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

export function drawCard(ctx: CanvasRenderingContext2D, c: CardInput) {
  const { occasion: o, isEn } = c;
  const serif = (s: number) => `700 ${s}px ${c.serif}`;
  const sans = (s: number, w = 500) => `${w} ${s}px ${c.sans}`;

  const bg = ctx.createLinearGradient(0, 0, CARD_W * 0.6, CARD_H);
  bg.addColorStop(0, o.colors[0]);
  bg.addColorStop(1, o.colors[1]);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, CARD_W, CARD_H);

  mandala(ctx, 300, 330);
  const light = ctx.createRadialGradient(780, 420, 0, 780, 420, 460);
  light.addColorStop(0, "rgba(255,200,120,0.32)");
  light.addColorStop(1, "rgba(255,200,120,0)");
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, CARD_W, CARD_H);
  frame(ctx);

  // फ़ोटो पहले, ताकि लंबा शीर्षक उसके ऊपर पढ़ा जा सके
  if (c.leader) {
    const h = 670;
    const w = (c.leader.naturalWidth / c.leader.naturalHeight) * h;
    ctx.drawImage(c.leader, CARD_W - w - 46, 100, w, h);
  }

  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = GOLD;
  ctx.fillRect(90, 171, 52, 2);
  diamond(ctx, 152, 172, 7);
  ctx.fillStyle = CREAM;
  ctx.font = sans(30, 700);
  ctx.fillText(isEn ? "Warm greetings" : "हार्दिक शुभकामनाएँ", 172, 183);

  const title = ctx.createLinearGradient(0, 220, 0, 460);
  title.addColorStop(0, "#fff3cf");
  title.addColorStop(1, "#f2c35b");
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.45)";
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 4;
  ctx.fillStyle = title;
  ctx.font = serif(92);
  let y = 300;
  for (const line of wrap(ctx, isEn ? o.titleEn : o.titleHi, 560)) {
    ctx.fillText(line, 90, y);
    y += 112;
  }
  ctx.restore();
  divider(ctx, 90, y - 58, 380);

  ctx.fillStyle = "#fff";
  ctx.font = sans(33, 600);
  for (const line of wrap(ctx, isEn ? o.msgEn : o.msgHi, 405)) {
    ctx.fillText(line, 90, y);
    y += 50;
  }
  y += 14;
  ctx.fillStyle = CREAM;
  ctx.font = sans(24);
  const area = isEn
    ? "Warm wishes to every family of 166 Bhagwant Nagar"
    : "166 भगवंत नगर विधानसभा क्षेत्र के सभी परिवारों को हार्दिक शुभकामनाएँ";
  for (const line of wrap(ctx, area, 390)) {
    ctx.fillText(line, 90, y);
    y += 36;
  }

  motif(ctx, o.motif, 270, 890);

  // नेता की नाम-पट्टी
  const plate = ctx.createLinearGradient(520, 760, 1010, 890);
  plate.addColorStop(0, "#d9ab52");
  plate.addColorStop(0.5, "#fff0c2");
  plate.addColorStop(1, "#d9ab52");
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.5)";
  ctx.shadowBlur = 24;
  ctx.shadowOffsetY = 8;
  ctx.fillStyle = plate;
  ctx.beginPath();
  ctx.roundRect(470, 752, 566, 140, 14);
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = "rgba(90,40,10,0.5)";
  ctx.lineWidth = 2;
  ctx.strokeRect(481, 763, 544, 118);
  ctx.textAlign = "center";
  ctx.fillStyle = "#3d0a0f";
  ctx.font = serif(56);
  ctx.fillText(isEn ? "Rajan Trivedi" : "राजन त्रिवेदी", 753, 824);
  const party = isEn ? "Samajwadi Party · 166 Bhagwant Nagar" : "समाजवादी पार्टी · 166 भगवंत नगर";
  fit(ctx, party, 26, 460, (s) => sans(s, 600));
  ctx.fillText(party, 753, 866);

  // भेजने वाले का बॉक्स
  ctx.fillStyle = "rgba(0,0,0,0.3)";
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(80, 1000, 920, 250, 26);
  ctx.fill();
  ctx.stroke();

  if (c.sender) circle(ctx, c.sender, 220, 1125, 96);
  else {
    ctx.fillStyle = "rgba(233,196,106,0.18)";
    ctx.beginPath();
    ctx.arc(220, 1125, 96, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(233,196,106,0.55)";
    ctx.beginPath();
    ctx.arc(220, 1100, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(220, 1200, 60, Math.PI, 0);
    ctx.fill();
  }
  ring(ctx, 220, 1125, 100);
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(220, 1125, 112, 0, Math.PI * 2);
  ctx.stroke();

  ctx.textAlign = "left";
  ctx.fillStyle = CREAM;
  ctx.font = sans(30, 700);
  ctx.fillText(isEn ? "Warm greetings" : "हार्दिक शुभकामनाएँ", 372, 1064);
  ctx.fillStyle = GOLD;
  ctx.fillRect(372, 1080, 100, 2);
  const name = c.name.trim() || (isEn ? "Your name" : "आपका नाम");
  ctx.fillStyle = c.name.trim() ? "#fff" : "rgba(255,255,255,0.5)";
  fit(ctx, name, 62, 590, serif);
  ctx.fillText(name, 372, 1160);
  const sub = [c.place.trim(), isEn ? "sends these wishes" : "की तरफ़ से"].filter(Boolean).join(" · ");
  ctx.fillStyle = "rgba(255,255,255,0.85)";
  fit(ctx, sub, 30, 590, (s) => sans(s));
  ctx.fillText(sub, 372, 1214);

  ctx.textAlign = "center";
  ctx.fillStyle = "rgba(255,255,255,0.75)";
  ctx.font = sans(22);
  const footer = "facebook.com/Rajantrivedii";
  ctx.fillText(footer, CARD_W / 2, 1292);
  const half = ctx.measureText(footer).width / 2 + 24;
  diamond(ctx, CARD_W / 2 - half, 1285, 6);
  diamond(ctx, CARD_W / 2 + half, 1285, 6);
}
