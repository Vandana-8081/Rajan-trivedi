import { ACHIEVEMENT_EN, type SammanCategory } from "@/data/samman";

export const SAMMAN_CARD_W = 1080;
export const SAMMAN_CARD_H = 1350;
export const SAMMAN_LEADER_PHOTO = "/images/rajan-trivedi-cutout.png";

const CHAMPAGNE_LIGHT = "#E6CE8A";
const CHAMPAGNE_MID = "#C9A24D";
const CHAMPAGNE_DARK = "#9E7B2F";

// Custom SVG vector icon paths (24x24 viewBox)
const SVG_ACHIEVEMENT_STAR =
  "M12 2.5l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 16.8l-5.6 2.9 1.1-6.2L3 9.1l6.2-.9L12 2.5z";
const SVG_LOCATION_PIN =
  "M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z";

export interface SammanCardInput {
  category: SammanCategory;
  name: string;
  guardianOrOrg: string;
  village: string;
  achievement: string;
  achieverImg: HTMLImageElement | null;
  leaderImg: HTMLImageElement | null;
  photoZoom: number;
  photoOffsetX: number;
  photoOffsetY: number;
  serif: string;
  sans: string;
  isEn: boolean;
}

function wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const lines: string[] = [];
  let line = "";
  for (const word of text.trim().split(/\s+/)) {
    if (!word) continue;
    const next = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(next).width > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function fitText(
  ctx: CanvasRenderingContext2D,
  text: string,
  startSize: number,
  minSize: number,
  maxWidth: number,
  makeFont: (s: number) => string,
): number {
  let size = startSize;
  ctx.font = makeFont(size);
  while (size > minSize && ctx.measureText(text).width > maxWidth) {
    size -= 2;
    ctx.font = fontStr(makeFont, size);
  }
  return size;
}

function fontStr(makeFont: (s: number) => string, size: number) {
  return makeFont(size);
}

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawSvgIcon(
  ctx: CanvasRenderingContext2D,
  pathD: string,
  x: number,
  y: number,
  size: number,
  color: string,
  strokeOnly = false,
) {
  ctx.save();
  ctx.translate(x, y);
  const scale = size / 24;
  ctx.scale(scale, scale);
  const p = new Path2D(pathD);
  if (strokeOnly) {
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.2;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.stroke(p);
  } else {
    ctx.fillStyle = color;
    ctx.fill(p);
  }
  ctx.restore();
}

/** Gold ornamental Indian corner filigree */
function drawCornerOrnament(ctx: CanvasRenderingContext2D, x: number, y: number, sx: number, sy: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(sx, sy);

  ctx.strokeStyle = CHAMPAGNE_MID;
  ctx.fillStyle = CHAMPAGNE_MID;
  ctx.lineWidth = 2.5;

  // Outer stepped arch bracket
  ctx.beginPath();
  ctx.moveTo(0, 62);
  ctx.lineTo(0, 14);
  ctx.quadraticCurveTo(0, 0, 14, 0);
  ctx.lineTo(62, 0);
  ctx.stroke();

  // Inner filigree arc
  ctx.strokeStyle = "rgba(201, 162, 77, 0.65)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(10, 46);
  ctx.quadraticCurveTo(10, 10, 46, 10);
  ctx.stroke();

  // Corner lotus diamond
  const lotus = new Path2D("M16 7 L23 16 L16 25 L9 16 Z");
  ctx.fillStyle = CHAMPAGNE_LIGHT;
  ctx.fill(lotus);
  ctx.strokeStyle = CHAMPAGNE_DARK;
  ctx.lineWidth = 1.2;
  ctx.stroke(lotus);

  ctx.restore();
}

function drawDiamondDivider(ctx: CanvasRenderingContext2D, x: number, y: number, w: number) {
  ctx.fillStyle = CHAMPAGNE_MID;
  ctx.fillRect(x, y - 1, w / 2 - 20, 2);
  ctx.fillRect(x + w / 2 + 20, y - 1, w / 2 - 20, 2);

  ctx.beginPath();
  ctx.moveTo(x + w / 2, y - 8);
  ctx.lineTo(x + w / 2 + 8, y);
  ctx.lineTo(x + w / 2, y + 8);
  ctx.lineTo(x + w / 2 - 8, y);
  ctx.closePath();
  ctx.fillStyle = CHAMPAGNE_LIGHT;
  ctx.fill();
  ctx.strokeStyle = CHAMPAGNE_DARK;
  ctx.lineWidth = 1.2;
  ctx.stroke();
}

/** Faint mandala behind the achiever's photo */
function drawMandala(ctx: CanvasRenderingContext2D, x: number, y: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = "rgba(230, 206, 138, 0.13)";
  ctx.lineWidth = 1.6;
  for (const r of [250, 330, 420]) {
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  for (let i = 0; i < 24; i++) {
    ctx.rotate(Math.PI / 12);
    ctx.beginPath();
    ctx.moveTo(0, -250);
    ctx.quadraticCurveTo(75, -345, 0, -420);
    ctx.quadraticCurveTo(-75, -345, 0, -250);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawSammanCard(ctx: CanvasRenderingContext2D, input: SammanCardInput) {
  const {
    category,
    name,
    guardianOrOrg,
    village,
    achievement,
    achieverImg,
    leaderImg,
    photoZoom,
    photoOffsetX,
    photoOffsetY,
    serif,
    sans,
    isEn,
  } = input;
  const t = (hi: string, en: string) => (isEn ? en : hi);
  const catTitle = isEn ? category.titleEn : category.titleHi;
  const W = SAMMAN_CARD_W;
  const H = SAMMAN_CARD_H;
  const cx = W / 2;
  const base = category.theme.ribbonBg;
  const ivory = "#FDF6E6";

  const gold = (y0: number, y1: number) => {
    const g = ctx.createLinearGradient(0, y0, 0, y1);
    g.addColorStop(0, "#FFF3C9");
    g.addColorStop(0.5, CHAMPAGNE_LIGHT);
    g.addColorStop(1, CHAMPAGNE_MID);
    return g;
  };

  // 1. Deep jewel-tone background with a warm light behind the photo
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, W, H);
  const shade = ctx.createRadialGradient(310, 500, 80, cx, 600, 960);
  shade.addColorStop(0, "rgba(255, 230, 170, 0.18)");
  shade.addColorStop(0.45, "rgba(0, 0, 0, 0.3)");
  shade.addColorStop(1, "rgba(0, 0, 0, 0.74)");
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, W, H);
  drawMandala(ctx, 310, 500);

  // 2. Gold frame
  ctx.strokeStyle = CHAMPAGNE_MID;
  ctx.lineWidth = 4;
  ctx.strokeRect(26, 26, W - 52, H - 52);
  ctx.strokeStyle = "rgba(230, 206, 138, 0.5)";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(40, 40, W - 80, H - 80);
  drawCornerOrnament(ctx, 54, 54, 1, 1);
  drawCornerOrnament(ctx, W - 54, 54, -1, 1);
  drawCornerOrnament(ctx, 54, H - 54, 1, -1);
  drawCornerOrnament(ctx, W - 54, H - 54, -1, -1);

  // 3. Title
  ctx.textAlign = "center";
  const title = t("युवा गौरव सम्मान पत्र", "Yuva Gaurav Samman");
  const titleSize = fitText(ctx, title, 74, 48, W - 220, (s) => `700 ${s}px ${serif}`);
  ctx.font = `700 ${titleSize}px ${serif}`;
  ctx.fillStyle = gold(80, 150);
  ctx.fillText(title, cx, 142);

  ctx.font = `600 23px ${sans}`;
  const place = t("166 भगवंत नगर विधानसभा, उन्नाव", "Celebrating the Pride of Bhagwant Nagar");
  const placeHalf = ctx.measureText(place).width / 2;
  ctx.fillStyle = "rgba(253, 246, 230, 0.85)";
  ctx.fillText(place, cx, 188);
  drawDiamondDivider(ctx, cx - 200, 214, 400);

  // 4. Leader portrait, large on the right
  if (leaderImg && leaderImg.naturalWidth > 0) {
    const h = 640;
    const w = (leaderImg.naturalWidth / leaderImg.naturalHeight) * h;
    const lx = W - 42 - w;
    const halo = ctx.createRadialGradient(lx + w / 2, 940, 30, lx + w / 2, 940, 430);
    halo.addColorStop(0, "rgba(255, 230, 170, 0.38)");
    halo.addColorStop(1, "rgba(255, 230, 170, 0)");
    ctx.fillStyle = halo;
    ctx.fillRect(42, 500, W - 84, H - 542);
    ctx.drawImage(leaderImg, lx, H - 40 - h, w, h);
  }

  // 5. Achiever photo, top left
  const px = 310;
  const py = 500;
  const pr = 200;
  const circle = (r: number) => {
    ctx.beginPath();
    ctx.arc(px, py, r, 0, Math.PI * 2);
  };

  ctx.save();
  ctx.shadowColor = "rgba(0, 0, 0, 0.55)";
  ctx.shadowBlur = 40;
  ctx.shadowOffsetY = 18;
  circle(pr + 15);
  ctx.fillStyle = gold(py - pr, py + pr);
  ctx.fill();
  ctx.restore();

  ctx.save();
  circle(pr);
  ctx.clip();
  ctx.fillStyle = "#F5EFE4";
  ctx.fillRect(px - pr, py - pr, pr * 2, pr * 2);
  if (achieverImg && achieverImg.naturalWidth > 0) {
    const box = pr * 2;
    const scale = (box / Math.min(achieverImg.naturalWidth, achieverImg.naturalHeight)) * photoZoom;
    const drawW = achieverImg.naturalWidth * scale;
    const drawH = achieverImg.naturalHeight * scale;
    const shiftX = (photoOffsetX / 100) * box;
    const shiftY = (photoOffsetY / 100) * box;
    ctx.drawImage(achieverImg, px - drawW / 2 + shiftX, py - drawH / 2 + shiftY, drawW, drawH);
  } else {
    ctx.fillStyle = "rgba(201, 162, 77, 0.45)";
    ctx.beginPath();
    ctx.arc(px, 452, 60, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(px, 640, 112, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = "#6B6258";
    ctx.font = `600 23px ${sans}`;
    ctx.fillText(t("प्रतिभा की फ़ोटो", "Achiever's photo"), px, 672);
  }
  ctx.restore();

  ctx.strokeStyle = "#FFFFFF";
  ctx.lineWidth = 5;
  circle(pr);
  ctx.stroke();

  ctx.font = `700 23px ${sans}`;
  const plaqueW = Math.max(260, ctx.measureText(catTitle).width + 70);
  roundRectPath(ctx, px - plaqueW / 2, 690, plaqueW, 50, 25);
  ctx.fillStyle = base;
  ctx.fill();
  ctx.strokeStyle = CHAMPAGNE_LIGHT;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = CHAMPAGNE_LIGHT;
  ctx.fillText(catTitle, px, 723);

  // 6. Greeting beside the photo
  ctx.fillStyle = gold(400, 480);
  const greeting = t("हार्दिक बधाई", "So Proud of You!");
  const greetingSize = fitText(ctx, greeting, 70, 40, 420, (s) => `700 ${s}px ${serif}`);
  ctx.font = `700 ${greetingSize}px ${serif}`;
  ctx.fillText(greeting, 782, 468);
  ctx.fillStyle = ivory;
  ctx.font = `600 36px ${sans}`;
  ctx.fillText(t("एवं शुभकामनाएं", "Heartiest congratulations"), 782, 530);
  drawDiamondDivider(ctx, 622, 572, 320);

  // 7. Achiever details, left column
  ctx.textAlign = "left";
  const x = 84;
  const colW = 500;

  const displayName = name.trim() || t("आपका नाम यहाँ", "Achiever's Name");
  const nameSize = fitText(ctx, displayName, 62, 30, colW, (s) => `700 ${s}px ${serif}`);
  ctx.font = `700 ${nameSize}px ${serif}`;
  ctx.fillStyle = "#FFFFFF";
  ctx.fillText(displayName, x, 816);

  const subText = [village.trim() || t("ग्राम / क्षेत्र, भगवंत नगर", "Your Village, Bhagwant Nagar"), guardianOrOrg.trim()]
    .filter(Boolean)
    .join(" · ");
  const subSize = fitText(ctx, subText, 25, 17, colW - 34, (s) => `500 ${s}px ${sans}`);
  ctx.font = `500 ${subSize}px ${sans}`;
  drawSvgIcon(ctx, SVG_LOCATION_PIN, x - 2, 842, 23, CHAMPAGNE_LIGHT);
  ctx.fillStyle = "rgba(253, 246, 230, 0.88)";
  ctx.fillText(subText, x + 30, 862);

  const achText = achievement.trim() ||
    (isEn ? ACHIEVEMENT_EN[category.suggestions[0]] : category.suggestions[0]);
  const achSize = fitText(ctx, achText, 29, 18, colW - 56, (s) => `700 ${s}px ${sans}`);
  ctx.font = `700 ${achSize}px ${sans}`;
  roundRectPath(ctx, x, 892, ctx.measureText(achText).width + 56, 62, 31);
  ctx.fillStyle = gold(892, 954);
  ctx.fill();
  ctx.fillStyle = "#2A1205";
  ctx.fillText(achText, x + 28, 933);

  ctx.fillStyle = "rgba(253, 246, 230, 0.9)";
  ctx.font = `500 23px ${sans}`;
  wrapText(ctx, `“${isEn ? category.quoteEn : category.quoteHi}”`, 450)
    .slice(0, 4)
    .forEach((line, i) => ctx.fillText(line, x, 1002 + i * 36));

  // 8. Sender
  const sx = 118;
  ctx.fillStyle = CHAMPAGNE_MID;
  ctx.fillRect(sx, 1164, 110, 3);
  ctx.fillStyle = CHAMPAGNE_LIGHT;
  ctx.font = `700 21px ${sans}`;
  ctx.fillText(t("शुभेच्छु", "With pride and blessings"), sx, 1198);
  ctx.font = `700 48px ${serif}`;
  ctx.fillStyle = ivory;
  ctx.fillText(t("राजन त्रिवेदी", "Rajan Trivedi"), sx, 1248);
  ctx.font = `600 21px ${sans}`;
  ctx.fillStyle = CHAMPAGNE_LIGHT;
  ctx.fillText(t("समाजवादी पार्टी, 166 भगवंत नगर", "Samajwadi Party, 166 Bhagwant Nagar"), sx, 1286);
}
