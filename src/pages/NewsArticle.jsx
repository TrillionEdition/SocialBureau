import { Link, Navigate, useParams } from "react-router-dom";
import Seo from "../components/Seo";
import SchemaMarkup from "../components/SchemaMarkup";
import { getNewsArticle } from "../data/newsArticles";
import { generateNewsArticleSchema } from "../utils/schema";

function formatDate(value) {
  return new Date(value).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function NewsArticle() {
  const { slug } = useParams();
  const article = getNewsArticle(slug);

  if (slug === "2027-playbook") return <Navigate to="/news/2027-playbook" replace />;
  if (!article) return <Navigate to="/404" replace />;

  const url = `https://www.socialbureau.in/news/${article.slug}`;

  return (
    <div className="min-h-screen bg-white text-[#1D1D1F]">
      <Seo
        title={`${article.title} | SocialBureau News`}
        description={article.description}
        canonicalUrl={url}
        url={url}
        image={article.image}
        ogType="article"
        robots="index, follow, max-image-preview:large"
        publishedTime={article.datePublished}
        modifiedTime={article.dateModified}
      />
      <SchemaMarkup data={generateNewsArticleSchema(article)} />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-[#6E6E73]">
          <Link to="/" className="hover:text-[#E8001A]">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/news" className="hover:text-[#E8001A]">News</Link>
          <span className="mx-2">/</span>
          <span className="text-[#1D1D1F]">{article.category}</span>
        </nav>

        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E8001A] mb-4">
          {article.category}
        </p>
        <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-tight mb-5">
          {article.title}
        </h1>
        <p className="text-sm text-[#6E6E73] mb-8">
          {article.author} · Published {formatDate(article.datePublished)}
          {article.dateModified !== article.datePublished
            ? ` · Updated ${formatDate(article.dateModified)}`
            : ""}
        </p>
        <p className="text-xl text-[#3A3A3C] leading-relaxed mb-10">{article.description}</p>

        {article.image && (
          <img
            src={article.imageSrc || article.image}
            alt={article.imageAlt || article.title}
            className="w-full rounded-2xl mb-10 border border-[#E6E6EA] bg-[#F5F5F7] object-contain max-h-80"
          />
        )}

        <div className="space-y-6">
          {article.body.map((block, index) =>
            block.type === "h2" ? (
              <h2 key={index} className="text-2xl md:text-3xl font-black tracking-tight pt-4">
                {block.text}
              </h2>
            ) : (
              <p key={index} className="text-lg text-[#3A3A3C] leading-relaxed">
                {block.text}
              </p>
            ),
          )}
        </div>

        {article.related?.length > 0 && (
          <aside className="mt-12 rounded-3xl border border-[#E6E6EA] bg-[#F5F5F7] p-6">
            <h2 className="text-lg font-bold mb-4">Related SocialBureau pages</h2>
            <ul className="space-y-2">
              {article.related.map((item) => (
                <li key={item.href}>
                  <Link to={item.href} className="text-[#E8001A] font-semibold hover:underline">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        )}
      </main>
    </div>
  );
}
