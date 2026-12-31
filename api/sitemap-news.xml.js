import { NEWS_ARTICLES } from "../src/data/newsArticles.js";
import { PLAYBOOK_2027 } from "../src/data/playbook2027.js";

function escapeXml(str) {
  if (!str && str !== 0) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export default async function handler(req, res) {
  const SITE = "https://www.socialbureau.in";
  let xml = '<?xml version="1.0" encoding="UTF-8"?>';
  xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">';
  xml += `<url><loc>${SITE}/news</loc></url>`;

  for (const article of [PLAYBOOK_2027, ...NEWS_ARTICLES]) {
    xml += "<url>";
    xml += `<loc>${escapeXml(`${SITE}/news/${article.slug}`)}</loc>`;
    xml += "<news:news>";
    xml += "<news:publication>";
    xml += "<news:name>SocialBureau</news:name>";
    xml += "<news:language>en</news:language>";
    xml += "</news:publication>";
    xml += `<news:publication_date>${escapeXml(article.datePublished)}</news:publication_date>`;
    xml += `<news:title>${escapeXml(article.title)}</news:title>`;
    xml += "</news:news>";
    xml += "</url>";
  }

  xml += "</urlset>";
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "s-maxage=300, stale-while-revalidate=600");
  return res.status(200).send(xml);
}
