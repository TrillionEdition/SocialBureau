function clean(obj) {
  if (Array.isArray(obj)) return obj.map(clean).filter((v) => v !== undefined);
  if (obj && typeof obj === 'object') {
    const out = {};
    Object.keys(obj).forEach((k) => {
      const v = clean(obj[k]);
      if (v !== undefined && v !== null && !(typeof v === 'string' && v.trim() === '')) out[k] = v;
    });
    return Object.keys(out).length ? out : undefined;
  }
  return obj;
}

const SITE_URL = 'https://www.socialbureau.in';
const PUBLISHER_LOGO = `${SITE_URL}/assets/logo.webp`;

export function generateHomepageSchemas({
  name = 'Social Bureau',
  url = SITE_URL,
  logo = `${SITE_URL}/assets/logo.png`,
  telephone,
  address = {
    streetAddress: undefined,
    addressLocality: 'Kochi',
    addressRegion: 'Kerala',
    addressCountry: 'India',
    postalCode: undefined,
  },
  businessType = 'Digital Marketing Agency',
} = {}) {
  const org = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name,
    url,
    logo,
  };

  const localBusiness = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService", // Better for a marketing agency
  name,
  image: logo,
  "@id": url,
  url,
  telephone: "+918714952665",
  priceRange: "$$",

  address: {
    "@type": "PostalAddress",
    streetAddress: address.streetAddress,
    addressLocality: address.addressLocality,
    addressRegion: address.addressRegion,
    postalCode: address.postalCode,
    addressCountry: address.addressCountry,
  },

  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+918714952665",
      contactType: "customer support",
    },
  ],

  areaServed: {
    "@type": "Country",
    name: "India",
  },
};

  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name,
    url,
  };

  return clean([org, localBusiness, website]);
}

export function generateBlogPostingSchema(post = {}) {
  if (!post) return null;
  const url = post.url || `${SITE_URL}/blogs/${post.slug || post._id}`;
  const image = post.image || post.featuredImage || undefined;
  const datePublished = post.publishedAt || post.createdAt ? new Date(post.publishedAt || post.createdAt).toISOString() : undefined;
  const dateModified = post.dateModified || post.updatedAt ? new Date(post.dateModified || post.updatedAt).toISOString() : datePublished;
  const authorName = post.authorName
    || (typeof post.author === 'string' ? post.author : post.author?.name)
    || post.authorObj?.name
    || 'SocialBureau';
  const headline = (post.seo && post.seo.title) || post.title || undefined;
  const description = (post.seo && post.seo.description) || post.excerpt || post.description || undefined;

  const articleBody = (Array.isArray(post.content)
    ? post.content.map((s) => (typeof s === 'string' ? s : s?.text || '')).join('\n')
    : post.content || post.body || '')
    .replace(/<[^>]*>/g, '')
    .trim();

  const schema = {
    '@context': 'https://schema.org',
    '@type': post.schemaType || 'BlogPosting',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    headline,
    description,
    image: image ? [image] : undefined,
    author: {
      '@type': authorName === 'SocialBureau' ? 'Organization' : 'Person',
      name: authorName,
    },
    publisher: {
      '@type': 'Organization',
      name: 'SocialBureau',
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: PUBLISHER_LOGO,
      },
    },
    datePublished,
    dateModified,
    articleBody: articleBody ? articleBody.slice(0, 20000) : undefined,
  };

  return clean(schema);
}

export function generateArticleSchema(post = {}) {
  return generateBlogPostingSchema({ ...post, schemaType: 'Article' });
}

export function generateNewsArticleSchema(article = {}) {
  if (!article?.slug) return null;
  const url = `${SITE_URL}/news/${article.slug}`;
  const publisherName = article.publisher || 'SocialBureau';
  const publisherLogo = {
    '@type': 'ImageObject',
    url: PUBLISHER_LOGO,
  };
  return clean({
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: article.title,
    description: article.description,
    datePublished: article.datePublished,
    dateModified: article.dateModified || article.datePublished,
    author: {
      '@type': 'Organization',
      name: article.author || 'SocialBureau Editorial',
      url: SITE_URL,
      logo: publisherLogo,
    },
    publisher: {
      '@type': 'Organization',
      name: publisherName,
      url: SITE_URL,
      logo: publisherLogo,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    image: article.image ? [article.image] : [`${SITE_URL}/og/news/${article.slug}.png`],
    articleSection: article.category,
    keywords: Array.isArray(article.keywords) ? article.keywords.join(', ') : article.keywords,
    inLanguage: 'en',
    isAccessibleForFree: true,
    url,
  });
}

export function generatePlaybookFaqSchema(faqs = []) {
  return clean({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  });
}

export function generateNewsIndexSchema(articles = []) {
  return clean({
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'SocialBureau News',
    url: `${SITE_URL}/news`,
    hasPart: articles.map((article) => ({
      '@type': 'NewsArticle',
      headline: article.title,
      url: `${SITE_URL}/news/${article.slug}`,
      datePublished: article.datePublished,
    })),
  });
}

export function generateServicesPageSchema(packs = []) {
  return clean({
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name: 'SocialBureau productized digital services',
    url: `${SITE_URL}/services`,
    itemListElement: packs.map((pack, index) => ({
      '@type': 'Offer',
      position: index + 1,
      name: pack.name,
      price: pack.priceInr,
      priceCurrency: 'INR',
      url: `${SITE_URL}/services`,
      availability: 'https://schema.org/InStock',
    })),
  });
}

export function generateServiceSchema(service = {}, breadcrumbs = []) {
  const url = service.url || `${SITE_URL}/services/${encodeURIComponent(service.slug || service.title || '')}`;

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title || service.name,
    description: service.meta?.description || service.description || undefined,
    serviceType: service.title || undefined,
    provider: {
      '@type': 'Organization',
      name: 'Social Bureau',
      url: SITE_URL,
    },
    url,
  };

  const breadcrumb = breadcrumbs && breadcrumbs.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((b, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: b.name,
          item: b.url,
        })),
      }
    : undefined;

  return clean([serviceSchema, breadcrumb]);
}

export default {
  generateHomepageSchemas,
  generateBlogPostingSchema,
  generateArticleSchema,
  generateNewsArticleSchema,
  generateNewsIndexSchema,
  generatePlaybookFaqSchema,
  generateServicesPageSchema,
  generateServiceSchema,
};

