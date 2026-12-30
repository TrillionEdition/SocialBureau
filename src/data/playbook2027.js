export const PLAYBOOK_2027_PATH = "/news/2027-playbook";
export const PLAYBOOK_2027_URL = "https://www.socialbureau.in/news/2027-playbook";
export const PLAYBOOK_2027_UNLOCK_AT = "2027-01-01T00:00:00+05:30";

export const PLAYBOOK_2027 = {
  slug: "2027-playbook",
  title: "2027 Marketing Playbook: Meta AI Creative, Answer-Engine SEO, APIs, and WhatsApp Commerce",
  description:
    "SocialBureau’s flagship 2027 Marketing Playbook for Indian brands: Meta Ads and creative AI, Google AI Search, API-first automation, and creator plus WhatsApp commerce, with Q1 checklists and a growth blueprint builder.",
  datePublished: "2026-12-29T08:00:00.000Z",
  dateModified: "2026-12-29T08:00:00.000Z",
  author: "SocialBureau Editorial",
  category: "Special Edition",
  image: "https://www.socialbureau.in/assets/socialbureau.png",
  imageSrc: "/assets/socialbureau.png",
  imageAlt: "SocialBureau 2027 Marketing Playbook",
};

export const PLAYBOOK_CHAPTERS = [
  {
    id: "meta-ads",
    number: "01",
    kicker: "Chapter 01",
    title: "Meta Ads & Creative AI in 2027",
    mood: "meta",
    summary:
      "Advantage+ and generative creative will keep compressing production time. Readable tests, offer clarity, and conversion measurement still decide whether spend is useful.",
    body: [
      "In 2027, Meta’s delivery systems will keep taking more of the targeting and placement work. That does not retire the advertiser’s job. Campaign objective, offer, landing experience, and conversion events still sit with the brand. Creative AI can draft hooks, resize assets, and propose variants. A person still has to decide which claim is true, which product is in stock, and which audience the offer is actually for.",
      "The practical shift is volume with control. Teams that ship twenty unlabelled variants into one campaign will struggle to learn. Teams that keep campaign, ad set, and ad jobs distinct can still use AI to fill the ad layer faster. Structure is what makes a later report readable.",
      "For Indian D2C and local brands, the winning 2027 Meta habit is a weekly creative loop: one offer, three honest angles, one landing page that matches the ad, and a Pixel plus Conversions API plan that respects consent. Cheap CPMs are not a strategy if the event you optimise for is the wrong event.",
    ],
    takeaways: [
      {
        title: "Keep the hierarchy",
        text: "Campaign holds the objective. Ad set holds delivery rules. Ad holds the creative. AI belongs mostly at the ad layer.",
      },
      {
        title: "Write the test question first",
        text: "If you are testing creative, freeze audience and budget rules. If the offer changed, start a new campaign instead of editing history.",
      },
      {
        title: "Match the landing page",
        text: "A generated hook that the product page cannot fulfil wastes the click. Promise, price, and proof should agree.",
      },
      {
        title: "Measure the business event",
        text: "Optimise for purchases, qualified leads, or WhatsApp conversations that sales can close — not vanity engagement.",
      },
    ],
    checklist: [
      "Audit live campaigns and split mixed objectives into readable tests.",
      "Build a Q1 creative bank of 12 ads: 4 offers × 3 angles, each with a human-checked claim.",
      "Confirm Pixel and Conversions API events share IDs and fire only with consent.",
      "Name a weekly review: spend, CPA or ROAS, creative fatigue, and landing-page drop-off.",
    ],
  },
  {
    id: "ai-search",
    number: "02",
    kicker: "Chapter 02",
    title: "Google AI Search & Answer-Engine SEO",
    mood: "search",
    summary:
      "Search is becoming an answer surface. Pages that explain a real question, show dates and sources, and stay crawlable will travel further than keyword-stuffed updates.",
    body: [
      "Google’s AI Overviews, Discover, and classic results now sit on the same public web. There is no separate ranking cheat for “AI SEO”. What travels is a page that answers a specific question, identifies the publisher, and can be fetched. Thin rewrites of last year’s listicle will struggle in both Search and Discover.",
      "Answer-engine visibility rewards structure: a clear title, a direct opening answer, supporting detail, and FAQ language that matches how people actually ask. Schema helps machines parse the page. It does not replace the writing. For marketing publishers, dated briefings and durable how-to guides should stay distinct so each URL has one job.",
      "In 2027, Indian brands should treat Search Console as an operating loop, not a screenshot. Watch queries, pages, and Discover when Google reports them. Fix crawl and index issues. Publish pages a salesperson could send to a customer without apology.",
    ],
    takeaways: [
      {
        title: "Answer first",
        text: "Open with the useful answer, then the evidence. Models and humans both skim the first screen.",
      },
      {
        title: "One URL, one job",
        text: "News explainers, product pages, and evergreen guides should not compete as copies of each other.",
      },
      {
        title: "Show the publisher",
        text: "Author, date, and organisation markup help trust. Anonymous recycled posts do not.",
      },
      {
        title: "Earn the preview",
        text: "Large, relevant images and honest titles matter for Discover. Clickbait that the page cannot support does not.",
      },
    ],
    checklist: [
      "List 20 customer questions from sales, WhatsApp, and Search Console. Assign one URL to each.",
      "Refresh titles and opening paragraphs on the 10 pages that already earn impressions.",
      "Add FAQ blocks only where the answers are true and specific.",
      "Check index coverage, canonical tags, and mobile rendering before commissioning new content.",
    ],
  },
  {
    id: "api-automation",
    number: "03",
    kicker: "Chapter 03",
    title: "API-First Marketing & Automation",
    mood: "api",
    summary:
      "The 2027 advantage is a clean path from ad click to CRM to fulfilment. Automations should move approved data, not invent claims or leak tokens.",
    body: [
      "API marketing is ordinary infrastructure with a marketing outcome. Lead forms, catalogues, conversion events, and CRM stages should move through documented endpoints. Spreadsheets and copy-paste still work at tiny volume. They fail when a campaign scales or a person leaves.",
      "AI agents that can call ads or analytics APIs raise the stakes. A useful agent drafts, classifies, or alerts. A dangerous agent publishes, spends, or exports customer data without a human gate. Tokens belong on the server, scoped, rotated, and never pasted into a prompt or a frontend bundle.",
      "For SocialBureau’s 2027 operating view, the first automation is rarely a chatbot. It is a reliable handoff: form to CRM, purchase to conversion API, content approval to publish. Once that path is boring, richer workflows are worth building.",
    ],
    takeaways: [
      {
        title: "Automate the handoff",
        text: "Start with lead, order, and conversion events. Chat is useful after the record is trustworthy.",
      },
      {
        title: "Keep a human publish gate",
        text: "Models can draft. A named person still approves spend, claims, and customer messages.",
      },
      {
        title: "Treat tokens as cash",
        text: "Scoped credentials, server storage, and audit logs. Frontend code is not a vault.",
      },
      {
        title: "Log the failure",
        text: "An automation that fails silently is worse than a manual step. Alert on missing events.",
      },
    ],
    checklist: [
      "Map the current path from first click to paid customer. Mark every copy-paste.",
      "Move conversion and lead events to a monitored server path with retries.",
      "Write a one-page access policy: who can publish, who can spend, who can export.",
      "Pilot one Q1 automation with a kill switch and a weekly error review.",
    ],
  },
  {
    id: "creator-whatsapp",
    number: "04",
    kicker: "Chapter 04",
    title: "Creator & WhatsApp Commerce in India",
    mood: "commerce",
    summary:
      "Discovery often starts on Reels, YouTube, or a creator’s story, then closes in WhatsApp. The 2027 job is a respectful conversation path, not a scraped broadcast list.",
    body: [
      "Indian buyers already mix public content and private chat. A creator video or Instagram Reel creates interest. WhatsApp is where size, delivery, EMI, and trust get settled. Brands that treat WhatsApp as a dump of promotional blasts will train customers to mute them. Brands that treat it as a service channel can close.",
      "Creator partnerships in 2027 need the same hygiene as ads: a written brief, usage rights, a unique offer or UTM, and a landing or chat path that matches the video. Vanity reach without a next step is entertainment, which has its place, but it is not a commerce plan.",
      "Consent still applies. Collect WhatsApp opt-in at checkout or enquiry. Reply with a human or a clearly labelled assistant. Keep catalogue, price, and stock honest. The brands that win this chapter will feel local, fast, and specific — Kochi, Jaipur, or Indore included — rather than like a generic national blast.",
    ],
    takeaways: [
      {
        title: "Design the close",
        text: "Every creator asset needs a next step: product page, catalogue, or a WhatsApp thread with context.",
      },
      {
        title: "Opt-in is the list",
        text: "A purchased or scraped number list is a liability. Ask, record consent, and honour opt-out.",
      },
      {
        title: "Brief the creator",
        text: "Share the claim they may make, the claim they may not, and the offer window.",
      },
      {
        title: "Staff the inbox",
        text: "A chat commerce promise fails if nobody answers during the hours the ads run.",
      },
    ],
    checklist: [
      "Publish a WhatsApp opt-in on the site, checkout, and Instagram bio with a clear purpose.",
      "Write saved replies for price, delivery, returns, and “talk to a person”.",
      "Run two Q1 creator tests with unique codes and a 14-day readout.",
      "Align ad hours with inbox coverage so paid clicks are not left waiting overnight.",
    ],
  },
];

