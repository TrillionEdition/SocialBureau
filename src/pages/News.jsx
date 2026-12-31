import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import SchemaMarkup from "../components/SchemaMarkup";
import { NEWS_ARTICLES } from "../data/newsArticles";
import { PLAYBOOK_2027 } from "../data/playbook2027";
import { NEWS_INDEX_OG_IMAGE } from "../seo/newsOg";
import { generateNewsIndexSchema } from "../utils/schema";
import NewsCover from "../components/news/NewsCover";
import "../components/news/newsShare.css";

function formatDate(value) {
  return new Date(value).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function News() {
  return (
    <div className="min-h-screen bg-[#F5F5F7] text-[#1D1D1F]">
      <Seo
        title="SocialBureau News | Digital Marketing, Ads & API Briefings"
        description="Industry briefings from SocialBureau on Meta and Google Ads, API marketing, measurement, and AI marketing workflows."
        canonicalUrl="https://www.socialbureau.in/news"
        url="https://www.socialbureau.in/news"
        image={NEWS_INDEX_OG_IMAGE}
        imageAlt="SocialBureau News"
        siteName="SocialBureau"
      />
      <SchemaMarkup data={generateNewsIndexSchema([PLAYBOOK_2027, ...NEWS_ARTICLES])} />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E8001A] mb-4">
          Industry briefings
        </p>
        <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-6">
          SocialBureau News
        </h1>
        <p className="text-lg text-[#6E6E73] max-w-3xl leading-relaxed mb-12">
          Dated explainers on digital marketing, Meta and Google Ads, API marketing, and AI
          workflows. These briefings stay close to public platform documentation and SocialBureau’s
          editorial standards. Longer how-to guides remain on the{" "}
          <Link to="/blog" className="text-[#E8001A] font-semibold hover:underline">
            blog
          </Link>
          .
        </p>

        <Link
          to="/news/2027-playbook"
          className="relative mb-8 block overflow-hidden border border-white/10 bg-[#05070B] p-6 text-white md:p-8"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[-10%] bottom-[-70%] h-[120%] rounded-[100%] border-t border-[#6d5cff]/70 shadow-[0_-24px_70px_rgba(58,160,255,0.28)]"
          />
          <p className="relative font-mono text-[11px] tracking-[0.08em] text-white/45 mb-3">
            sb pulse --year 2027 --marketing-insights
          </p>
          <h2 className="relative text-3xl md:text-4xl font-semibold tracking-tight mb-3">
            Go further into 2027
          </h2>
          <p className="relative text-white/60 leading-relaxed mb-5 max-w-3xl">{PLAYBOOK_2027.description}</p>
          <span className="relative inline-flex items-center rounded-md bg-white px-4 py-2 text-sm font-bold text-[#0b0d12]">
            Explore 2027 Playbook ›
          </span>
        </Link>

        <section className="grid gap-6">
          {NEWS_ARTICLES.map((article) => (
            <article
              key={article.slug}
              className="rounded-3xl border border-[#E6E6EA] bg-white p-6 md:p-8 shadow-sm"
            >
              <div className="flex flex-wrap items-center gap-3 text-sm text-[#6E6E73] mb-3">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#E8001A]">
                  {article.category}
                </span>
                <span>{formatDate(article.datePublished)}</span>
              </div>
              <NewsCover
                src={article.imageSrc || article.image}
                alt={article.imageAlt || article.title}
              />
              <h2 className="text-2xl md:text-3xl font-black tracking-tight mb-3">
                <Link to={`/news/${article.slug}`} className="hover:text-[#E8001A] transition-colors">
                  {article.title}
                </Link>
              </h2>
              <p className="text-[#4A4A4A] leading-relaxed mb-5">{article.description}</p>
              <Link
                to={`/news/${article.slug}`}
                className="inline-flex items-center text-sm font-bold text-[#E8001A] hover:underline"
              >
                Read briefing
              </Link>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
