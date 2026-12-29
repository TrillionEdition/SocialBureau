import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import SchemaMarkup from "../components/SchemaMarkup";
import Playbook2027Blueprint from "../components/Playbook2027Blueprint";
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

export default function Playbook2027() {
  const pageRef = useRef(null);
  const [now, setNow] = useState(() => Date.now());
  const [progress, setProgress] = useState(0);
  const [progressPinned, setProgressPinned] = useState(false);
  const [navHidden, setNavHidden] = useState(false);
  const [activeChapter, setActiveChapter] = useState(PLAYBOOK_CHAPTERS[0].id);
  const progressBarRef = useRef(null);
  const lastScrollYRef = useRef(0);
  const countdown = useMemo(() => getCountdownParts(now), [now]);
  const mood = PLAYBOOK_CHAPTERS.find((chapter) => chapter.id === activeChapter)?.mood || "meta";

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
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
    let frame = 0;
    const update = () => {
      frame = 0;
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const next = Math.min(1, Math.max(0, window.scrollY / max));
      setProgress(next);
      pageRef.current?.style.setProperty("--pb-progress", String(next));

      const hero = pageRef.current?.querySelector(".pb27-hero");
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

  return (
    <div ref={pageRef} className={`pb27${navHidden ? " is-nav-hidden" : ""}`} data-mood={mood}>
      <Seo
        title={`${PLAYBOOK_2027.title} | SocialBureau News`}
        description={PLAYBOOK_2027.description}
        canonicalUrl={PLAYBOOK_2027_URL}
        url={PLAYBOOK_2027_URL}
        image={PLAYBOOK_2027.image}
        ogType="article"
        robots="index, follow, max-image-preview:large"
        publishedTime={PLAYBOOK_2027.datePublished}
        modifiedTime={PLAYBOOK_2027.dateModified}
      />
      <SchemaMarkup data={[generateNewsArticleSchema(PLAYBOOK_2027), generatePlaybookFaqSchema(PLAYBOOK_FAQS)]} />

      <div className="pb27-ambient" aria-hidden="true">
        <div className="pb27-orb pb27-orb-a" />
        <div className="pb27-orb pb27-orb-b" />
        <div className="pb27-orb pb27-orb-c" />
        <div className="pb27-mesh" />
        <div className="pb27-grain" />
      </div>

      <div className="pb27-shell">
        <header className="pb27-hero">
          <p className="pb27-kicker">Special edition · SocialBureau News</p>
          <h1>
            Scroll into
            <br />
            <em>2027.</em>
          </h1>
          <p className="pb27-lead">
            A mobile-first playbook for Indian brands: Meta creative AI, Google answer engines,
            API-first automation, and creator plus WhatsApp commerce — with Q1 checklists you can
            actually run.
          </p>

          {countdown.unlocked ? (
            <div className="pb27-unlocked">
              <strong>2027 Playbook Unlocked</strong>
              <p className="pb27-copy" style={{ marginTop: "0.35rem" }}>
                The new year is open. Use the chapters and blueprint card to set the Q1 operating plan.
              </p>
            </div>
          ) : (
            <div className="pb27-countdown" aria-live="polite" aria-label="Countdown to 1 January 2027">
              {[
                ["Days", countdown.days],
                ["Hours", countdown.hours],
                ["Minutes", countdown.minutes],
                ["Seconds", countdown.seconds],
              ].map(([label, value]) => (
                <div key={label} className="pb27-count-cell">
                  <strong>{pad(value)}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          )}

          <div className="pb27-actions">
            <button type="button" className="pb27-btn pb27-btn-primary" onClick={() => scrollToId("meta-ads")}>
              Scroll into 2027
            </button>
            <button type="button" className="pb27-btn pb27-btn-ghost" onClick={() => scrollToId("blueprint")}>
              Build blueprint card
            </button>
          </div>

          <button type="button" className="pb27-scroll-prompt" onClick={() => scrollToId("meta-ads")}>
            <span className="pb27-scroll-line" />
            Scroll into 2027
          </button>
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
                <article key={item.title} className="pb27-glass pb27-takeaway pb27-reveal">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>

            <div className="pb27-glass pb27-check pb27-reveal">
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