export const PLAYBOOK_FAQS = [
  {
    q: "What is the SocialBureau 2027 Marketing Playbook?",
    a: "It is a flagship SocialBureau briefing for brands planning Q1 2027. It covers Meta Ads and creative AI, Google AI Search, API-first automation, and creator plus WhatsApp commerce in India, with checklists and an interactive growth blueprint.",
  },
  {
    q: "Who is this playbook written for?",
    a: "Founders, marketing leads, and agency operators working with Indian startups, D2C brands, local businesses, and B2B teams. The advice stays close to public platform practice and SocialBureau’s editorial standards.",
  },
  {
    q: "Does creative AI replace a media buyer in 2027?",
    a: "No. AI can speed drafts, variants, and summaries. Objective, budget, claims, consent, and the decision to publish still need a person. Unverified generated claims should not go live.",
  },
  {
    q: "How should brands prepare for Google AI Search?",
    a: "Publish crawlable pages that answer real questions, keep dates and publisher identity visible, and use Search Console as a weekly loop. Schema and FAQs help when the answers are genuine.",
  },
  {
    q: "What should a Q1 2027 automation project include?",
    a: "A mapped handoff from click to CRM or order, monitored conversion events, scoped API credentials, a human approval gate, and alerts when events fail. Start with reliability before adding agents.",
  },
  {
    q: "Is WhatsApp commerce only for large D2C brands?",
    a: "No. Local and regional brands often benefit most, because buyers already ask practical questions in chat. The requirement is opt-in, honest catalogue information, and someone who replies.",
  },
  {
    q: "How does the 2027 Growth Blueprint Card work?",
    a: "Choose a primary goal, business type, and monthly growth focus. The page builds a channel mix, three Q1 priorities, share actions, and a link to the matching SocialBureau service pack.",
  },
  {
    q: "Where can I order a fixed-scope SocialBureau pack?",
    a: "The services storefront lists technical SEO audit, monthly SEO blog and social, competitor ad teardown, and weekly SEO monitoring packs with INR checkout.",
  },
];

