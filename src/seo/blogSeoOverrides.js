export const BLOG_SEO_OVERRIDES = {
  "campaign-vs-ad-set-vs-ad-understanding-metas-structure": {
    title: "Campaign vs Ad Set vs Ad: Meta Ads Structure Explained | SocialBureau",
    description:
      "See how Meta campaigns, ad sets, and ads work together. Learn what each level controls — objective, audience, budget, placements, and creative — so Ads Manager stays organized.",
  },
  "youtube-channel-permissions-how-to-give-team-access-safely": {
    title: "YouTube Channel Permissions: Give Team Access Without Sharing Passwords | SocialBureau",
    description:
      "Give editors, managers, and agencies YouTube channel access safely. Use roles and permissions instead of sharing the Google account password.",
  },
  "why-api-marketing-changes-everything-for-developers-market": {
    title: "API Marketing for Developers and Marketers | SocialBureau",
    description:
      "API Marketing connects engineering and growth. Learn how developers and marketers can automate campaigns, tracking, and distribution with APIs.",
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
