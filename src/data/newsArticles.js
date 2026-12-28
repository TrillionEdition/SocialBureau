export const NEWS_PUBLISHER = {
  name: "SocialBureau",
  url: "https://www.socialbureau.in",
  logo: "https://www.socialbureau.in/assets/logo.webp",
};

export const NEWS_ARTICLES = [
  {
    slug: "meta-campaign-ad-set-ad-structure-for-cleaner-tests",
    title: "Meta Campaign, Ad Set, and Ad Levels Still Decide Whether a Test Is Readable",
    description:
      "A SocialBureau briefing on Meta Ads Manager structure: what campaigns, ad sets, and ads control, and why mixing those jobs makes results hard to trust.",
    datePublished: "2026-12-26T08:00:00.000Z",
    dateModified: "2026-12-28T08:00:00.000Z",
    author: "SocialBureau Editorial",
    category: "Meta Ads",
    image: "https://www.socialbureau.in/assets/socialbureau.png",
    imageSrc: "/assets/socialbureau.png",
    imageAlt: "SocialBureau",
    body: [
      {
        type: "p",
        text: "Meta’s Ads Manager still organizes paid social work as campaign, ad set, and ad. That hierarchy is not a naming preference. It is the control surface for objective, delivery, and creative. When teams collapse those jobs into one messy campaign, later reports cannot say whether the offer, the audience, or the asset caused the result.",
      },
      {
        type: "h2",
        text: "What each level is for",
      },
      {
        type: "p",
        text: "The campaign holds the objective, such as traffic, leads, or sales. The ad set holds delivery rules: audience, placements, schedule, and, depending on setup, budget. The ad holds the text, image or video, and destination. Meta’s public Ads Manager documentation describes this same split, even as Advantage+ options automate some choices inside it.",
      },
      {
        type: "h2",
        text: "A cleaner testing rule",
      },
      {
        type: "p",
        text: "Write the question first. If the question is about creative, keep the campaign and ad set stable and change the ad. If the question is about audience, add or edit an ad set. If the business goal changed, start a campaign with the matching objective. This is ordinary account hygiene, and it is the difference between a test and a pile of overlapping edits.",
      },
      {
        type: "h2",
        text: "What this briefing does not claim",
      },
      {
        type: "p",
        text: "Structure does not guarantee cheaper results. Measurement still depends on a working conversion path, consent handling, and a landing page that matches the ad. For a longer operating guide, read SocialBureau’s refreshed article on campaign vs ad set vs ad. For campaign operations support, see the performance marketing page.",
      },
    ],
    related: [
      { href: "/blogs/campaign-vs-ad-set-vs-ad-understanding-metas-structure", label: "Campaign vs ad set vs ad" },
      { href: "/performance-marketing-agency-in-kochi", label: "Performance marketing in Kochi" },
      { href: "/services", label: "Productized service packs" },
    ],
  },
  {
    slug: "why-conversions-api-still-matters-with-meta-pixel",
    title: "Why the Meta Pixel and Conversions API Still Belong in the Same Measurement Plan",
    description:
      "An evergreen explainer on browser pixels, server-side conversion events, consent, and deduplication for Meta advertising measurement.",
    datePublished: "2026-12-27T08:00:00.000Z",
    dateModified: "2026-12-28T08:00:00.000Z",
    author: "SocialBureau Editorial",
    category: "Measurement",
    image: "https://www.socialbureau.in/assets/socialbureau.png",
    imageSrc: "/assets/socialbureau.png",
    imageAlt: "SocialBureau",
    body: [
      {
        type: "p",
        text: "Browser tags and server events solve different parts of conversion measurement. The Meta Pixel can observe actions in the browser. The Conversions API lets a server send events Meta can use for ads measurement and optimization. Meta documents both tools, and many advertisers run them together.",
      },
      {
        type: "h2",
        text: "Why a pixel alone is incomplete",
      },
      {
        type: "p",
        text: "Browsers limit cookies, users decline consent, and blockers interfere with client-side scripts. Those are public, well-known constraints. A missing browser event does not always mean the business event never happened. It means the browser path did not report it.",
      },
      {
        type: "h2",
        text: "What a server event needs",
      },
      {
        type: "p",
        text: "A useful Conversions API event is not a secret dump of customer data. It needs a defined event name, a timestamp, a source, and the matching rules Meta documents for customer information parameters. If the Pixel also fires, a shared event ID helps deduplicate. Consent still applies. Server-side delivery is not a reason to ignore a user’s choice.",
      },
      {
        type: "h2",
        text: "Operational takeaway",
      },
      {
        type: "p",
        text: "Treat measurement as infrastructure. Log events, monitor failures, and reconcile ad-platform conversions with CRM outcomes. SocialBureau’s API marketing guide covers the developer and marketer split in more detail. Teams that want a fixed-scope tracking or SEO review can start from the services storefront.",
      },
    ],
    related: [
      { href: "/blogs/meta-pixel-vs-conversions-api-what-marketers-need-to-know", label: "Meta Pixel vs Conversions API" },
      { href: "/blogs/why-api-marketing-changes-everything-for-developers-market", label: "API marketing for developers and marketers" },
      { href: "/api-marketing-agency-in-kochi", label: "API marketing in Kochi" },
    ],
  },
  {
    slug: "google-discover-and-helpful-content-for-marketing-publishers",
    title: "Google Discover Rewards Useful Pages, Not Thin Recycled Updates",
    description:
      "A practical briefing on Google Discover eligibility, helpful content, large image previews, and why marketing publishers should separate news explainers from evergreen blog posts.",
    datePublished: "2026-12-27T12:00:00.000Z",
    dateModified: "2026-12-28T08:00:00.000Z",
    author: "SocialBureau Editorial",
    category: "Search",
    image: "https://www.socialbureau.in/assets/socialbureau.png",
    imageSrc: "/assets/socialbureau.png",
    imageAlt: "SocialBureau",
    body: [
      {
        type: "p",
        text: "Google Discover is a feed experience, not a query box. Google’s public documentation says Discover can show content based on a person’s interests and that pages should follow the same content policies as Search. There is no separate Discover spam exception for marketing sites.",
      },
      {
        type: "h2",
        text: "What publishers can control",
      },
      {
        type: "p",
        text: "Publishers cannot force a Discover impression. They can make pages eligible and useful: original reporting or explanation, clear dates, a crawlable URL, and images that meet Google’s preview guidance. Google has documented max-image-preview:large as a robots setting that allows larger image previews, which matters for Discover presentation.",
      },
      {
        type: "h2",
        text: "News pages and blog pages do different jobs",
      },
      {
        type: "p",
        text: "A blog post can be a durable how-to. A news or briefing page should explain a current industry practice with a visible publish date, an author, and a publisher. Recycling a thin blog excerpt as “breaking news” helps neither readers nor Search. SocialBureau’s news section is built for dated industry briefings. The blog remains the home for longer guides.",
      },
      {
        type: "h2",
        text: "SEO is larger than a ranking screenshot",
      },
      {
        type: "p",
        text: "Search Console remains the right place to watch queries, pages, and Discover performance when Google reports it. Rankings move. The durable work is still technical access, useful pages, and honest titles. SocialBureau’s SEO articles and the technical SEO audit pack cover that operating loop without promising a position.",
      },
    ],
    related: [
      { href: "/blogs/seo-is-changing-why-ranking-on-google-is-no-longer-the-whole-game", label: "SEO is changing" },
      { href: "/blog", label: "SocialBureau blog" },
      { href: "/services", label: "SEO and content packs" },
    ],
  },
  {
    slug: "ai-marketing-workflows-need-human-approval-and-api-hygiene",
    title: "AI Marketing Workflows Still Need Human Approval and Basic API Hygiene",
    description:
      "An evergreen briefing on using AI for marketing drafts while keeping access tokens, claims, and publishing decisions under human review.",
    datePublished: "2026-12-28T08:00:00.000Z",
    dateModified: "2026-12-28T08:00:00.000Z",
    author: "SocialBureau Editorial",
    category: "AI Marketing",
    image: "https://www.socialbureau.in/assets/socialbureau.png",
    imageSrc: "/assets/socialbureau.png",
    imageAlt: "SocialBureau",
    body: [
      {
        type: "p",
        text: "AI tools can speed up first drafts, query clustering, and campaign summaries. They do not become the advertiser of record. Platform policies, advertising standards, and ordinary editorial review still apply to the asset that goes live.",
      },
      {
        type: "h2",
        text: "A workable review loop",
      },
      {
        type: "p",
        text: "A practical workflow is short: the model drafts, a person checks the claim against a source, the final copy is stored, and only then is it published or uploaded. If the draft invents a statistic, a customer quote, or a certification, it is discarded. Speed is useful. Unverified claims are not.",
      },
      {
        type: "h2",
        text: "Do not paste secrets into a prompt",
      },
      {
        type: "p",
        text: "API marketing and AI marketing share a security rule. Access tokens, payment secrets, and customer exports do not belong in a chat window or in frontend code. Use scoped credentials, server-side storage, and the platform’s official auth flow. The same caution applies when an AI agent is allowed to call ads or analytics APIs.",
      },
      {
        type: "h2",
        text: "Where this meets SocialBureau’s work",
      },
      {
        type: "p",
        text: "SocialBureau writes about AI advertising, API marketing, and performance operations because those systems now sit next to each other. The durable skill is still judgment: what to automate, what to review, and what never to publish. Related reading is on the blog, and fixed-scope content or ad-teardown packs are listed on the services page.",
      },
    ],
    related: [
      { href: "/blogs/chatgpt-ads-are-here-what-performance-marketers-need-to-know", label: "ChatGPT ads and performance marketers" },
      { href: "/blogs/ai-tools-every-performance-marketer-should-know", label: "AI tools for performance marketers" },
      { href: "/advertise", label: "Advertise with SocialBureau" },
    ],
  },
];

export function getNewsArticle(slug) {
  return NEWS_ARTICLES.find((article) => article.slug === slug) || null;
}

export function getNewsArticlePath(slug) {
  return `/news/${slug}`;
}