export const BLUEPRINT_GOALS = [
  { id: "organic", label: "Organic & AI Traffic", hint: "Search, Discover, answer engines" },
  { id: "paid", label: "Paid ROAS", hint: "Meta and Google efficiency" },
  { id: "content", label: "Full-Funnel Content", hint: "Stories that sell and rank" },
  { id: "api", label: "API & Growth Automation", hint: "Handoffs, events, workflows" },
];

export const BLUEPRINT_BUSINESS = [
  { id: "startup", label: "Startup", hint: "Speed and learning" },
  { id: "d2c", label: "D2C & E-commerce", hint: "Catalogue and repeat purchase" },
  { id: "local", label: "Local & Regional Brand", hint: "Catchment and WhatsApp" },
  { id: "agency", label: "Agency & B2B", hint: "Pipeline and proof" },
];

export const BLUEPRINT_FOCUS = [
  { id: "starter", label: "Starter", hint: "Fix the foundation" },
  { id: "scaling", label: "Scaling", hint: "Repeat what works" },
  { id: "aggressive", label: "Aggressive", hint: "Buy learning faster" },
];

const BASE_MIX = {
  organic: { seo: 46, paid: 14, content: 28, automation: 12 },
  paid: { seo: 16, paid: 48, content: 24, automation: 12 },
  content: { seo: 28, paid: 18, content: 42, automation: 12 },
  api: { seo: 22, paid: 18, content: 18, automation: 42 },
};

