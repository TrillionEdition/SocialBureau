import { absoluteUrl, normalizePath } from "./site.js";
import { NEWS_ARTICLES } from "../data/newsArticles.js";
import { PLAYBOOK_2027 } from "../data/playbook2027.js";
import { NEWS_INDEX_OG_IMAGE, newsOgImage } from "./newsOg.js";

const DEFAULT_META = {
  title: "SocialBureau – Kerala’s First Data-Driven API Marketing Agency.",
  description:
    "SocialBureau, Kerala’s first API marketing agency, elevates performance marketing by helping niche brands scale smarter, and with precision.",
};

function page(path, title, description, extra = {}) {
  return {
    path,
    title,
    description,
    canonical: extra.canonical || absoluteUrl(path),
    noindex: Boolean(extra.noindex),
    adsense: extra.adsense !== false && !extra.noindex,
    image: extra.image,
    imageAlt: extra.imageAlt,
    ogType: extra.ogType,
    robots: extra.robots,
    siteName: extra.siteName,
  };
}

export const STATIC_ROUTE_META = [
  page(
    "/",
    "Social Bureau — World's First API Marketing Agency",
    "Official partner of Google, Meta & ClickUp. We help brands attract, pull, and influence at scale with our unique API Marketing framework.",
  ),
  page(
    "/home",
    "Social Bureau — World's First API Marketing Agency",
    "Official partner of Google, Meta & ClickUp. We help brands attract, pull, and influence at scale with our unique API Marketing framework.",
    { canonical: absoluteUrl("/") },
  ),
  page(
    "/about",
    "About Us | API-First Digital Marketing Agency",
    "Discover our API-first digital marketing agency built on data, innovation, and measurable growth to help modern brands scale sustainably.",
  ),
  page(
    "/contact",
    "Contact SocialBureau | Growth Marketing, Web & API Solutions",
    "Talk to SocialBureau about performance marketing, API integrations, web development, and digital growth strategy for your brand or business.",
  ),
  page(
    "/advertise",
    "Advertise with SocialBureau | Direct Sponsorships & Brand Partnerships",
    "Partner with SocialBureau for direct-sold advertising, blog placements, PDF tool sponsorships, and brand collaborations on socialbureau.in.",
  ),
  page(
    "/services",
    "Digital Services Storefront | Fixed-Price SEO, Content & Ad Packs | SocialBureau",
    "Order SocialBureau productized digital services in INR: technical SEO audit, monthly SEO blog and social pack, competitor ad teardown, and weekly SEO monitoring.",
  ),
  page(
    "/news",
    "SocialBureau News | Digital Marketing, Ads & API Briefings",
    "Industry briefings from SocialBureau on Meta and Google Ads, API marketing, measurement, and AI marketing workflows.",
    {
      image: NEWS_INDEX_OG_IMAGE,
      imageAlt: "SocialBureau News",
      siteName: "SocialBureau",
    },
  ),
  page(
    "/news/2027-playbook",
    `${PLAYBOOK_2027.title} | SocialBureau News`,
    PLAYBOOK_2027.description,
    {
      image: PLAYBOOK_2027.image,
      imageAlt: PLAYBOOK_2027.imageAlt,
      ogType: "article",
      robots: "index, follow, max-image-preview:large",
      siteName: "SocialBureau",
    },
  ),
  ...NEWS_ARTICLES.map((article) =>
    page(
      `/news/${article.slug}`,
      `${article.title} | SocialBureau News`,
      article.description,
      {
        image: article.image,
        imageAlt: article.imageAlt,
        ogType: "article",
        robots: "index, follow, max-image-preview:large",
        siteName: "SocialBureau",
      },
    ),
  ),
  page(
    "/blog",
    "SocialBureau Blog | Marketing Intelligence Journal",
    "Stay updated with the latest marketing insights, trends, and strategies from SocialBureau. Your go-to source for digital marketing knowledge.",
  ),
  page(
    "/blogs",
    "SocialBureau Blog | Marketing Intelligence Journal",
    "Stay updated with the latest marketing insights, trends, and strategies from SocialBureau. Your go-to source for digital marketing knowledge.",
    { canonical: absoluteUrl("/blog") },
  ),
  page(
    "/team",
    "Meet the SocialBureau Team | Kochi Marketing Agency",
    "Meet the SocialBureau team in Kochi, Kerala — marketers, developers, and strategists behind API marketing, performance campaigns, and digital products.",
  ),
  page(
    "/about-us",
    "About Us | API-First Digital Marketing Agency",
    "Discover our API-first digital marketing agency built on data, innovation, and measurable growth to help modern brands scale sustainably.",
    { canonical: absoluteUrl("/about") },
  ),
  page(
    "/careers",
    "SocialBureau Careers | Join India’s Fastest-Growing Creative & Digital Agency",
    "Explore exciting career opportunities at SocialBureau. Join our team of designers, marketers, developers, and creators shaping the future of digital experiences.",
  ),
  page(
    "/our-works",
    "Our Work | SocialBureau Case Studies & Creative Projects",
    "Explore SocialBureau's web, marketing, creative, and digital growth work across campaigns, brand systems, and growth-driven experiences.",
  ),
  page(
    "/partners",
    "Partnerships | SocialBureau",
    "Explore SocialBureau partnership opportunities for creators, media professionals, and brand collaborators.",
  ),
  page(
    "/privacy-policy",
    "Privacy Policy | SocialBureau",
    "Learn how SocialBureau handles personal information and Google/YouTube data for its campaign analytics services.",
  ),
  page(
    "/terms-of-service",
    "Terms of Service | SocialBureau",
    "Terms governing SocialBureau's campaign services and YouTube channel analytics portal.",
  ),
  page(
    "/cookie-policy",
    "Cookie Policy | SocialBureau",
    "Learn about cookies and similar technologies used on SocialBureau.in and how to manage them.",
  ),
  page(
    "/disclaimer",
    "Disclaimer | SocialBureau",
    "Read the limits and intended use of information published on SocialBureau.in.",
  ),
  page(
    "/editorial-standards",
    "Editorial Standards | SocialBureau",
    "Read SocialBureau editorial standards for accuracy, sourcing, corrections, and independence.",
  ),
  page(
    "/code-of-ethics",
    "Code of Ethics | SocialBureau",
    "Read the SocialBureau code of ethics covering integrity, transparency, and responsible publishing.",
  ),
  page(
    "/events",
    "Events | SocialBureau",
    "Explore upcoming and past SocialBureau events, workshops, and community sessions.",
  ),
  page(
    "/achievements",
    "Company Achievements | SocialBureau",
    "See SocialBureau company achievements, milestones, and recognition.",
  ),
  page(
    "/ats-checker",
    "ATS Resume Checker | SocialBureau",
    "Review a resume against applicant tracking system checks with SocialBureau's free ATS checker.",
  ),
  page(
    "/resume-generator",
    "Resume Generator | SocialBureau",
    "Create a professional resume with SocialBureau's free resume generator.",
  ),
  page(
    "/clickup",
    "ClickUp Consulting and Reseller | SocialBureau",
    "SocialBureau is an official ClickUp India reseller offering licensed ClickUp, onboarding, and workflow consulting.",
  ),
  page(
    "/youtube-campaign",
    "YouTube Campaign Booking | SocialBureau",
    "Book a YouTube campaign with SocialBureau and plan distribution, targeting, and reporting.",
  ),
  page(
    "/solutions",
    "Free PDF Tools, Image Converter & AI Solutions | SocialBureau",
    "Explore our collection of free, secure online document, image processing, and AI tools. Built for speed, quality, and complete browser-level privacy.",
  ),
  page(
    "/pdf-tools",
    "Online PDF Toolkit – Free PDF Editor, Merger & Converter | SocialBureau",
    "Free, secure, and fast online PDF tools. Merge multiple PDFs, split page ranges, compress file size, convert to/from Word and images, sign and edit PDFs.",
  ),
  page(
    "/image-tools",
    "Online Image Toolkit – Free Image Resizer, Compressor & Converter | SocialBureau",
    "Optimize and edit your images online for free. Resize to exact dimensions, compress with JPG quality control, convert formats (PNG, JPG, WEBP), and rotate.",
  ),
  page(
    "/content-tools",
    "Free Content Tools | SocialBureau",
    "Use SocialBureau content tools such as the word counter to measure copy length, reading time, and structure.",
  ),
  page(
    "/ai-studio",
    "AI Studio – Free Factory Image Generator & Prompt Optimizer | SocialBureau",
    "Harness artificial intelligence to generate photorealistic industrial visuals, blueprint layouts, CAD-style renders, and draft professional technical copy or prompts.",
  ),
  page(
    "/api-marketing-agency-in-kochi",
    "API Marketing Agency in Kochi, Kerala | SocialBureau",
    "SocialBureau is an API marketing agency in Kochi helping brands automate distribution, tracking, and growth with API-led marketing systems.",
  ),
  page(
    "/performance-marketing-agency-in-kochi",
    "Performance Marketing Agency in Kochi | Google & Meta Ads | SocialBureau",
    "Work with a performance marketing agency in Kochi for Google Ads, Meta Ads, and conversion-focused campaigns. Clear reporting, tighter targeting, and measurable growth.",
  ),
  page(
    "/niche-marketing-agency-in-kochi",
    "Niche Marketing Agency in Kerala | SocialBureau",
    "Partner with a niche marketing agency in Kochi, Kerala that understands your audience and drives results through precision marketing.",
  ),
  page(
    "/content-marketing-agency-in-kochi",
    "Content Marketing Agency in Kerala | SocialBureau",
    "Create compelling content with SocialBureau. Our content marketing strategies attract traffic, generate leads, and grow your brand.",
  ),
  page(
    "/adTech-marketing-agency-in-kochi",
    "AdTech Marketing Agency in Kochi, Kerala | Social Bureau",
    "Optimize campaigns with SocialBureau's AdTech Marketing. Connect platforms, track ads, and boost ROI with data-driven solutions.",
  ),
  page(
    "/web-development-agency-in-kochi",
    "Web Development Agency in Kochi, Kerala | SocialBureau",
    "SocialBureau builds fast, secure, conversion-focused websites and web applications for brands in Kochi, Kerala, and beyond.",
  ),
  page(
    "/pdf-tools/merge-pdf",
    "Merge PDF Online Free – Combine PDF Files Instantly | SocialBureau",
    "Merge multiple PDF files into one document online for free. Fast, secure PDF merger with no signup, no limits and no watermark. Works on desktop and mobile.",
  ),
  page(
    "/pdf-tools/split-pdf",
    "Split PDF Online Free – Separate and Extract PDF Pages | SocialBureau",
    "Split a PDF into specific pages or custom page ranges online for free. Highly secure, no installation needed. Extract pages from PDF instantly.",
  ),
  page(
    "/pdf-tools/compress-pdf",
    "Compress PDF Online Free – Reduce PDF File Size | SocialBureau",
    "Reduce PDF file size online for free without losing quality. Optimize PDFs instantly for email, web, and storage. Safe and secure, no signup required.",
  ),
  page(
    "/pdf-tools/pdf-to-images",
    "Convert PDF to Images Online Free – Export PDF to PNG | SocialBureau",
    "Convert every page of a PDF to high-resolution PNG images online for free. Set custom DPI and download as a ZIP archive instantly. No signup needed.",
  ),
  page(
    "/pdf-tools/images-to-pdf",
    "Image to PDF Converter Free – Convert JPG, PNG & WEBP to PDF | SocialBureau",
    "Convert images to PDF online for free. Upload JPG, PNG, or WEBP files, combine them into one PDF, and download instantly. No signup and no watermark.",
  ),
  page(
    "/pdf-tools/image-to-pdf",
    "Image to PDF Converter Free – Convert JPG, PNG & WEBP to PDF | SocialBureau",
    "Convert an image to PDF online for free. Upload JPG, PNG, or WEBP files and download a clean PDF instantly. No signup and no watermark.",
    { canonical: absoluteUrl("/pdf-tools/images-to-pdf") },
  ),
  page(
    "/pdf-tools/pdf-to-word",
    "Convert PDF to Word Online Free – Editable DOCX Converter | SocialBureau",
    "Convert PDF to editable Word (.docx) online for free. Highly accurate layout preservation. Fast, secure, and no watermark.",
  ),
  page(
    "/pdf-tools/word-to-pdf",
    "Convert Word to PDF Online Free – DOCX to PDF | SocialBureau",
    "Convert Microsoft Word (.docx) files to PDF online for free. Fast, accurate Word to PDF converter with no signup and no watermark.",
  ),
  page(
    "/pdf-tools/pdf-to-text",
    "Extract Text from PDF Online Free – PDF to TXT Converter | SocialBureau",
    "Extract raw text from any PDF document online for free. Copy to clipboard or download as a plain text file instantly. No signup required.",
  ),
  page(
    "/pdf-tools/edit-pdf",
    "Edit PDF Online Free – Add Text and Annotate PDFs | SocialBureau",
    "Overlay custom text annotations on any page of your PDF file online for free. Easy click-to-place editor with font size and color controls.",
  ),
  page(
    "/pdf-tools/sign-pdf",
    "Sign PDF Online Free – Add Digital Signatures to PDF | SocialBureau",
    "Add a secure digital signature to your PDF online for free. Draw, type, or upload an image signature and position it on any page instantly.",
  ),
  page(
    "/image-tools/resize-image",
    "Resize Image Online Free – Set Width & Height in Pixels | SocialBureau",
    "Resize JPG, PNG, and WEBP images to exact pixel dimensions online for free. Scale width and height with ease. No signup required.",
  ),
  page(
    "/image-tools/compress-image",
    "Compress Image Online Free – Optimize Image File Size | SocialBureau",
    "Reduce image file size online for free using quality control. Compress JPG, PNG, and WEBP images instantly. No signup or watermark.",
  ),
  page(
    "/image-tools/convert-image-format",
    "Convert Image Format Online Free – PNG, JPG, WEBP | SocialBureau",
    "Convert images between PNG, JPG, WEBP, and BMP online for free. Fast format conversion with no signup required.",
  ),
  page(
    "/image-tools/rotate-image",
    "Rotate Image Online Free | SocialBureau",
    "Rotate JPG, PNG, and WEBP images online for free. Fix sideways photos and scanned documents in your browser.",
  ),
  page(
    "/image-tools/grayscale-image",
    "Convert Image to Grayscale Online Free | SocialBureau",
    "Convert a color image to grayscale online for free. Download a clean black-and-white PNG with no signup required.",
  ),
  page(
    "/image-tools/favicon-generator",
    "Favicon Creator Free – Generate favicon.ico Instantly | SocialBureau",
    "Create standard favicon.ico files online for free from JPG, PNG, or WEBP images. Multi-resolution support for 16x16, 32x32, and 48x48 sizes. No signup required.",
  ),
  page(
    "/image-tools/background-remover",
    "AI Background Remover Free | SocialBureau",
    "Remove image backgrounds automatically in your browser with SocialBureau's free AI background remover.",
  ),
  page(
    "/content-tools/word-counter",
    "Word Counter Free – Count Words, Characters & Reading Time | SocialBureau",
    "Count words, characters, sentences, paragraphs, and reading time instantly. Free online word counter with no signup required.",
  ),
  page(
    "/ai-studio/ai-image-generator",
    "AI Industrial Image Generator Free – Render Factory & CAD | SocialBureau",
    "Generate factory floors, machinery blueprints, and isometric CAD renders using AI. Free industrial image generator online. No signup required.",
  ),
  page(
    "/ai-studio/ai-prompt-engineer",
    "AI Prompt Engineer for Industrial Content – Free Online | SocialBureau",
    "Optimize AI prompts and generate technical specifications, safety notices, marketing copy, or social posts for industrial topics. Free AI prompt writer.",
  ),
  page("/login", "Login | SocialBureau", "Sign in to your SocialBureau account.", {
    noindex: true,
    adsense: false,
  }),
  page("/logout", "Logout | SocialBureau", "Sign out of your SocialBureau account.", {
    noindex: true,
    adsense: false,
  }),
  page(
    "/forgot-password",
    "Forgot Password | SocialBureau",
    "Reset your SocialBureau account password.",
    { noindex: true, adsense: false },
  ),
  page("/profile", "Profile | SocialBureau", "Manage your SocialBureau profile.", {
    noindex: true,
    adsense: false,
  }),
  page(
    "/client-login",
    "Client Login | SocialBureau",
    "Sign in to the SocialBureau client portal.",
    { noindex: true, adsense: false },
  ),
  page(
    "/partners/login",
    "Partner Login | SocialBureau",
    "Sign in to the SocialBureau partner dashboard.",
    { noindex: true, adsense: false },
  ),
  page(
    "/partners/register",
    "Partner Registration | SocialBureau",
    "Register for a SocialBureau partner account.",
    { noindex: true, adsense: false },
  ),
];

