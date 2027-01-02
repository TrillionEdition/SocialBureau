import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { NEWS_ARTICLES } from "../src/data/newsArticles.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, "../dist");
const SITE_URL = "https://www.socialbureau.in";

const REQUIRED_TAGS = [
  "og:title",
  "og:description",
  "og:type",
  "og:url",
  "og:image",
  "og:site_name",
  "twitter:card",
  "twitter:title",
  "twitter:description",
  "twitter:image",
];

async function walkHtml(dir, files = []) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      await walkHtml(full, files);
    } else if (entry.name === "index.html") {
      files.push(full);
    }
  }
  return files;
}

function routeFromFile(file) {
  const relative = path.relative(DIST_DIR, file).replace(/\\/g, "/");
  if (relative === "index.html") return "/";
  return `/${relative.replace(/\/index\.html$/, "")}`;
}

function extractRoot(html) {
  const start = html.search(/<div id="root">/i);
  if (start < 0) return "";
  const openEnd = html.indexOf(">", start) + 1;
  let depth = 1;
  const tag = /<\/?div\b[^>]*>/gi;
  tag.lastIndex = openEnd;
  let match;
  while ((match = tag.exec(html))) {
    if (match[0].startsWith("</")) depth -= 1;
    else if (!match[0].endsWith("/>")) depth += 1;
    if (depth === 0) return html.slice(openEnd, match.index);
  }
  return html.slice(openEnd);
}

function tagValues(html, attr, name) {
  const pattern = new RegExp(`<meta\\s+[^>]*${attr}=["']${name}["'][^>]*>`, "gi");
  const tags = html.match(pattern) || [];
  return tags.map((tag) => {
    const content = tag.match(/content=["']([^"']*)["']/i);
    return content ? content[1] : "";
  });
}

function distFileForUrl(imageUrl) {
  const url = new URL(imageUrl);
  if (url.origin !== SITE_URL) return null;
  return path.join(DIST_DIR, url.pathname.replace(/^\//, ""));
}

async function fileExists(filePath) {
  try {
    const info = await stat(filePath);
    return info.isFile();
  } catch {
    return false;
  }
}

function fail(errors, route, message) {
  errors.push(`${route}: ${message}`);
}

async function main() {
  const files = await walkHtml(DIST_DIR);
  const errors = [];
  let headingOk = 0;
  let socialOk = 0;
  let newsOk = 0;

  if (!files.length) {
    console.error("verify-prerender: no HTML files found in dist/");
    process.exit(1);
  }

  for (const file of files) {
    const html = await readFile(file, "utf8");
    const route = routeFromFile(file);
    const root = extractRoot(html);
    const h1Count = (root.match(/<h1[\s>]/gi) || []).length;
    const internalLinks = [...root.matchAll(/<a\s+[^>]*href=["'](\/[^"']*)["']/gi)].map((match) => match[1]);

    if (h1Count < 1) fail(errors, route, "missing <h1> inside #root");
    if (internalLinks.length < 2) fail(errors, route, "needs multiple outgoing internal <a href=\"/...\"> links inside #root");
    if (h1Count >= 1 && internalLinks.length >= 2) headingOk += 1;

    for (const name of REQUIRED_TAGS) {
      const attr = name.startsWith("og:") ? "property" : "name";
      const values = tagValues(html, attr, name);
      if (values.length !== 1) fail(errors, route, `${name} count is ${values.length}, expected 1`);
      else if (!values[0].trim()) fail(errors, route, `${name} is empty`);
    }

    const ogImage = tagValues(html, "property", "og:image")[0];
    const twitterImage = tagValues(html, "name", "twitter:image")[0];
    const ogUrl = tagValues(html, "property", "og:url")[0];
    const ogType = tagValues(html, "property", "og:type")[0];
    const twitterCard = tagValues(html, "name", "twitter:card")[0];

    if (ogImage && twitterImage && ogImage !== twitterImage) {
      fail(errors, route, "twitter:image does not match og:image");
    }
    if (ogUrl && !ogUrl.startsWith(SITE_URL)) {
      fail(errors, route, `og:url is not an absolute ${SITE_URL} URL`);
    }
    if (twitterCard && twitterCard !== "summary_large_image") {
      fail(errors, route, "twitter:card must be summary_large_image");
    }
    if (route.startsWith("/news/") || route.startsWith("/blogs/")) {
      if (ogType && ogType !== "article") fail(errors, route, `og:type should be article, got ${ogType}`);
    }

    if (ogImage) {
      const local = distFileForUrl(ogImage);
      if (!local) fail(errors, route, `og:image is not a ${SITE_URL} asset: ${ogImage}`);
      else if (!(await fileExists(local))) fail(errors, route, `og:image file missing in dist: ${ogImage}`);
    }

    const socialComplete = REQUIRED_TAGS.every((name) => {
      const attr = name.startsWith("og:") ? "property" : "name";
      const values = tagValues(html, attr, name);
      return values.length === 1 && values[0].trim();
    });
    if (socialComplete) socialOk += 1;
  }

  const newsRoutes = ["/news/2027-playbook", ...NEWS_ARTICLES.map((article) => `/news/${article.slug}`)];
  for (const route of newsRoutes) {
    const file = route === "/" ? path.join(DIST_DIR, "index.html") : path.join(DIST_DIR, route.slice(1), "index.html");
    if (!(await fileExists(file))) {
      fail(errors, route, "prerendered news HTML file is missing");
      continue;
    }
    const html = await readFile(file, "utf8");
    const root = extractRoot(html);
    const article = route === "/news/2027-playbook" ? null : NEWS_ARTICLES.find((entry) => `/news/${entry.slug}` === route);
    const expectedTitle = route === "/news/2027-playbook" ? "2027 Marketing Playbook" : article.title;
    if (!root.includes("<h1>") || !root.includes(expectedTitle.slice(0, 24))) {
      fail(errors, route, "news HTML is missing the article headline");
    }
    if (!/<h2[\s>]/.test(root)) fail(errors, route, "news HTML is missing <h2> headings");
    if (article) {
      const sample = article.body.find((block) => block.type === "p")?.text?.slice(0, 48);
      if (sample && !root.includes(sample.slice(0, 32))) {
        fail(errors, route, "news HTML is missing article body text");
      }
    }
    newsOk += 1;
  }

  const adsTxt = await fileExists(path.join(DIST_DIR, "ads.txt"));
  const sitemap = await fileExists(path.join(DIST_DIR, "sitemap.xml"));
  if (!adsTxt) errors.push("dist/ads.txt is missing");
  if (!sitemap) errors.push("dist/sitemap.xml is missing");

  console.log(
    JSON.stringify(
      {
        pages: files.length,
        headingAndLinksOk: headingOk,
        socialTagsOk: socialOk,
        newsArticlesChecked: newsOk,
        errors: errors.length,
      },
      null,
      2,
    ),
  );

  if (errors.length) {
    console.error(errors.slice(0, 50).join("\n"));
    if (errors.length > 50) console.error(`...and ${errors.length - 50} more`);
    process.exit(1);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
