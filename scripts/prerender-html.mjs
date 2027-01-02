import { readFile } from "node:fs/promises";
import path from "node:path";
import { NEWS_ARTICLES } from "../src/data/newsArticles.js";
import { PLAYBOOK_2027, PLAYBOOK_CHAPTERS, PLAYBOOK_FAQS } from "../src/data/playbook2027.js";
import { SERVICE_PACKS } from "../src/data/servicePacks.js";
import { getAllStaticRouteMeta } from "../src/seo/routeMeta.js";

const KEY_LINKS = [
  { href: "/", label: "Home" },
  { href: "/news", label: "News" },
  { href: "/news/2027-playbook", label: "2027 Marketing Playbook" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/blogs", label: "Blog articles" },
  { href: "/advertise", label: "Advertise" },
  { href: "/contact", label: "Contact" },
  { href: "/about", label: "About" },
  { href: "/pdf-tools", label: "PDF tools" },
];

const PAGE_COPY = {
  "/": {
    h1: "Digital Workflow Architect",
    kicker: "SocialBureau · Universal Client Tool",
    paragraphs: [
      "Any business. Any industry. Answer 7 sections and we generate your complete digital team structure, role-by-role responsibilities, platform workflow, KPI framework, and a 90-day execution plan — custom-built for your company.",
      "Official partner of Google, Meta & ClickUp. We help brands attract, pull, and influence at scale with our unique API Marketing framework.",
    ],
  },
  "/home": {
    h1: "Digital Workflow Architect",
    kicker: "SocialBureau · Universal Client Tool",
    paragraphs: [
      "Any business. Any industry. Answer 7 sections and we generate your complete digital team structure, role-by-role responsibilities, platform workflow, KPI framework, and a 90-day execution plan — custom-built for your company.",
    ],
  },
  "/about": {
    h1: "We build API-first growth for modern brands.",
    kicker: "API Marketing Agency",
    paragraphs: [
      "Combine integrations, measurable performance, and creative content to grow visibility, conversions, and sustainable value.",
      "Social Bureau is a results-driven digital marketing and branding agency dedicated to helping businesses build strong, credible, and future-ready brands. We partner with organizations to create strategic marketing solutions that enhance visibility, strengthen brand presence, and drive sustainable growth.",
    ],
    sections: [
      {
        h2: "Who We Are",
        paragraphs: [
          "Social Bureau is a results-driven digital marketing and branding agency dedicated to helping businesses build strong, credible, and future-ready brands.",
        ],
      },
      {
        h2: "Our Approach",
        paragraphs: [
          "With a balanced approach combining insight, creativity, and performance, we deliver end-to-end digital solutions including brand strategy, content development, social media management, and digital marketing.",
        ],
      },
      {
        h2: "Our Mission",
        paragraphs: [
          "Our mission is to empower businesses with strategic, results-driven digital and API marketing solutions that deliver consistent, measurable growth.",
        ],
      },
      {
        h2: "Our Vision",
        paragraphs: ["Redefining how brands grow and compete."],
      },
    ],
  },
  "/about-us": {
    h1: "We build API-first growth for modern brands.",
    kicker: "API Marketing Agency",
    paragraphs: [
      "Discover our API-first digital marketing agency built on data, innovation, and measurable growth to help modern brands scale sustainably.",
    ],
  },
  "/contact": {
    h1: "Let's Build What Your Market's Been Waiting For",
    paragraphs: [
      "Talk to SocialBureau about performance marketing, API integrations, web development, and digital growth strategy for your brand or business.",
    ],
  },
  "/advertise": {
    h1: "Advertise with SocialBureau",
    kicker: "Direct-sold advertising",
    paragraphs: [
      "SocialBureau publishes marketing education, career resources, and free document tools on socialbureau.in. Brands can work with us directly on sponsorships and partnerships that match the site's audience and editorial standards.",
    ],
    sections: [
      {
        h2: "Blog placements",
        paragraphs: [
          "Sponsor or partner on SocialBureau articles covering marketing, growth, HR, and digital operations. Placements are reviewed for editorial fit and labeled clearly for readers.",
        ],
      },
      {
        h2: "PDF and image tool sponsorships",
        paragraphs: [
          "Reach people using SocialBureau's free PDF and image tools. Sponsorships sit beside the tool experience and stay away from upload, convert, and download controls.",
        ],
      },
      {
        h2: "Brand partnerships",
        paragraphs: [
          "Collaborate on campaigns, educational content, events, or product storytelling with the SocialBureau team. We shape each partnership around the brand, audience, and publishing standards.",
        ],
      },
      {
        h2: "Start a conversation",
        paragraphs: [
          "Tell us about your brand, the placement you have in mind, and the timing. We will reply with availability, format options, and next steps. We do not publish traffic guarantees or package rates on this page.",
        ],
      },
    ],
  },
  "/services": {
    h1: "Data-Driven Digital Services. Fixed Pricing. Fast Turnaround.",
    kicker: "Productized Growth Services",
    paragraphs: [
      "Buy a fixed-scope SEO, content, or competitor-ad package online. We build it from your Search Console and GA4 data, then deliver it for your review.",
    ],
  },
  "/blog": {
    h1: "The Intelligence Journal",
    paragraphs: [
      "Stay updated with the latest marketing insights, trends, and strategies from SocialBureau. Your go-to source for digital marketing knowledge.",
      "Curating high-stakes data, architectural marketing, and human behavior analysis for the digital elite.",
    ],
  },
  "/news": {
    h1: "SocialBureau News",
    kicker: "Industry briefings",
    paragraphs: [
      "Dated explainers on digital marketing, Meta and Google Ads, API marketing, and AI workflows. These briefings stay close to public platform documentation and SocialBureau’s editorial standards. Longer how-to guides remain on the blog.",
    ],
  },
};

export function escapeHtml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatDate(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function renderRichText(text = "") {
  const parts = String(text).split(/(\[[^\]]+\]\([^)]+\))/g);
  return parts
    .map((part) => {
      const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (!match) return escapeHtml(part);
      const [, label, href] = match;
      const safeHref = escapeHtml(href);
      const external = /^https?:\/\//i.test(href);
      return `<a href="${safeHref}"${external ? ' rel="noopener noreferrer"' : ""}>${escapeHtml(label)}</a>`;
    })
    .join("");
}

