import { Helmet } from "react-helmet-async";

const SITE_URL = "https://www.socialbureau.in";

function normalizeAbsoluteUrl(value, fallback = SITE_URL) {
  if (!value) return fallback;
  if (/^https?:\/\//i.test(value)) return value;
  if (value.startsWith("//")) return `https:${value}`;
  const normalizedPath = value.startsWith("/") ? value : `/${value}`;
  return `${SITE_URL}${normalizedPath}`;
}

export default function Seo({
  title,
  description,
  keywords,
  image,
  imageAlt,
  url,
  canonicalUrl,
  noindex = false,
  ogType = "website",
  siteName = "SocialBureau",
  robots,
  publishedTime,
  modifiedTime,
}) {
  const resolvedCanonicalUrl = normalizeAbsoluteUrl(canonicalUrl || url || "/");
  const resolvedPageUrl = normalizeAbsoluteUrl(url || canonicalUrl || "/");
  const resolvedImageUrl = normalizeAbsoluteUrl(image || "/assets/socialbureau.png");
  const robotsContent = noindex ? "noindex, nofollow" : robots;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <link rel="canonical" href={resolvedCanonicalUrl} />
      {robotsContent && <meta name="robots" content={robotsContent} />}

      <meta property="og:site_name" content={siteName} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={resolvedImageUrl} />
      {imageAlt && <meta property="og:image:alt" content={imageAlt} />}
      <meta property="og:url" content={resolvedPageUrl} />
      <meta property="og:type" content={ogType} />
      {publishedTime && <meta property="article:published_time" content={publishedTime} />}
      {modifiedTime && <meta property="article:modified_time" content={modifiedTime} />}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={resolvedImageUrl} />
    </Helmet>
  );
}

