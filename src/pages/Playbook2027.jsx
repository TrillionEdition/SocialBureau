import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import SchemaMarkup from "../components/SchemaMarkup";
import Playbook2027Blueprint from "../components/Playbook2027Blueprint";
import NewsShareBar from "../components/news/NewsShareBar";
import NewsWatermark from "../components/news/NewsWatermark";
import "../components/news/newsShare.css";
import {
  PLAYBOOK_2027,
  PLAYBOOK_2027_UNLOCK_AT,
  PLAYBOOK_2027_URL,
  PLAYBOOK_CHAPTERS,
  PLAYBOOK_FAQS,
} from "../data/playbook2027";
import { generateNewsArticleSchema, generatePlaybookFaqSchema } from "../utils/schema";
import "./playbook2027.css";

const UNLOCK_MS = new Date(PLAYBOOK_2027_UNLOCK_AT).getTime();
const TAKEAWAY_COUNT = PLAYBOOK_CHAPTERS.reduce((sum, chapter) => sum + chapter.takeaways.length, 0);
const ACTION_COUNT = PLAYBOOK_CHAPTERS.reduce((sum, chapter) => sum + chapter.checklist.length, 0);

function getCountdownParts(now) {
  const delta = Math.max(0, UNLOCK_MS - now);
  const totalSeconds = Math.floor(delta / 1000);
  return {
    unlocked: delta <= 0,
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

function pad(value) {
  return String(value).padStart(2, "0");
}

function CountUp({ value, active, padValue = false }) {
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!active) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(value);
      return undefined;
    }
    const start = performance.now();
    const duration = 900;
    let frame = 0;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      setShown(Math.round(value * (1 - (1 - t) ** 3)));
      if (t < 1) frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [active, value]);

  return padValue ? pad(shown) : String(shown).padStart(2, "0");
}