function linkList(items) {
  return `<ul>${items
    .map((item) => `<li><a href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a></li>`)
    .join("")}</ul>`;
}

function navHtml() {
  return `<nav aria-label="Primary">${linkList(KEY_LINKS)}</nav>`;
}

function footerHtml(extraLinks = []) {
  const newsLinks = NEWS_ARTICLES.map((article) => ({
    href: `/news/${article.slug}`,
    label: article.title,
  }));
  const serviceLinks = [
    { href: "/api-marketing-agency-in-kochi", label: "API Marketing" },
    { href: "/performance-marketing-agency-in-kochi", label: "Performance Marketing" },
    { href: "/content-marketing-agency-in-kochi", label: "Content Marketing" },
    { href: "/web-development-agency-in-kochi", label: "Web Development" },
    { href: "/privacy-policy", label: "Privacy Policy" },
    { href: "/cookie-policy", label: "Cookie Policy" },
    { href: "/editorial-standards", label: "Editorial Standards" },
  ];
  return `<footer>
    <nav aria-label="Site sections">${linkList(KEY_LINKS)}</nav>
    <nav aria-label="News briefings">${linkList([{ href: "/news/2027-playbook", label: PLAYBOOK_2027.title }, ...newsLinks])}</nav>
    <nav aria-label="Services and policies">${linkList(serviceLinks)}</nav>
    ${extraLinks.length ? `<nav aria-label="Related pages">${linkList(extraLinks)}</nav>` : ""}
    <p>SocialBureau · <a href="/">socialbureau.in</a></p>
  </footer>`;
}

function wrapPage({ h1, kicker, byline, lead, body, extraLinks }) {
  return `<div class="sb-prerender">
    ${navHtml()}
    <main>
      ${kicker ? `<p>${escapeHtml(kicker)}</p>` : ""}
      <h1>${escapeHtml(h1)}</h1>
      ${byline ? `<p>${escapeHtml(byline)}</p>` : ""}
      ${lead ? `<p>${renderRichText(lead)}</p>` : ""}
      ${body || ""}
    </main>
    ${footerHtml(extraLinks)}
  </div>`;
}

