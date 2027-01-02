import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { getAllStaticRouteMeta } from "../src/seo/routeMeta.js";
import { resolveBlogSeo } from "../src/seo/blogSeoOverrides.js";
import { applyBlogContentOverride, getBlogContentOverride } from "../src/seo/blogContentOverrides.js";
import { NEWS_ARTICLES } from "../src/data/newsArticles.js";
import { SERVICE_PACKS } from "../src/data/servicePacks.js";
import {
  generateArticleSchema,
  generateNewsArticleSchema,
  generateNewsIndexSchema,
  generatePlaybookFaqSchema,
  generateServicesPageSchema,
} from "../src/utils/schema.js";
import { PLAYBOOK_2027, PLAYBOOK_FAQS } from "../src/data/playbook2027.js";
import {
  ADSENSE_SCRIPT_SRC,
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE_HEIGHT,
  DEFAULT_OG_IMAGE_WIDTH,
  SITE_LOCALE,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
} from "../src/seo/site.js";
import { NEWS_INDEX_OG_IMAGE } from "../src/seo/newsOg.js";
import { PRERENDER_STYLE, escapeHtml, loadToolSeo, renderRouteBody } from "./prerender-html.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const DIST_DIR = path.resolve(__dirname, "../dist");
const BLOG_API = (process.env.PRERENDER_BLOG_API || "https://api.socialbureau.in/socialbureau/blog").replace(/\/$/, "");

function upsertTag(html, pattern, replacement) {
  if (pattern.test(html)) return html.replace(pattern, replacement);
  return html.replace("</head>", `  ${replacement}\n</head>`);
}