export default function Playbook2027() {
  const pageRef = useRef(null);
  const metricsRef = useRef(null);
  const [now, setNow] = useState(() => Date.now());
  const [progress, setProgress] = useState(0);
  const [progressPinned, setProgressPinned] = useState(false);
  const [navHidden, setNavHidden] = useState(false);
  const [activeChapter, setActiveChapter] = useState(PLAYBOOK_CHAPTERS[0].id);
  const [metricsActive, setMetricsActive] = useState(false);
  const progressBarRef = useRef(null);
  const lastScrollYRef = useRef(0);
  const countdown = useMemo(() => getCountdownParts(now), [now]);
  const mood = progressPinned
    ? PLAYBOOK_CHAPTERS.find((chapter) => chapter.id === activeChapter)?.mood || "meta"
    : "hero";

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const node = metricsRef.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) setMetricsActive(true);
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const reveals = pageRef.current?.querySelectorAll(".pb27-reveal") || [];
    if (reduceMotion) {
      reveals.forEach((node) => node.classList.add("is-in"));
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) entry.target.classList.add("is-in");
          });
        },
        { threshold: 0.16, rootMargin: "0px 0px -8% 0px" },
      );
      reveals.forEach((node) => observer.observe(node));
      return () => observer.disconnect();
    }
    return undefined;
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    const update = () => {
      frame = 0;
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const next = Math.min(1, Math.max(0, window.scrollY / max));
      setProgress(next);
      pageRef.current?.style.setProperty("--pb-progress", String(next));

      const hero = pageRef.current?.querySelector(".pb27-hero");
      const heroHeight = hero?.offsetHeight || window.innerHeight;
      const heroProgress = Math.min(1, Math.max(0, window.scrollY / Math.max(1, heroHeight)));
      pageRef.current?.style.setProperty("--pb-hero", String(heroProgress));
      if (!reduceMotion) {
        pageRef.current?.style.setProperty("--pb-planet-y", `${28 - heroProgress * 46}px`);
        pageRef.current?.style.setProperty("--pb-planet-scale", String(1 + heroProgress * 0.08));
        pageRef.current?.style.setProperty("--pb-beam", String(0.38 + heroProgress * 0.62));
      } else {
        pageRef.current?.style.setProperty("--pb-planet-y", "0px");
        pageRef.current?.style.setProperty("--pb-planet-scale", "1");
        pageRef.current?.style.setProperty("--pb-beam", "1");
      }

      const bar = progressBarRef.current;
      const pin = Boolean(hero && hero.getBoundingClientRect().bottom <= 56);
      setProgressPinned(pin);
      const scrollingDown = window.scrollY > lastScrollYRef.current;
      if (window.scrollY <= 10) setNavHidden(false);
      else if (scrollingDown && window.scrollY > 100) setNavHidden(true);
      else if (!scrollingDown) setNavHidden(false);
      lastScrollYRef.current = window.scrollY;
      if (bar) {
        pageRef.current?.style.setProperty("--pb-progress-h", `${bar.offsetHeight}px`);
      }

      const marker = window.innerHeight * 0.38;
      let current = PLAYBOOK_CHAPTERS[0].id;
      PLAYBOOK_CHAPTERS.forEach((chapter) => {
        const node = document.getElementById(chapter.id);
        if (!node) return;
        const rect = node.getBoundingClientRect();
        if (rect.top <= marker) current = chapter.id;
      });
      setActiveChapter(current);
    };
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const scrollToId = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start",
    });
  };

  const metrics = countdown.unlocked
    ? [
        { icon: "●", label: "Days", value: 0, sub: "horizon reached", live: true },
        { icon: "●", label: "Hours", value: 0, sub: "playbook unlocked", live: true },
        { icon: "●", label: "Minutes", value: 0, sub: "Q1 is open", live: true },
        { icon: "●", label: "Seconds", value: 0, sub: "2027 live", live: true },
      ]
    : [
        { icon: "◷", label: "Days", value: countdown.days, sub: "until 1 Jan 2027", live: true },
        { icon: "◷", label: "Hours", value: countdown.hours, sub: "live countdown", live: true },
        { icon: "◷", label: "Minutes", value: countdown.minutes, sub: "IST horizon", live: true },
        { icon: "◷", label: "Seconds", value: countdown.seconds, sub: "ticking", live: true },
      ];

  const signals = [
    { icon: "◎", label: "Chapters", value: PLAYBOOK_CHAPTERS.length, sub: "2027 tracks" },
    { icon: "▤", label: "Takeaways", value: TAKEAWAY_COUNT, sub: "key notes" },
    { icon: "☰", label: "Q1 actions", value: ACTION_COUNT, sub: "checklists" },
    { icon: "?", label: "FAQs", value: PLAYBOOK_FAQS.length, sub: "briefing answers" },
  ];

  return (
    <div ref={pageRef} className={`pb27${navHidden ? " is-nav-hidden" : ""}`} data-mood={mood}>
      <Seo
        title={`${PLAYBOOK_2027.title} | SocialBureau News`}
        description={PLAYBOOK_2027.description}
        canonicalUrl={PLAYBOOK_2027_URL}
        url={PLAYBOOK_2027_URL}
        image={PLAYBOOK_2027.image}
        imageAlt={PLAYBOOK_2027.imageAlt}
        ogType="article"
        siteName="SocialBureau"
        robots="index, follow, max-image-preview:large"
        publishedTime={PLAYBOOK_2027.datePublished}
        modifiedTime={PLAYBOOK_2027.dateModified}
      />
      <SchemaMarkup data={[generateNewsArticleSchema(PLAYBOOK_2027), generatePlaybookFaqSchema(PLAYBOOK_FAQS)]} />

      <div className="pb27-shell">
        <header className="pb27-hero">
          <NewsWatermark />
          <div className="pb27-frame" ref={metricsRef}>
            <p className="pb27-cmd">sb pulse --year 2027 --marketing-insights</p>
            {countdown.unlocked ? (
              <p className="pb27-unlocked">2027 Playbook Unlocked</p>
            ) : null}
            <div className="pb27-metrics" aria-live="polite" aria-label="2027 playbook telemetry">
              {metrics.map((metric) => (
                <div key={metric.label} className="pb27-metric">
                  <span className="pb27-metric-label">
                    <span className="pb27-metric-icon" aria-hidden="true">{metric.icon}</span>
                    {metric.label}
                  </span>
                  <strong>
                    {metric.live ? pad(metric.value) : metric.value}
                  </strong>
                  <em>{metric.sub}</em>
                </div>
              ))}
              {signals.map((metric) => (
                <div key={metric.label} className="pb27-metric">
                  <span className="pb27-metric-label">
                    <span className="pb27-metric-icon" aria-hidden="true">{metric.icon}</span>
                    {metric.label}
                  </span>
                  <strong>
                    <CountUp value={metric.value} active={metricsActive} />
                  </strong>
                  <em>{metric.sub}</em>
                </div>
              ))}
            </div>
          </div>

          <div className="pb27-beam" aria-hidden="true">
            <span className="pb27-beam-line" />
            <span className="pb27-beam-node" />
          </div>

          <div className="pb27-hero-copy">
            <h1>Go further into 2027</h1>
            <p className="pb27-lead">
              Step into the 2027 Marketing Playbook — Meta creative AI, answer-engine SEO, APIs, and WhatsApp commerce.
            </p>
            <div className="pb27-actions">
              <button type="button" className="pb27-btn pb27-btn-primary" onClick={() => scrollToId("meta-ads")}>
                Explore 2027 Playbook ›
              </button>
              <button type="button" className="pb27-btn pb27-btn-ghost" onClick={() => scrollToId("blueprint")}>
                Build My 2027 Blueprint ›
              </button>
            </div>
          </div>

          <div className="pb27-planet" aria-hidden="true" />
        </header>

        <div
          ref={progressBarRef}
          className={`pb27-progress${progressPinned ? " is-pinned" : ""}${navHidden ? " is-nav-hidden" : ""}`}
        >
          <div className="pb27-progress-track" aria-hidden="true">
            <div className="pb27-progress-fill" style={{ "--pb-progress": progress }} />
          </div>
          <div className="pb27-pills" role="tablist" aria-label="Playbook chapters">
            {PLAYBOOK_CHAPTERS.map((chapter) => (
              <button
                key={chapter.id}
                type="button"
                className="pb27-pill"
                aria-current={activeChapter === chapter.id ? "true" : "false"}
                onClick={() => scrollToId(chapter.id)}
              >
                {chapter.number} {chapter.title.split("&")[0].trim()}
              </button>
            ))}
            <button type="button" className="pb27-pill" onClick={() => scrollToId("blueprint")}>
              Blueprint
            </button>
          </div>
        </div>
        <div className={`pb27-progress-spacer${progressPinned ? " is-active" : ""}`} aria-hidden="true" />

        {PLAYBOOK_CHAPTERS.map((chapter) => (
          <section key={chapter.id} id={chapter.id} className="pb27-section">
            <div className="pb27-horizon" aria-hidden="true" />
            <p className="pb27-kicker">{chapter.kicker}</p>
            <h2>{chapter.title}</h2>
            <p className="pb27-copy pb27-reveal">{chapter.summary}</p>
            {chapter.body.map((paragraph) => (
              <p key={paragraph} className="pb27-copy pb27-reveal">
                {paragraph}
              </p>
            ))}

            <div className="pb27-takeaways" aria-label={`${chapter.title} key takeaways`}>
              {chapter.takeaways.map((item) => (
                <article key={item.title} className="pb27-takeaway pb27-reveal">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>

            <div className="pb27-check pb27-reveal">
              <h3>Q1 2027 action checklist</h3>
              <ol>
                {chapter.checklist.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            </div>
          </section>
        ))}

        <Playbook2027Blueprint />

        <section className="pb27-section pb27-faq" aria-labelledby="faq-heading">
          <p className="pb27-kicker">FAQ</p>
          <h2 id="faq-heading">Questions brands ask before 2027 planning</h2>
          {PLAYBOOK_FAQS.map((item) => (
            <details key={item.q} className="pb27-reveal">
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </section>

        <div className="pb27-share-wrap">
          <NewsShareBar article={PLAYBOOK_2027} />
        </div>

        <section className="pb27-section" style={{ paddingBottom: "4.5rem" }}>
          <p className="pb27-kicker">Keep reading</p>
          <h2>Related SocialBureau pages</h2>
          <div className="pb27-related">
            <Link to="/news">All news briefings</Link>
            <Link to="/services">Fixed-price service packs</Link>
            <Link to="/blogs/campaign-vs-ad-set-vs-ad-understanding-metas-structure">
              Campaign vs ad set vs ad
            </Link>
            <Link to="/api-marketing-agency-in-kochi">API marketing in Kochi</Link>
          </div>
        </section>
      </div>
    </div>
  );
}
