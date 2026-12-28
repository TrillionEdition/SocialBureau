export const BLOG_SEO_OVERRIDES = {
  "campaign-vs-ad-set-vs-ad-understanding-metas-structure": {
    title: "Campaign vs Ad Set vs Ad: Meta Ads Structure Explained | SocialBureau",
    description:
      "Learn what Meta campaigns, ad sets, and ads each control — objective, audience, placements, schedule, and creative — plus a practical testing sequence and FAQ.",
  },
  "youtube-channel-permissions-how-to-give-team-access-safely": {
    title: "YouTube Channel Permissions: Give Team Access Without Sharing Passwords | SocialBureau",
    description:
      "Give editors, managers, and agencies YouTube channel access safely. Use roles and permissions instead of sharing the Google account password.",
  },
  "why-api-marketing-changes-everything-for-developers-market": {
    title: "Why API Marketing Matters for Developers and Marketers | SocialBureau",
    description:
      "API marketing connects ads, analytics, CRM, and product events. Learn how developers and marketers can share conversion tracking, audience sync, and reporting without spreadsheet handoffs.",
  },
};

export function resolveBlogSeo(post = {}) {
  const override = BLOG_SEO_OVERRIDES[post.slug] || {};
  return {
    title: override.title || post.seo?.title || post.title || "SocialBureau Blog",
    description:
      override.description ||
      post.seo?.description ||
      post.excerpt ||
      "Read the latest marketing insights from SocialBureau.",
  };
}
