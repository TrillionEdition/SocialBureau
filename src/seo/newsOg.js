import { SITE_URL } from "./site.js";

export const NEWS_OG_DIR = "/og/news";
export const NEWS_INDEX_OG_PATH = `${NEWS_OG_DIR}/index.png`;
export const NEWS_INDEX_OG_IMAGE = `${SITE_URL}${NEWS_INDEX_OG_PATH}`;

export function newsOgPath(slug) {
  return `${NEWS_OG_DIR}/${slug}.png`;
}

export function newsOgImage(slug) {
  return `${SITE_URL}${newsOgPath(slug)}`;
}

export function withNewsOgImage(article) {
  if (!article?.slug) return article;
  return {
    ...article,
    image: newsOgImage(article.slug),
    imageSrc: newsOgPath(article.slug),
    imageAlt: article.imageAlt || `${article.title} | SocialBureau News`,
  };
}
