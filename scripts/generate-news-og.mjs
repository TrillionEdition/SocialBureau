import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { NEWS_ARTICLES } from "../src/data/newsArticles.js";
import { PLAYBOOK_2027 } from "../src/data/playbook2027.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const OUT_DIR = path.join(ROOT, "public/og/news");
const LOGO_PATH = path.join(ROOT, "public/assets/logo.webp");
const FONT_BOLD = "/usr/share/fonts/truetype/macos/Inter-Bold.ttf";
const FONT_REG = "/usr/share/fonts/truetype/macos/Inter-Regular.ttf";
const FONT_MED = "/usr/share/fonts/truetype/macos/Inter-Medium.ttf";

function escapeXml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function wrapText(text, maxChars, maxLines) {
  const words = String(text || "")
    .split(/\s+/)
    .filter(Boolean);
  const lines = [];
  let current = "";
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length <= maxChars) {
      current = next;
      continue;
    }
    if (current) lines.push(current);
    current = word;
    if (lines.length === maxLines) break;
  }
  if (current && lines.length < maxLines) lines.push(current);
  if (lines.length === maxLines && words.join(" ") !== lines.join(" ")) {
    lines[maxLines - 1] = `${lines[maxLines - 1].replace(/[.,;:!?-]*$/, "")}…`;
  }
  return lines;
}

function cardSvg({ kicker, title, summary }) {
  const titleLines = wrapText(title, 34, 4);
  const summaryLines = wrapText(summary, 62, 3);
  const titleSvg = titleLines
    .map(
      (line, index) =>
        `<text x="64" y="${248 + index * 52}" font-family="Inter" font-size="42" font-weight="700" fill="#0A0A0A">${escapeXml(line)}</text>`,
    )
    .join("");
  const summaryStart = 248 + titleLines.length * 52 + 28;
  const summarySvg = summaryLines
    .map(
      (line, index) =>
        `<text x="64" y="${summaryStart + index * 30}" font-family="Inter" font-size="22" font-weight="500" fill="#3A3A3C">${escapeXml(line)}</text>`,
    )
    .join("");

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <style>
      @font-face { font-family: Inter; src: url("file://${FONT_BOLD}"); font-weight: 700; }
      @font-face { font-family: Inter; src: url("file://${FONT_REG}"); font-weight: 400; }
      @font-face { font-family: Inter; src: url("file://${FONT_MED}"); font-weight: 500; }
    </style>
  </defs>
  <rect width="1200" height="630" fill="#F5F5F7"/>
  <rect width="16" height="630" fill="#E8001A"/>
  <rect x="0" y="0" width="1200" height="92" fill="#0A0A0A"/>
  <text x="64" y="168" font-family="Inter" font-size="18" font-weight="700" letter-spacing="3" fill="#E8001A">${escapeXml(kicker)}</text>
  ${titleSvg}
  ${summarySvg}
  <text x="620" y="360" font-family="Inter" font-size="72" font-weight="700" fill="#0A0A0A" opacity="0.06" transform="rotate(-18 620 360)">SOCIALBUREAU</text>
  <text x="64" y="578" font-family="Inter" font-size="18" font-weight="700" fill="#0A0A0A">SocialBureau News</text>
  <text x="820" y="578" font-family="Inter" font-size="18" font-weight="700" fill="#0A0A0A">socialbureau.in/news</text>
</svg>`;
}

async function writeCard(filename, card) {
  const logo = await sharp(LOGO_PATH).resize({ height: 48 }).png().toBuffer();
  const base = await sharp(Buffer.from(cardSvg(card))).png().toBuffer();
  await sharp(base)
    .composite([{ input: logo, top: 22, left: 48 }])
    .png()
    .toFile(path.join(OUT_DIR, filename));
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });
  await writeCard("index.png", {
    kicker: "SOCIALBUREAU NEWS",
    title: "Daily marketing briefings for agencies and brand teams",
    summary: "Meta, Google, AI search, measurement, and WhatsApp commerce from SocialBureau Editorial.",
  });

  const articles = [PLAYBOOK_2027, ...NEWS_ARTICLES];
  for (const article of articles) {
    await writeCard(`${article.slug}.png`, {
      kicker: String(article.category || "News").toUpperCase(),
      title: article.title,
      summary: article.description,
    });
  }
  console.log(`generate-news-og: wrote ${articles.length + 1} images to public/og/news`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