const STATIC_ROUTE_MAP = new Map(STATIC_ROUTE_META.map((entry) => [entry.path, entry]));

export function getStaticRouteMeta(pathname = "/") {
  const path = normalizePath(pathname);
  if (STATIC_ROUTE_MAP.has(path)) return STATIC_ROUTE_MAP.get(path);

  if (path.startsWith("/blogs/")) {
    const slug = path.slice("/blogs/".length);
    return {
      path,
      title: `${slug.replace(/-/g, " ")} | SocialBureau Blog`,
      description: "Read this SocialBureau article on marketing, growth, and digital strategy.",
      canonical: absoluteUrl(path),
      noindex: false,
      adsense: true,
    };
  }

  if (path === "/news/2027-playbook") {
    return page(
      "/news/2027-playbook",
      `${PLAYBOOK_2027.title} | SocialBureau News`,
      PLAYBOOK_2027.description,
      {
        image: PLAYBOOK_2027.image,
        imageAlt: PLAYBOOK_2027.imageAlt,
        ogType: "article",
        robots: "index, follow, max-image-preview:large",
        siteName: "SocialBureau",
      },
    );
  }

  if (path.startsWith("/news/")) {
    const slug = path.slice("/news/".length);
    const article = NEWS_ARTICLES.find((entry) => entry.slug === slug);
    if (article) {
      return page(`/news/${article.slug}`, `${article.title} | SocialBureau News`, article.description, {
        image: article.image || newsOgImage(article.slug),
        imageAlt: article.imageAlt,
        ogType: "article",
        robots: "index, follow, max-image-preview:large",
        siteName: "SocialBureau",
      });
    }
  }

  return {
    path,
    title: DEFAULT_META.title,
    description: DEFAULT_META.description,
    canonical: absoluteUrl(path === "/" ? "/" : path),
    noindex: false,
    adsense: true,
  };
}

export function getAllStaticRouteMeta() {
  return STATIC_ROUTE_META;
}
