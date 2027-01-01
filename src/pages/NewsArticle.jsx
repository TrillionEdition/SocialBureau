import { Link, Navigate, useParams } from "react-router-dom";
import Seo from "../components/Seo";
import SchemaMarkup from "../components/SchemaMarkup";
import NewsCover from "../components/news/NewsCover";
import NewsShareBar from "../components/news/NewsShareBar";
import { getNewsArticle } from "../data/newsArticles";
import { generateNewsArticleSchema, generatePlaybookFaqSchema } from "../utils/schema";
import "../components/news/newsShare.css";

function formatDate(value) {
  return new Date(value).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function RichText({ text }) {
  const parts = String(text || "").split(/(\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, index) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!match) return <span key={index}>{part}</span>;
    const [, label, href] = match;
    if (href.startsWith("/")) {
      return (
        <Link key={index} to={href} className="text-[#E8001A] font-semibold hover:underline">
          {label}
        </Link>
      );
    }
    return (
      <a
        key={index}
        href={href}
        className="text-[#E8001A] font-semibold hover:underline"
        target="_blank"
        rel="noopener noreferrer"
      >
        {label}
      </a>
    );
  });
}

function ArticleBlock({ block, index }) {
  if (block.type === "h2") {
    return (
      <h2 key={index} className="text-2xl md:text-3xl font-black tracking-tight pt-4">
        {block.text}
      </h2>
    );
  }

  if (block.type === "ul") {
    return (
      <ul key={index} className="list-disc pl-6 space-y-3 text-lg text-[#3A3A3C] leading-relaxed">
        {block.items.map((item) => (
          <li key={item}>
            <RichText text={item} />
          </li>
        ))}
      </ul>
    );
  }

  if (block.type === "table") {
    return (
      <figure key={index} className="news-table-wrap">
        {block.caption ? <figcaption>{block.caption}</figcaption> : null}
        <div className="news-table-scroll">
          <table className="news-table">
            <thead>
              <tr>
                {block.headers.map((header) => (
                  <th key={header} scope="col">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row.join("|")}>
                  {row.map((cell, cellIndex) => (
                    <td key={`${cellIndex}-${cell}`}>
                      <RichText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </figure>
    );
  }

  if (block.type === "faq") {
    return (
      <div key={index} className="news-faq">
        {block.items.map((item) => (
          <section key={item.q} className="news-faq-item">
            <h3>{item.q}</h3>
            <p>
              <RichText text={item.a} />
            </p>
          </section>
        ))}
      </div>
    );
  }

  if (block.type === "sources") {
    return (
      <aside key={index} className="rounded-3xl border border-[#E6E6EA] bg-[#F5F5F7] p-6">
        <h2 className="text-lg font-bold mb-4">Sources</h2>
        <ul className="space-y-2">
          {block.items.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-[#E8001A] font-semibold hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </aside>
    );
  }

  return (
    <p key={index} className="text-lg text-[#3A3A3C] leading-relaxed">
      <RichText text={block.text} />
    </p>
  );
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
        keywords={Array.isArray(article.keywords) ? article.keywords.join(", ") : article.keywords}
        canonicalUrl={url}
        url={url}
        image={article.image}
        imageAlt={article.imageAlt || article.title}
        ogType="article"
        siteName="SocialBureau"
        robots="index, follow, max-image-preview:large"
        publishedTime={article.datePublished}
        modifiedTime={article.dateModified}
      />
      <SchemaMarkup
        data={
          article.faqs?.length
            ? [generateNewsArticleSchema(article), generatePlaybookFaqSchema(article.faqs)]
            : generateNewsArticleSchema(article)
        }
      />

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

        <NewsCover
          src={article.imageSrc || article.image}
          alt={article.imageAlt || article.title}
          className="news-article-cover"
        />

        <div className="space-y-6">
          {article.body.map((block, index) => (
            <ArticleBlock key={`${block.type}-${index}`} block={block} index={index} />
          ))}
        </div>

        <NewsShareBar article={article} />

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
