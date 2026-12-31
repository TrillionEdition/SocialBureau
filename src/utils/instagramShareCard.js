const CARD_WIDTH = 1080;
const CARD_HEIGHT = 1350;
const BRAND_RED = "#E8001A";
const BRAND_INK = "#0A0A0A";
const BRAND_MUTED = "#3A3A3C";
const BRAND_SURFACE = "#F5F5F7";

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.decoding = "async";
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(`Could not load ${src}`));
    image.src = src;
  });
}

function wrapLines(ctx, text, maxWidth, maxLines) {
  const words = String(text || "")
    .split(/\s+/)
    .filter(Boolean);
  const lines = [];
  let current = "";

  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (ctx.measureText(next).width <= maxWidth) {
      current = next;
      continue;
    }
    if (current) lines.push(current);
    current = word;
    if (lines.length === maxLines) break;
  }

  if (current && lines.length < maxLines) lines.push(current);
  if (lines.length === maxLines && words.join(" ") !== lines.join(" ")) {
    const last = lines[maxLines - 1];
    lines[maxLines - 1] = `${last.replace(/[.,;:!?-]*$/, "")}…`;
  }
  return lines;
}

function drawRoundedRect(ctx, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + width, y, x + width, y + height, r);
  ctx.arcTo(x + width, y + height, x, y + height, r);
  ctx.arcTo(x, y + height, x, y, r);
  ctx.arcTo(x, y, x + width, y, r);
  ctx.closePath();
}

export async function renderInstagramShareCard(article) {
  if (document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Canvas still renders with fallback fonts.
    }
  }

  const canvas = document.createElement("canvas");
  canvas.width = CARD_WIDTH;
  canvas.height = CARD_HEIGHT;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, CARD_WIDTH, CARD_HEIGHT);

  ctx.fillStyle = BRAND_SURFACE;
  ctx.fillRect(0, 0, CARD_WIDTH, CARD_HEIGHT);

  ctx.fillStyle = "#0A0A0A";
  ctx.fillRect(0, 0, CARD_WIDTH, 168);

  ctx.fillStyle = BRAND_RED;
  ctx.fillRect(0, 168, CARD_WIDTH, 10);

  try {
    const logo = await loadImage("/assets/logo.webp");
    const logoHeight = 72;
    const logoWidth = (logo.width / logo.height) * logoHeight;
    ctx.drawImage(logo, 64, 48, logoWidth, logoHeight);
  } catch {
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "700 48px Inter, sans-serif";
    ctx.fillText("SocialBureau", 64, 108);
  }

  ctx.fillStyle = BRAND_RED;
  ctx.font = "700 28px Inter, sans-serif";
  ctx.fillText(String(article.category || "News").toUpperCase(), 72, 250);

  ctx.fillStyle = BRAND_INK;
  ctx.font = "800 64px Inter, sans-serif";
  const headlineLines = wrapLines(ctx, article.title, 936, 6);
  headlineLines.forEach((line, index) => {
    ctx.fillText(line, 72, 340 + index * 78);
  });

  const summaryTop = 340 + headlineLines.length * 78 + 36;
  ctx.fillStyle = BRAND_MUTED;
  ctx.font = "500 34px Inter, sans-serif";
  const summaryLines = wrapLines(ctx, article.description, 936, 6);
  summaryLines.forEach((line, index) => {
    ctx.fillText(line, 72, summaryTop + index * 48);
  });

  ctx.save();
  ctx.globalAlpha = 0.08;
  ctx.fillStyle = BRAND_INK;
  ctx.font = "800 92px Inter, sans-serif";
  ctx.translate(CARD_WIDTH / 2, CARD_HEIGHT / 2 + 40);
  ctx.rotate(-Math.PI / 10);
  ctx.textAlign = "center";
  ctx.fillText("SOCIALBUREAU", 0, 0);
  ctx.restore();

  ctx.fillStyle = "#FFFFFF";
  drawRoundedRect(ctx, 72, 1188, 560, 64, 32);
  ctx.fill();
  ctx.strokeStyle = "#E6E6EA";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = BRAND_INK;
  ctx.font = "700 24px Inter, sans-serif";
  ctx.textAlign = "left";
  ctx.fillText("SOCIALBUREAU  •  socialbureau.in", 98, 1229);

  ctx.fillStyle = BRAND_INK;
  ctx.font = "600 26px Inter, sans-serif";
  ctx.fillText("socialbureau.in/news", 72, 1310);

  ctx.fillStyle = BRAND_RED;
  ctx.fillRect(0, CARD_HEIGHT - 16, CARD_WIDTH, 16);

  return canvas;
}

export async function downloadInstagramShareCard(article) {
  const canvas = await renderInstagramShareCard(article);
  const blob = await new Promise((resolve, reject) => {
    canvas.toBlob((file) => {
      if (file) resolve(file);
      else reject(new Error("Could not export the share card."));
    }, "image/png");
  });

  const filename = `socialbureau-${article.slug || "news"}-instagram.png`;
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = objectUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
  return filename;
}
