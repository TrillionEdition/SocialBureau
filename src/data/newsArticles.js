import { withNewsOgImage } from "../seo/newsOg.js";
import { WHATSAPP_INR_BILLING_2027 } from "./whatsappInrBilling2027.js";

export const NEWS_PUBLISHER = {
  name: "SocialBureau",
  url: "https://www.socialbureau.in",
  logo: "https://www.socialbureau.in/assets/logo.webp",
};

const NEWS_ARTICLE_RECORDS = [
  WHATSAPP_INR_BILLING_2027,
  {
    slug: "2027-q1-marketing-briefing-platform-ai-shifts",
    title: "2027 Marketing Briefing: 5 Platform & AI Shifts Every Agency Must Prepare for in Q1 2027",
    description:
      "SocialBureau’s 1 January 2027 agency briefing on Google AI Search and GEO, Meta and Google AI-native creative, server-side attribution, and WhatsApp plus creator commerce, with Q1 action steps.",
    datePublished: "2027-01-01T08:00:00.000Z",
    dateModified: "2027-01-01T08:00:00.000Z",
    author: "SocialBureau Editorial",
    category: "2027 Briefing",
    imageAlt: "SocialBureau 2027 Q1 marketing briefing",
    body: [
      {
        type: "p",
        text: "Q1 2027 starts with a practical problem for agencies: the platforms clients already buy have folded more AI into search, creative, bidding, and messaging, while the measurement those platforms trust has moved further toward consented first-party events. This briefing is an operating note from SocialBureau Editorial. It stays close to public documentation from Google and Meta. It does not promise rankings, cheaper CPMs, or a guaranteed AI citation.",
      },
      {
        type: "p",
        text: "The five shifts below are the ones most likely to change weekly agency work in the first quarter: how pages are retrieved for Google’s generative search features, how Meta and Google assemble ads, how conversions are reported from a server, how WhatsApp and creators close demand, and which Q1 actions make those shifts usable. For the longer 2027 operating guide, read the [2027 Marketing Playbook](/news/2027-playbook). For fixed-scope implementation, start from [SocialBureau services](/services).",
      },
      {
        type: "h2",
        text: "1. AI Search, GEO, and Google AI Overviews still sit on core Search",
      },
      {
        type: "p",
        text: "Agencies will hear “GEO” and “AEO” throughout 2027. Google’s own Search Central guidance is more conservative. Generative AI features such as AI Overviews and AI Mode are rooted in core Search ranking and quality systems. Google describes retrieval-augmented generation, or grounding: the system retrieves relevant pages from the Search index, then uses that material to support a response and show clickable links. It also describes query fan-out, where related searches gather pages that cover different parts of the original question.",
      },
      {
        type: "p",
        text: "Google’s December 2026 guide on optimizing for generative AI features says ordinary SEO still applies. A page must be indexed and eligible to appear with a snippet. The site must be included in Search generative AI features in Search Console. Google also says it does not use LLMS.txt files for Search visibility, does not require content to be chopped into tiny chunks, and does not need a special schema type for AI Overviews. Structured data remains useful for rich results. It is not a private door into generative answers.",
      },
      {
        type: "p",
        text: "The agency implication is editorial, not a new hack. Publish pages that answer a real client question, name the publisher, show dates, and stay crawlable. Keep news briefings and evergreen guides on separate URLs so each page has one job. Use Search Console’s generative AI performance reporting, which Google expanded in December 2026 to include clicks and average CTR, as an operating loop rather than a screenshot. If a vendor sells guaranteed AI Overview placement, treat that as a claim to verify against Google’s documentation.",
      },
      {
        type: "h2",
        text: "2. Meta and Google creative is becoming AI-native, and review still sits with the agency",
      },
      {
        type: "p",
        text: "Meta’s public Advantage+ creative materials describe AI tools that generate and enhance image, video, text, and audio variations inside Ads Manager. Through 2026 Meta also documented brand-aware creative generation, brand memory, expanded text generation, and image generation powered by its Muse Image model for advertisers. Those tools increase the number of variants an account can ship. They do not become the advertiser of record. A generated background, voiceover, or headline still has to match the product, the offer, the landing page, and the claims the brand can defend.",
      },
      {
        type: "p",
        text: "Google’s ads documentation describes a similar split. Performance Max combines advertiser assets, feeds, and conversion goals with Google AI across Search, YouTube, Display, Discover, Gmail, and Maps. AI Max for Search campaigns adds search-term matching, text customization, and final URL expansion, with later controls such as AI Brief and text disclaimers for required copy. Google notes that AI Max is less useful when a campaign is already limited by budget. Automation does not repair an unclear offer or a broken conversion action.",
      },
      {
        type: "p",
        text: "For agencies, the Q1 habit is a controlled creative bank. Keep campaign, ad set, and ad jobs distinct on Meta. Give Google a clean conversion goal, a usable feed or landing page, and brand exclusions where they matter. Let the platforms propose variants. Have a person approve the claim, the price, the stock status, and the destination. Volume without a readable test is just more noise in the report.",
      },
      {
        type: "h2",
        text: "3. Attribution is becoming API-first and server-side",
      },
      {
        type: "p",
        text: "Browser tags still matter, and they are no longer a complete measurement plan. Meta documents the Pixel for browser events and the Conversions API for server events. When both fire, Meta’s documented deduplication uses a shared event name and event ID. Consent still applies. A server event is not permission to ignore a user’s choice.",
      },
      {
        type: "p",
        text: "Google’s public measurement path is different in name and in plumbing. Enhanced conversions use hashed first-party customer data to match a conversion to an earlier ad interaction, with customer-data terms and consent requirements. Google has also moved offline conversion import and enhanced conversions for leads uploads onto the Data Manager API, and documented that those uploads are blocked on the older Google Ads API path after the June 2026 cutover. Agencies that still run a 2024 checklist against a 2026 account will misread both delivery and diagnostics.",
      },
      {
        type: "p",
        text: "The Q1 measurement job is infrastructure: define the business event, send it from the browser and the server where the platform supports that pair, store click identifiers, reconcile platform conversions with CRM outcomes, and log failures. SocialBureau’s existing briefings on Pixel plus Conversions API, and on campaign structure, remain the practical companions to this shift.",
      },
      {
        type: "h2",
        text: "4. WhatsApp and creator commerce move the close into the conversation",
      },
      {
        type: "p",
        text: "Meta’s WhatsApp Business Platform documentation describes catalogs that let customers browse products or services inside a chat. Businesses upload inventory through Commerce Manager or the Commerce API, connect the catalog to a WhatsApp account, and share catalog, single-product, multi-product, or carousel messages. Cart settings are configured per business phone number. India-based businesses must follow applicable online-selling rules, and WhatsApp reviews catalog items against commerce policies.",
      },
      {
        type: "p",
        text: "That changes agency work in two ways. First, the ad is no longer the whole funnel. A click-to-WhatsApp or creator-led conversation needs a catalog, a response owner, and a way to record the sale or qualified lead. Second, creative made with a creator still has to survive the same claim review as a studio asset. If the product page, catalog price, and chat reply disagree, the conversation will not save the campaign.",
      },
      {
        type: "p",
        text: "Treat WhatsApp as an operating channel, not a sticker on a media plan. Confirm catalog visibility, cart behavior, webhook handling, and who answers after hours. Then connect those conversations back to the same server-side events used for Meta and Google reporting.",
      },
      {
        type: "h2",
        text: "5. Practical Q1 2027 action steps for agencies",
      },
      {
        type: "ul",
        items: [
          "Audit Search Console for indexed, snippet-eligible pages and review generative AI performance where Google reports it. Fix crawl, canonical, and date issues before commissioning a GEO package.",
          "Rewrite or retire thin pages that only restate common advice. Keep dated news briefings and durable how-to guides on separate URLs.",
          "Build a Q1 creative bank with human-approved claims. Use Meta Advantage+ creative and Google AI Max or Performance Max as production and matching layers, not as unsupervised publishers.",
          "Confirm Meta Pixel and Conversions API events share IDs, fire with consent, and match the conversion the business actually wants.",
          "Check Google enhanced conversions, customer-data terms, and whether offline or lead uploads use the Data Manager path the account now requires.",
          "If WhatsApp or creators are in the plan, connect a reviewed catalog, assign conversation ownership, and send closed outcomes back into measurement.",
          "Write one weekly review: spend, the business conversion, creative fatigue, landing-page or chat drop-off, and any claim that needs a source.",
        ],
      },
      {
        type: "p",
        text: "None of these steps requires a new slogan. They require cleaner pages, cleaner events, and a person who can say no to an unverified claim. Agencies that treat 2027 as an automation year without that review loop will produce more assets and less evidence.",
      },
      {
        type: "h2",
        text: "Where to go next",
      },
      {
        type: "p",
        text: "Use the [2027 Marketing Playbook](/news/2027-playbook) for chapter checklists on Meta creative AI, answer-engine SEO, APIs, and WhatsApp commerce. Use [SocialBureau services](/services) when a team wants a fixed-scope SEO, content, or ads review. This briefing is published by SocialBureau Editorial for agency and brand operators. It is not a guarantee of platform results.",
      },
      {
        type: "sources",
        items: [
          {
            href: "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide",
            label: "Google Search Central: Optimizing for generative AI features",
          },
          {
            href: "https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality",
            label: "Google Search Central: Attribution and factuality in generative AI features",
          },
          {
            href: "https://developers.google.com/search/blog/2026/12/search-generative-ai-insights",
            label: "Google Search Central Blog: Generative AI performance insights",
          },
          {
            href: "https://www.facebook.com/business/ads/meta-advantage-plus/creative",
            label: "Meta Advantage+ creative",
          },
          {
            href: "https://support.google.com/google-ads/answer/15910366?hl=en",
            label: "Google Ads Help: About AI Max for Search campaigns",
          },
          {
            href: "https://support.google.com/google-ads/answer/10724817?hl=en",
            label: "Google Ads Help: About Performance Max campaigns",
          },
          {
            href: "https://developers.facebook.com/docs/marketing-api/conversions-api/",
            label: "Meta Conversions API documentation",
          },
          {
            href: "https://business.google.com/us/resources/articles/enhanced-conversions-measure-ad-performance-while-protecting-peoples-privacy/",
            label: "Google Ads: Enhanced conversions",
          },
          {
            href: "https://developers.facebook.com/documentation/business-messaging/whatsapp/catalogs/catalogs-overview",
            label: "WhatsApp Business Platform catalogs overview",
          },
        ],
      },
    ],
    related: [
      { href: "/news/2027-playbook", label: "2027 Marketing Playbook" },
      { href: "/services", label: "SocialBureau service packs" },
      { href: "/news/why-conversions-api-still-matters-with-meta-pixel", label: "Pixel and Conversions API briefing" },
      { href: "/performance-marketing-agency-in-kochi", label: "Performance marketing in Kochi" },
    ],
  },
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

export const NEWS_ARTICLES = NEWS_ARTICLE_RECORDS.map(withNewsOgImage).sort(
  (a, b) => new Date(b.datePublished) - new Date(a.datePublished),
);

export function getNewsArticle(slug) {
  return NEWS_ARTICLES.find((article) => article.slug === slug) || null;
}

export function getNewsArticlePath(slug) {
  return `/news/${slug}`;
}
