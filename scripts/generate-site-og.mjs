import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const OUT_PATH = path.join(ROOT, "public/og-image.png");
const LOGO_PATH = path.join(ROOT, "public/assets/logo.webp");
const FONT_BOLD = "/usr/share/fonts/truetype/macos/Inter-Bold.ttf";
const FONT_MED = "/usr/share/fonts/truetype/macos/Inter-Medium.ttf";

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <style>
      @font-face { font-family: Inter; src: url("file://${FONT_BOLD}"); font-weight: 700; }
      @font-face { font-family: Inter; src: url("file://${FONT_MED}"); font-weight: 500; }
    </style>
  </defs>
  <rect width="1200" height="630" fill="#0A0A0A"/>
  <rect width="16" height="630" fill="#E8001A"/>
  <text x="64" y="168" font-family="Inter" font-size="18" font-weight="700" letter-spacing="3" fill="#E8001A">SOCIALBUREAU</text>
  <text x="64" y="268" font-family="Inter" font-size="52" font-weight="700" fill="#FFFFFF">World's First API</text>
  <text x="64" y="332" font-family="Inter" font-size="52" font-weight="700" fill="#FFFFFF">Marketing Agency</text>
  <text x="64" y="400" font-family="Inter" font-size="24" font-weight="500" fill="#C7C7CC">Official partner of Google, Meta &amp; ClickUp.</text>
  <text x="64" y="560" font-family="Inter" font-size="20" font-weight="700" fill="#FFFFFF">socialbureau.in</text>
  <text x="820" y="360" font-family="Inter" font-size="72" font-weight="700" fill="#FFFFFF" opacity="0.06" transform="rotate(-18 820 360)">SOCIALBUREAU</text>
</svg>`;

async function main() {
  await mkdir(path.dirname(OUT_PATH), { recursive: true });
  const logo = await sharp(LOGO_PATH).resize({ height: 48 }).png().toBuffer();
  const base = await sharp(Buffer.from(svg)).png().toBuffer();
  await sharp(base)
    .composite([{ input: logo, top: 28, left: 48 }])
    .png()
    .toFile(OUT_PATH);
  const meta = await sharp(OUT_PATH).metadata();
  console.log(`generate-site-og: wrote ${OUT_PATH} (${meta.width}x${meta.height})`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
