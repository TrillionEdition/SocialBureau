import { useState } from "react";
import {
  copyText,
  facebookShareUrl,
  instagramShareCaption,
  linkedinShareUrl,
  newsCanonicalUrl,
  twitterShareUrl,
  whatsappShareUrl,
} from "../../utils/newsShare";
import { downloadInstagramShareCard } from "../../utils/instagramShareCard";
import "./newsShare.css";

export default function NewsShareBar({ article }) {
  const [copied, setCopied] = useState(false);
  const [instagramState, setInstagramState] = useState("idle");
  const [error, setError] = useState("");

  if (!article?.slug) return null;

  const url = newsCanonicalUrl(article.slug);
  const share = { title: article.title, url };

  async function handleCopyLink() {
    try {
      await copyText(url);
      setCopied(true);
      setError("");
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setError("Could not copy the link. Copy it from the address bar instead.");
    }
  }

  async function handleInstagramShare() {
    setInstagramState("working");
    setError("");
    try {
      await downloadInstagramShareCard(article);
      await copyText(
        instagramShareCaption({
          title: article.title,
          description: article.description,
          url,
        }),
      );
      setInstagramState("done");
      window.setTimeout(() => setInstagramState("idle"), 4200);
    } catch {
      setInstagramState("idle");
      setError("Could not create the Instagram share card. Try again in this browser.");
    }
  }

  return (
    <section className="news-share" aria-labelledby="news-share-heading">
      <p className="news-share-kicker">Share this briefing</p>
      <h2 id="news-share-heading">Share via SocialBureau</h2>
      <p className="news-share-lead">
        Send the canonical SocialBureau link, or download a branded Instagram card and paste the
        ready caption.
      </p>
      <div className="news-share-grid">
        <a
          className="news-share-btn"
          href={whatsappShareUrl(share)}
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp
        </a>
        <a
          className="news-share-btn"
          href={twitterShareUrl(share)}
          target="_blank"
          rel="noopener noreferrer"
        >
          X / Twitter
        </a>
        <a
          className="news-share-btn"
          href={facebookShareUrl(url)}
          target="_blank"
          rel="noopener noreferrer"
        >
          Facebook
        </a>
        <a
          className="news-share-btn"
          href={linkedinShareUrl(url)}
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
        <button
          type="button"
          className="news-share-btn is-primary"
          onClick={handleInstagramShare}
          disabled={instagramState === "working"}
        >
          {instagramState === "working"
            ? "Preparing card…"
            : instagramState === "done"
              ? "Card downloaded · caption copied"
              : "Instagram · Download Branded Share Card"}
        </button>
        <button
          type="button"
          className={`news-share-btn${copied ? " is-copied" : ""}`}
          onClick={handleCopyLink}
        >
          {copied ? "Copied!" : "Copy Link"}
        </button>
      </div>
      <p className={`news-share-status${error ? " is-error" : ""}`} role="status" aria-live="polite">
        {error
          ? error
          : instagramState === "done"
            ? "Instagram card saved and caption copied. Paste it into Instagram with the image."
            : copied
              ? "Canonical link copied."
              : ""}
      </p>
    </section>
  );
}