function renderNewsBlock(block) {
  if (!block) return "";
  if (block.type === "h2") return `<h2>${escapeHtml(block.text)}</h2>`;
  if (block.type === "h3") return `<h3>${escapeHtml(block.text)}</h3>`;
  if (block.type === "p") return `<p>${renderRichText(block.text)}</p>`;
  if (block.type === "ul") {
    return `<ul>${(block.items || []).map((item) => `<li>${renderRichText(item)}</li>`).join("")}</ul>`;
  }
  if (block.type === "ol") {
    return `<ol>${(block.items || []).map((item) => `<li>${renderRichText(item)}</li>`).join("")}</ol>`;
  }
  if (block.type === "table") {
    const caption = block.caption ? `<caption>${escapeHtml(block.caption)}</caption>` : "";
    const headers = (block.headers || []).map((header) => `<th scope="col">${escapeHtml(header)}</th>`).join("");
    const rows = (block.rows || [])
      .map((row) => `<tr>${row.map((cell) => `<td>${renderRichText(cell)}</td>`).join("")}</tr>`)
      .join("");
    return `<table>${caption}<thead><tr>${headers}</tr></thead><tbody>${rows}</tbody></table>`;
  }
  if (block.type === "faq") {
    return (block.items || [])
      .map((item) => `<section><h3>${escapeHtml(item.q)}</h3><p>${renderRichText(item.a)}</p></section>`)
      .join("");
  }
  if (block.type === "sources") {
    return `<aside><h2>Sources</h2><ul>${(block.items || [])
      .map((item) => `<li><a href="${escapeHtml(item.href)}" rel="noopener noreferrer">${escapeHtml(item.label)}</a></li>`)
      .join("")}</ul></aside>`;
  }
  return "";
}

function newsArticleBody(article) {
  const related = (article.related || []).map((item) => ({ href: item.href, label: item.label }));
  const faqs = article.faqs?.length
    ? `<section><h2>FAQ</h2>${article.faqs
        .map((item) => `<h3>${escapeHtml(item.q)}</h3><p>${renderRichText(item.a)}</p>`)
        .join("")}</section>`
    : "";
  const body = `${(article.body || []).map(renderNewsBlock).join("\n")}
    ${faqs}
    ${
      related.length
        ? `<aside><h2>Related SocialBureau pages</h2>${linkList(related)}</aside>`
        : ""
    }`;
  const published = formatDate(article.datePublished);
  const modified = formatDate(article.dateModified);
  const byline = [
    article.author || "SocialBureau Editorial",
    published ? `Published ${published}` : "",
    modified && article.dateModified !== article.datePublished ? `Updated ${modified}` : "",
  ]
    .filter(Boolean)
    .join(" · ");

  return wrapPage({
    h1: article.title,
    kicker: article.category,
    byline,
    lead: article.description,
    body,
    extraLinks: related,
  });
}