const BUSINESS_SHIFT = {
  startup: { seo: 2, paid: 2, content: 0, automation: -4 },
  d2c: { seo: -2, paid: 6, content: 2, automation: -6 },
  local: { seo: 4, paid: 2, content: -2, automation: -4 },
  agency: { seo: 2, paid: -2, content: 4, automation: -4 },
};

const FOCUS_SHIFT = {
  starter: { seo: 4, paid: -6, content: 2, automation: 0 },
  scaling: { seo: 0, paid: 2, content: 0, automation: -2 },
  aggressive: { seo: -4, paid: 6, content: -2, automation: 0 },
};

const PACK_BY_GOAL = {
  organic: { starter: "seo-audit", scaling: "seo-blog-social", aggressive: "seo-blog-social" },
  paid: { starter: "ad-teardown", scaling: "ad-teardown", aggressive: "ad-teardown" },
  content: { starter: "seo-blog-social", scaling: "seo-blog-social", aggressive: "seo-blog-social" },
  api: { starter: "seo-audit", scaling: "seo-monitoring", aggressive: "seo-monitoring" },
};

const PRIORITIES = {
  organic: {
    startup: [
      "Publish five answer-first pages for the questions founders already get on calls.",
      "Fix indexation, titles, and Search Console coverage before adding more URLs.",
      "Turn each page into one LinkedIn or Instagram explainer with the same claim.",
    ],
    d2c: [
      "Write collection and product explainers that answer fit, delivery, and returns.",
      "Add FAQ markup only where support already gives the same answer.",
      "Refresh the ten URLs that already earn impressions before chasing new keywords.",
    ],
    local: [
      "Build location pages that name the catchment, hours, and the service actually offered.",
      "Collect Search Console queries that mention the city or neighbourhood.",
      "Pair each local page with a WhatsApp click-to-chat that repeats the same offer.",
    ],
    agency: [
      "Publish proof pages: process, sample deliverable, and who the work is not for.",
      "Answer procurement questions in public so sales is not rewriting them weekly.",
      "Track branded plus problem queries, not only vanity head terms.",
    ],
  },
  paid: {
    startup: [
      "Run one Meta objective with a single offer and three honest creative angles.",
      "Install consent-aware Pixel plus Conversions API before raising budget.",
      "Kill ads whose landing page cannot keep the promise in the first screen.",
    ],
    d2c: [
      "Separate prospecting and retention so ROAS is readable.",
      "Feed the catalogue with accurate price, stock, and image.",
      "Review creative fatigue every week and replace the bottom quartile.",
    ],
    local: [
      "Geo-fence spend to the area the team can actually serve.",
      "Optimise for calls or WhatsApp conversations that staff can answer.",
      "Match ad language to the locality instead of a national generic line.",
    ],
    agency: [
      "Use lead forms or landing pages that qualify budget and timeline.",
      "Pass offline conversions back when a lead becomes a proposal.",
      "Report pipeline, not only cost per lead.",
    ],
  },
  content: {
    startup: [
      "Ship one weekly founder note and cut it into three short social posts.",
      "Keep a claim log so AI drafts cannot invent customers or numbers.",
      "Point every piece at one next step: waitlist, demo, or WhatsApp.",
    ],
    d2c: [
      "Build a monthly set of product stories, UGC-style cuts, and care guides.",
      "Reuse the same proof across ads, PDPs, and WhatsApp replies.",
      "Measure saves, assisted conversions, and repeat visits, not only likes.",
    ],
    local: [
      "Film the real place, people, and process. Stock footage will not carry trust.",
      "Publish festival and season calendars early enough to brief creators.",
      "Turn FAQs from the shop floor into short videos and chat replies.",
    ],
    agency: [
      "Publish a monthly teardown or operating note that a buyer can forward.",
      "Keep case studies specific about scope, not inflated about outcomes.",
      "Align sales decks with the public story so prospects hear one version.",
    ],
  },
  api: {
    startup: [
      "Connect the lead form to a CRM stage the founder actually checks.",
      "Store API keys on the server and remove them from sheets and chats.",
      "Alert when a form or payment webhook fails.",
    ],
    d2c: [
      "Sync catalogue, order, and refund events so ads optimise on real purchases.",
      "Trigger WhatsApp order updates only for opted-in customers.",
      "Reconcile platform conversions with the store backend every week.",
    ],
    local: [
      "Route missed calls and form fills into one WhatsApp or CRM inbox.",
      "Tag enquiries by locality so staff can reply with the right branch.",
      "Automate appointment reminders, not unsolicited promotions.",
    ],
    agency: [
      "Standardise client reporting from ads, analytics, and CRM into one brief.",
      "Give each client scoped access. Never reuse a master token.",
      "Require human approval before any agent can change spend or publish.",
    ],
  },
};

