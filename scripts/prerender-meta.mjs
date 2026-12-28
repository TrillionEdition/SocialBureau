import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { getAllStaticRouteMeta } from "../src/seo/routeMeta.js";
import { resolveBlogSeo } from "../src/seo/blogSeoOverrides.js";
import { ADSENSE_SCRIPT_SRC, SITE_URL, absoluteUrl } from "../src/seo/site.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, "../dist");
const BLOG_API = (process.env.PRERENDER_BLOG_API || "https://api.socialbureau.in/socialbureau/blog").replace(/\/$/, "");

function escapeHtml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function upsertTag(html, pattern, replacement) {
  if (pattern.test(html)) return html.replace(pattern, replacement);
  return html.replace("</head>", `  ${replacement}\n</head>`);
}

function stripAdSense(html) {
  return html
    .replace(/\s*<script[^>]*pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js[\s\S]*?<\/script>/gi, "")
    .replace(/\s*<link[^>]*pagead2\.googlesyndication\.com[^>]*>/gi, "");
}

function ensureAdSense(html) {
  if (html.includes("pagead2.googlesyndication.com/pagead/js/adsbygoogle.js")) return html;
  const tag = `  <script async src="${ADSENSE_SCRIPT_SRC}" crossorigin="anonymous"></script>\n`;
  return html.replace("</head>", `${tag}</head>`);
}

function applyMeta(html, meta) {
  let next = html;
  next = upsertTag(next, /<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(meta.title)}</title>`);
  next = upsertTag(
    next,
    /<meta\s+name=["']description["'][\s\S]*?>/i,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`,
  );
  next = upsertTag(
    next,
    /<link\s+rel=["']canonical["'][^>]*>/i,
    `<link rel="canonical" href="${escapeHtml(meta.canonical)}" />`,
  );
  next = upsertTag(
    next,
    /<meta\s+property=["']og:title["'][^>]*>/i,
    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
  );
  next = upsertTag(
    next,
    /<meta\s+property=["']og:description["'][^>]*>/i,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
  );
  next = upsertTag(
    next,
    /<meta\s+property=["']og:url["'][^>]*>/i,
    `<meta property="og:url" content="${escapeHtml(meta.canonical)}" />`,
  );

  if (meta.noindex) {
    next = upsertTag(
      next,
      /<meta\s+name=["']robots["'][^>]*>/i,
      `<meta name="robots" content="noindex, nofollow" />`,
    );
  }

  next = meta.adsense === false ? stripAdSense(next) : ensureAdSense(next);
  return next;
}

async function writeRouteHtml(routePath, html) {
  if (routePath === "/") {
    await writeFile(path.join(DIST_DIR, "index.html"), html);
    return;
  }
  const dir = path.join(DIST_DIR, routePath.replace(/^\//, ""));
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, "index.html"), html);
}

async function fetchJson(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) throw new Error(`${url} responded ${response.status}`);
    return await response.json();
  } finally {
    clearTimeout(timer);
  }
}

async function mapPool(items, limit, mapper) {
  const results = new Array(items.length);
  let index = 0;
  async function worker() {
    while (index < items.length) {
      const current = index;
      index += 1;
      results[current] = await mapper(items[current], current);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;
}

async function loadBlogMeta() {
  try {
    const listPayload = await fetchJson(`${BLOG_API}?published=true&limit=250`);
    const posts = Array.isArray(listPayload?.data) ? listPayload.data : [];
    const detailed = await mapPool(posts, 8, async (post) => {
      if (!post?.slug) return null;
      try {
        const detail = await fetchJson(`${BLOG_API}/${encodeURIComponent(post.slug)}`);
        const full = detail?.data || detail?.blog || post;
        const seo = resolveBlogSeo({ ...post, ...full, slug: post.slug });
        return {
          path: `/blogs/${post.slug}`,
          title: seo.title,
          description: seo.description,
          canonical: absoluteUrl(`/blogs/${post.slug}`),
          noindex: false,
          adsense: true,
        };
      } catch {
        const seo = resolveBlogSeo(post);
        return {
          path: `/blogs/${post.slug}`,
          title: seo.title,
          description: seo.description,
          canonical: absoluteUrl(`/blogs/${post.slug}`),
          noindex: false,
          adsense: true,
        };
      }
    });
    return detailed.filter(Boolean);
  } catch (error) {
    console.warn("prerender-meta: blog fetch failed, continuing with static routes only.", error.message);
    return [];
  }
}

async function main() {
  const template = await readFile(path.join(DIST_DIR, "index.html"), "utf8");
  const routes = [...getAllStaticRouteMeta(), ...(await loadBlogMeta())];
  const seen = new Set();

  for (const meta of routes) {
    if (!meta?.path || seen.has(meta.path)) continue;
    seen.add(meta.path);
    const html = applyMeta(template, {
      ...meta,
      canonical: meta.canonical || absoluteUrl(meta.path),
    });
    await writeRouteHtml(meta.path, html);
  }

  console.log(`prerender-meta: wrote ${seen.size} HTML shells for ${SITE_URL}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