function playbookBody() {
  const chapters = PLAYBOOK_CHAPTERS.map((chapter) => {
    const takeaways = (chapter.takeaways || [])
      .map((item) => `<article><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.text)}</p></article>`)
      .join("");
    const checklist = (chapter.checklist || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("");
    return `<section>
      <p>${escapeHtml(chapter.kicker)}</p>
      <h2>${escapeHtml(chapter.title)}</h2>
      <p>${escapeHtml(chapter.summary)}</p>
      ${(chapter.body || []).map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}
      ${takeaways}
      <h3>Q1 2027 action checklist</h3>
      <ol>${checklist}</ol>
    </section>`;
  }).join("");

  const faqs = PLAYBOOK_FAQS.map(
    (item) => `<section><h3>${escapeHtml(item.q)}</h3><p>${escapeHtml(item.a)}</p></section>`,
  ).join("");

  const related = [
    { href: "/news", label: "All news briefings" },
    { href: "/services", label: "Fixed-price service packs" },
    { href: "/blogs/campaign-vs-ad-set-vs-ad-understanding-metas-structure", label: "Campaign vs ad set vs ad" },
    { href: "/api-marketing-agency-in-kochi", label: "API marketing in Kochi" },
  ];

  return wrapPage({
    h1: PLAYBOOK_2027.title,
    kicker: PLAYBOOK_2027.category,
    byline: `${PLAYBOOK_2027.author} · Published ${formatDate(PLAYBOOK_2027.datePublished)}`,
    lead: PLAYBOOK_2027.description,
    body: `${chapters}<section><h2>Questions brands ask before 2027 planning</h2>${faqs}</section><aside><h2>Related SocialBureau pages</h2>${linkList(related)}</aside>`,
    extraLinks: related,
  });
}

function newsIndexBody() {
  const copy = PAGE_COPY["/news"];
  const cards = NEWS_ARTICLES.map(
    (article) => `<article>
      <p>${escapeHtml(article.category)} · ${escapeHtml(formatDate(article.datePublished))}</p>
      <h2><a href="/news/${escapeHtml(article.slug)}">${escapeHtml(article.title)}</a></h2>
      <p>${escapeHtml(article.description)}</p>
      <p><a href="/news/${escapeHtml(article.slug)}">Read briefing</a></p>
    </article>`,
  ).join("");

  return wrapPage({
    h1: copy.h1,
    kicker: copy.kicker,
    lead: copy.paragraphs[0],
    body: `<p><a href="/blog">blog</a></p>
      <article>
        <h2><a href="/news/2027-playbook">Go further into 2027</a></h2>
        <p>${escapeHtml(PLAYBOOK_2027.description)}</p>
        <p><a href="/news/2027-playbook">Explore 2027 Playbook</a></p>
      </article>
      ${cards}`,
  });
}

function servicesBody() {
  const copy = PAGE_COPY["/services"];
  const packs = SERVICE_PACKS.map(
    (pack) => `<article>
      <p>${escapeHtml(pack.kicker)} · ${escapeHtml(pack.turnaround)}</p>
      <h2>${escapeHtml(pack.name)}</h2>
      <p>${escapeHtml(pack.description)}</p>
      <p>${escapeHtml(pack.priceLabel)}${pack.cadence && pack.cadence !== "one-time" ? ` ${escapeHtml(pack.cadence)}` : ""}</p>
      <ul>${(pack.features || []).map((feature) => `<li>${escapeHtml(feature)}</li>`).join("")}</ul>
    </article>`,
  ).join("");
  return wrapPage({
    h1: copy.h1,
    kicker: copy.kicker,
    lead: copy.paragraphs[0],
    body: packs,
  });
}

function sanitizeBlogHtml(html = "") {
  return String(html)
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<iframe[\s\S]*?<\/iframe>/gi, "")
    .replace(/\son\w+=("[^"]*"|'[^']*'|[^\s>]+)/gi, "");
}

function blogPostHtml(post = {}) {
  const sections = Array.isArray(post.content) ? post.content : [];
  const html = sections
    .map((section) => {
      if (typeof section === "string") return sanitizeBlogHtml(section);
      if (section?.text) return sanitizeBlogHtml(section.text);
      if (section?.html) return sanitizeBlogHtml(section.html);
      return "";
    })
    .filter(Boolean)
    .join("\n");
  if (html.trim()) return html;
  if (post.excerpt) return `<p>${escapeHtml(post.excerpt)}</p>`;
  return `<p>${escapeHtml(post.description || "Read this SocialBureau article on marketing, growth, and digital strategy.")}</p>`;
}

function blogIndexBody(posts = []) {
  const copy = PAGE_COPY["/blog"];
  const items = posts
    .filter((post) => post?.slug)
    .map(
      (post) => `<article>
        <h2><a href="/blogs/${escapeHtml(post.slug)}">${escapeHtml(post.title || post.slug)}</a></h2>
        ${post.excerpt ? `<p>${escapeHtml(post.excerpt)}</p>` : ""}
      </article>`,
    )
    .join("");
  return wrapPage({
    h1: copy.h1,
    lead: copy.paragraphs[0],
    body: `${copy.paragraphs[1] ? `<p>${escapeHtml(copy.paragraphs[1])}</p>` : ""}${items}`,
    extraLinks: posts.filter((post) => post?.slug).map((post) => ({ href: `/blogs/${post.slug}`, label: post.title || post.slug })),
  });
}

function blogArticleBody(meta) {
  const post = meta.post || {};
  const title = post.title || meta.title;
  const byline = [post.author?.name || post.author, formatDate(post.publishedAt || post.createdAt || post.datePublished)]
    .filter(Boolean)
    .join(" · ");
  return wrapPage({
    h1: title,
    kicker: "SocialBureau Blog",
    byline,
    lead: meta.description,
    body: blogPostHtml({ ...post, description: meta.description }),
    extraLinks: [
      { href: "/blog", label: "All blog articles" },
      { href: "/news", label: "SocialBureau News" },
    ],
  });
}

function toolSeoForPath(routePath, toolSeo) {
  if (!toolSeo) return null;
  if (routePath === "/solutions") return toolSeo["solutions-landing"];
  if (routePath === "/pdf-tools") return toolSeo["pdf-landing"];
  if (routePath === "/image-tools") return toolSeo["image-landing"];
  if (routePath === "/content-tools") return toolSeo["content-landing"];
  if (routePath === "/ai-studio") return toolSeo["ai-landing"];
  const slug = routePath.split("/").filter(Boolean)[1];
  if (!slug) return null;
  if (slug === "image-to-pdf") return toolSeo["images-to-pdf"] || toolSeo[slug];
  return toolSeo[slug] || null;
}

function siblingToolLinks(routePath) {
  return getAllStaticRouteMeta()
    .filter((entry) => {
      if (routePath.startsWith("/pdf-tools")) return entry.path.startsWith("/pdf-tools");
      if (routePath.startsWith("/image-tools")) return entry.path.startsWith("/image-tools");
      if (routePath.startsWith("/content-tools")) return entry.path.startsWith("/content-tools");
      if (routePath.startsWith("/ai-studio")) return entry.path.startsWith("/ai-studio");
      return ["/pdf-tools", "/image-tools", "/content-tools", "/ai-studio", "/solutions"].includes(entry.path);
    })
    .filter((entry) => entry.path !== routePath)
    .map((entry) => ({ href: entry.path, label: entry.title.split("|")[0].trim() }));
}

function toolBody(routePath, meta, toolSeo) {
  const seo = toolSeoForPath(routePath, toolSeo);
  const siblings = siblingToolLinks(routePath);
  const faqs = (seo?.faqs || [])
    .map((item) => `<section><h3>${escapeHtml(item.q)}</h3><p>${escapeHtml(item.a)}</p></section>`)
    .join("");
  const paragraphs = (seo?.body || []).map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("");
  return wrapPage({
    h1: seo?.h1 || meta.title.split("|")[0].trim(),
    lead: seo?.description || meta.description,
    body: `${paragraphs}${faqs ? `<section><h2>FAQ</h2>${faqs}</section>` : ""}${
      siblings.length ? `<nav aria-label="Related tools">${linkList(siblings)}</nav>` : ""
    }`,
    extraLinks: siblings,
  });
}

function genericBody(meta) {
  const copy = PAGE_COPY[meta.path];
  const h1 = copy?.h1 || meta.title.split("|")[0].trim();
  const paragraphs = copy?.paragraphs?.length ? copy.paragraphs : [meta.description];
  const sections = (copy?.sections || [])
    .map(
      (section) =>
        `<section><h2>${escapeHtml(section.h2)}</h2>${(section.paragraphs || [])
          .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
          .join("")}</section>`,
    )
    .join("");
  const relatedRoutes = getAllStaticRouteMeta()
    .filter((entry) => entry.path !== meta.path && !entry.noindex)
    .slice(0, 12)
    .map((entry) => ({ href: entry.path, label: entry.title.split("|")[0].trim() }));

  return wrapPage({
    h1,
    kicker: copy?.kicker,
    lead: paragraphs[0],
    body: `${paragraphs
      .slice(1)
      .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
      .join("")}${sections}<nav aria-label="More SocialBureau pages">${linkList(relatedRoutes)}</nav>`,
    extraLinks: relatedRoutes,
  });
}

export async function loadToolSeo(rootDir) {
  const src = await readFile(path.join(rootDir, "src/pages/Solutions/Solutions.jsx"), "utf8");
  const startToken = "const TOOL_SEO = ";
  const start = src.indexOf(startToken);
  const end = src.indexOf("\n};\n\nexport default function Solutions");
  if (start < 0 || end < 0) {
    throw new Error("prerender-html: could not read TOOL_SEO from Solutions.jsx");
  }
  const literal = src.slice(start + startToken.length, end + 2);
  return Function(`"use strict"; return (${literal});`)();
}

export function renderRouteBody(meta, { toolSeo, blogPosts } = {}) {
  const routePath = meta.path;
  if (routePath === "/news") return newsIndexBody();
  if (routePath === "/news/2027-playbook") return playbookBody();
  if (routePath.startsWith("/news/")) {
    const article = NEWS_ARTICLES.find((entry) => `/news/${entry.slug}` === routePath);
    if (article) return newsArticleBody(article);
  }
  if (routePath === "/services") return servicesBody();
  if (routePath === "/blog" || routePath === "/blogs") return blogIndexBody(blogPosts || []);
  if (routePath.startsWith("/blogs/")) return blogArticleBody(meta);
  if (
    routePath === "/solutions" ||
    routePath.startsWith("/pdf-tools") ||
    routePath.startsWith("/image-tools") ||
    routePath.startsWith("/content-tools") ||
    routePath.startsWith("/ai-studio")
  ) {
    return toolBody(routePath, meta, toolSeo);
  }
  return genericBody(meta);
}

export const PRERENDER_STYLE = `<style id="sb-prerender-style">
  .sb-prerender{position:fixed!important;inset:0!important;width:auto!important;height:auto!important;margin:0!important;padding:0!important;overflow:hidden!important;opacity:0!important;pointer-events:none!important;z-index:-1!important;clip:auto;clip-path:none;border:0}
</style>
<noscript><style>.sb-prerender{position:static!important;inset:auto!important;width:auto!important;height:auto!important;margin:0!important;overflow:visible!important;opacity:1!important;pointer-events:auto!important;z-index:auto!important;clip:auto;clip-path:none;white-space:normal;padding:24px!important;color:#f5f5f7;background:#000;font-family:Inter,system-ui,sans-serif;line-height:1.6} .sb-prerender a{color:#E8001A}</style></noscript>`;