function clampMix(mix) {
  const keys = ["seo", "paid", "content", "automation"];
  const next = {};
  keys.forEach((key) => {
    next[key] = Math.max(8, Math.round(mix[key]));
  });
  const total = keys.reduce((sum, key) => sum + next[key], 0);
  const drift = 100 - total;
  next.seo += drift;
  return next;
}

export function buildPlaybookBlueprint({ goal, business, focus }) {
  if (!goal || !business || !focus) return null;
  const base = BASE_MIX[goal];
  const biz = BUSINESS_SHIFT[business];
  const pace = FOCUS_SHIFT[focus];
  if (!base || !biz || !pace) return null;

  const allocation = clampMix({
    seo: base.seo + biz.seo + pace.seo,
    paid: base.paid + biz.paid + pace.paid,
    content: base.content + biz.content + pace.content,
    automation: base.automation + biz.automation + pace.automation,
  });

  const packId = PACK_BY_GOAL[goal][focus];
  const priorities = PRIORITIES[goal][business];
  const goalLabel = BLUEPRINT_GOALS.find((item) => item.id === goal)?.label;
  const businessLabel = BLUEPRINT_BUSINESS.find((item) => item.id === business)?.label;
  const focusLabel = BLUEPRINT_FOCUS.find((item) => item.id === focus)?.label;

  return {
    goal,
    business,
    focus,
    goalLabel,
    businessLabel,
    focusLabel,
    allocation,
    priorities,
    packId,
    title: `2027 Blueprint · ${businessLabel}`,
    summary: `${goalLabel} · ${focusLabel} focus for a ${businessLabel.toLowerCase()} team.`,
  };
}

export function blueprintShareText(blueprint) {
  if (!blueprint) return PLAYBOOK_2027_URL;
  const mix = blueprint.allocation;
  return [
    `My SocialBureau 2027 Growth Blueprint: ${blueprint.summary}`,
    `Channel mix — SEO & AI Search ${mix.seo}%, Paid Ads ${mix.paid}%, Content & Social ${mix.content}%, Automation ${mix.automation}%.`,
    `Q1 priorities: ${blueprint.priorities.join(" ")}`,
    PLAYBOOK_2027_URL,
  ].join("\n");
}
