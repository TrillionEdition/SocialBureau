import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import SchemaMarkup from "../components/SchemaMarkup";
import { NEWS_ARTICLES } from "../data/newsArticles";
import { PLAYBOOK_2027 } from "../data/playbook2027";
import { generateNewsIndexSchema } from "../utils/schema";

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
        image="https://www.socialbureau.in/assets/socialbureau.png"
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
          className="mb-8 block overflow-hidden rounded-[28px] border border-[#d4af37]/35 bg-[#07070a] p-6 text-white shadow-[0_18px_50px_rgba(0,0,0,0.16)] md:p-8"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#f0d78c] mb-3">
            Flagship special edition · New Year 2027
          </p>
          <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-3">
            {PLAYBOOK_2027.title}
          </h2>
          <p className="text-white/70 leading-relaxed mb-5 max-w-3xl">{PLAYBOOK_2027.description}</p>
          <span className="inline-flex items-center rounded-full bg-[#E8001A] px-4 py-2 text-sm font-bold">
            Enter the 2027 playbook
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