function stripSocialTags(html) {
  return html.replace(
    /<meta\s+[^>]*(?:property|name)=["'](?:og:[^"']+|twitter:[^"']+)["'][^>]*>\s*/gi,
    "",
  );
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

function injectJsonLd(html, data) {
  if (!data) return html;
  const payload = Array.isArray(data) ? data : [data];
  const tags = payload
    .filter(Boolean)
    .map((entry) => `  <script type="application/ld+json">${JSON.stringify(entry)}</script>`)
    .join("\n");
  return html.replace("</head>", `${tags}\n</head>`);
}

function localImagePath(imageUrl) {
  if (!imageUrl) return null;
  try {
    const url = new URL(imageUrl, SITE_URL);
    if (url.origin !== SITE_URL) return null;
    return url.pathname;
  } catch {
    return imageUrl.startsWith("/") ? imageUrl : null;
  }
}

function resolveOgImage(meta) {
  const localPath = localImagePath(meta.image);
  if (localPath && (localPath.startsWith("/og/") || localPath === "/og-image.png")) {
    return {
      image: `${SITE_URL}${localPath}`,
      width: DEFAULT_OG_IMAGE_WIDTH,
      height: DEFAULT_OG_IMAGE_HEIGHT,
    };
  }
  if (meta.path === "/news") {
    return {
      image: NEWS_INDEX_OG_IMAGE,
      width: DEFAULT_OG_IMAGE_WIDTH,
      height: DEFAULT_OG_IMAGE_HEIGHT,
    };
  }
  if (meta.path?.startsWith("/news/")) {
    const slug = meta.path.slice("/news/".length);
    return {
      image: `${SITE_URL}/og/news/${slug}.png`,
      width: DEFAULT_OG_IMAGE_WIDTH,
      height: DEFAULT_OG_IMAGE_HEIGHT,
    };
  }
  return {
    image: DEFAULT_OG_IMAGE,
    width: DEFAULT_OG_IMAGE_WIDTH,
    height: DEFAULT_OG_IMAGE_HEIGHT,
  };
}

function resolveOgType(meta) {
  if (meta.ogType) return meta.ogType;
  if (meta.path?.startsWith("/news/") || meta.path?.startsWith("/blogs/")) return "article";
  return "website";
}

function socialTags(meta) {
  const og = resolveOgImage(meta);
  const type = resolveOgType(meta);
  const title = escapeHtml(meta.title);
  const description = escapeHtml(meta.description);
  const url = escapeHtml(meta.canonical);
  const image = escapeHtml(og.image);
  const imageAlt = escapeHtml(meta.imageAlt || meta.title);
  return [
    `<meta property="og:site_name" content="${escapeHtml(meta.siteName || SITE_NAME)}" />`,
    `<meta property="og:locale" content="${SITE_LOCALE}" />`,
    `<meta property="og:type" content="${escapeHtml(type)}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="${og.width}" />`,
    `<meta property="og:image:height" content="${og.height}" />`,
    `<meta property="og:image:alt" content="${imageAlt}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${image}" />`,
  ]
    .map((tag) => `  ${tag}`)
    .join("\n");
}

function injectRoot(html, bodyHtml) {
  if (/<div id="root"><\/div>/.test(html)) {
    return html.replace('<div id="root"></div>', `<div id="root">${bodyHtml}</div>`);
  }
  return html.replace(/<div id="root">[\s\S]*?<\/div>/, `<div id="root">${bodyHtml}</div>`);
}

function applyMeta(html, meta, bodyHtml) {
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

  next = stripSocialTags(next);
  next = next.replace("</head>", `${socialTags(meta)}\n</head>`);

  if (!next.includes('id="sb-prerender-style"')) {
    next = next.replace("</head>", `  ${PRERENDER_STYLE}\n</head>`);
  }

  if (meta.robots) {
    next = upsertTag(
      next,
      /<meta\s+name=["']robots["'][^>]*>/i,
      `<meta name="robots" content="${escapeHtml(meta.robots)}" />`,
    );
  }

  if (meta.noindex) {
    next = upsertTag(
      next,
      /<meta\s+name=["']robots["'][^>]*>/i,
      `<meta name="robots" content="noindex, nofollow" />`,
    );
  }

  next = injectJsonLd(next, meta.jsonLd);
  next = meta.adsense === false ? stripAdSense(next) : ensureAdSense(next);
  next = injectRoot(next, bodyHtml);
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

function blogShellMeta(post) {
  const merged = applyBlogContentOverride(post);
  const seo = resolveBlogSeo(merged);
  const override = getBlogContentOverride(merged.slug);
  return {
    path: `/blogs/${merged.slug}`,
    title: seo.title,
    description: seo.description,
    canonical: absoluteUrl(`/blogs/${merged.slug}`),
    noindex: false,
    adsense: true,
    ogType: "article",
    image: DEFAULT_OG_IMAGE,
    imageAlt: seo.title,
    siteName: SITE_NAME,
    post: merged,
    jsonLd: override
      ? generateArticleSchema({
          ...merged,
          seo: { title: seo.title, description: seo.description },
        })
      : undefined,
  };
}

async function loadBlogMeta() {
  const overrideFallbacks = Object.keys(
    (await import("../src/seo/blogContentOverrides.js")).BLOG_CONTENT_OVERRIDES,
  ).map((slug) => blogShellMeta({ slug, title: slug, excerpt: "" }));

  try {
    const listPayload = await fetchJson(`${BLOG_API}?published=true&limit=250`);
    const posts = Array.isArray(listPayload?.data) ? listPayload.data : [];
    const detailed = await mapPool(posts, 8, async (post) => {
      if (!post?.slug) return null;
      try {
        const detail = await fetchJson(`${BLOG_API}/${encodeURIComponent(post.slug)}`);
        const full = detail?.data || detail?.blog || post;
        return blogShellMeta({ ...post, ...full, slug: post.slug });
      } catch {
        return blogShellMeta(post);
      }
    });
    const merged = [...detailed.filter(Boolean), ...overrideFallbacks];
    const seen = new Set();
    return merged.filter((entry) => {
      if (seen.has(entry.path)) return false;
      seen.add(entry.path);
      return true;
    });
  } catch (error) {
    console.warn("prerender-meta: blog fetch failed, continuing with static routes only.", error.message);
    return overrideFallbacks;
  }
}

function extraStaticMeta() {
  const newsArticleMeta = NEWS_ARTICLES.map((article) => ({
    path: `/news/${article.slug}`,
    title: `${article.title} | SocialBureau News`,
    description: article.description,
    canonical: absoluteUrl(`/news/${article.slug}`),
    noindex: false,
    adsense: true,
    ogType: "article",
    image: article.image,
    imageAlt: article.imageAlt || article.title,
    siteName: "SocialBureau",
    robots: "index, follow, max-image-preview:large",
    jsonLd: article.faqs?.length
      ? [generateNewsArticleSchema(article), generatePlaybookFaqSchema(article.faqs)]
      : generateNewsArticleSchema(article),
  }));

  return [
    {
      path: "/news",
      title: "SocialBureau News | Digital Marketing, Ads & API Briefings",
      description:
        "Industry briefings from SocialBureau on Meta and Google Ads, API marketing, measurement, and AI marketing workflows.",
      canonical: absoluteUrl("/news"),
      adsense: true,
      image: NEWS_INDEX_OG_IMAGE,
      imageAlt: "SocialBureau News",
      siteName: "SocialBureau",
      jsonLd: generateNewsIndexSchema([PLAYBOOK_2027, ...NEWS_ARTICLES]),
    },
    {
      path: "/news/2027-playbook",
      title: `${PLAYBOOK_2027.title} | SocialBureau News`,
      description: PLAYBOOK_2027.description,
      canonical: absoluteUrl("/news/2027-playbook"),
      noindex: false,
      adsense: true,
      ogType: "article",
      image: PLAYBOOK_2027.image,
      imageAlt: PLAYBOOK_2027.imageAlt,
      siteName: "SocialBureau",
      robots: "index, follow, max-image-preview:large",
      jsonLd: [generateNewsArticleSchema(PLAYBOOK_2027), generatePlaybookFaqSchema(PLAYBOOK_FAQS)],
    },
    {
      path: "/services",
      title: "Digital Services Storefront | Fixed-Price SEO, Content & Ad Packs | SocialBureau",
      description:
        "Order SocialBureau productized digital services in INR: technical SEO audit, monthly SEO blog and social pack, competitor ad teardown, and weekly SEO monitoring.",
      canonical: absoluteUrl("/services"),
      adsense: true,
      jsonLd: generateServicesPageSchema(SERVICE_PACKS),
    },
    {
      path: "/blogs",
      title: "SocialBureau Blog | Marketing Intelligence Journal",
      description:
        "Stay updated with the latest marketing insights, trends, and strategies from SocialBureau. Your go-to source for digital marketing knowledge.",
      canonical: absoluteUrl("/blog"),
      adsense: true,
    },
    ...newsArticleMeta,
  ];
}

async function main() {
  const template = await readFile(path.join(DIST_DIR, "index.html"), "utf8");
  const toolSeo = await loadToolSeo(ROOT_DIR);
  const blogMeta = await loadBlogMeta();
  const blogPosts = blogMeta.map((entry) => entry.post).filter(Boolean);
  const routes = [...extraStaticMeta(), ...getAllStaticRouteMeta(), ...blogMeta];
  const seen = new Set();

  for (const meta of routes) {
    if (!meta?.path || seen.has(meta.path)) continue;
    seen.add(meta.path);
    const resolved = {
      ...meta,
      canonical: meta.canonical || absoluteUrl(meta.path),
      image: meta.image || resolveOgImage(meta).image,
    };
    const html = applyMeta(template, resolved, renderRouteBody(resolved, { toolSeo, blogPosts }));
    await writeRouteHtml(meta.path, html);
  }

  console.log(`prerender-meta: wrote ${seen.size} HTML shells for ${SITE_URL}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
