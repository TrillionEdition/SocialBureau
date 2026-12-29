import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { getServicePack } from "../data/servicePacks";
import {
  BLUEPRINT_BUSINESS,
  BLUEPRINT_FOCUS,
  BLUEPRINT_GOALS,
  PLAYBOOK_2027_URL,
  blueprintShareText,
  buildPlaybookBlueprint,
} from "../data/playbook2027";

const CHANNELS = [
  { key: "seo", label: "SEO & AI Search" },
  { key: "paid", label: "Paid Ads" },
  { key: "content", label: "Content & Social" },
  { key: "automation", label: "Automation" },
];

function ChoiceGroup({ legend, options, value, onChange, count }) {
  return (
    <div className="pb27-choice-group" data-count={count}>
      <h3>{legend}</h3>
      <div className="pb27-choices" role="group" aria-label={legend}>
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            className="pb27-choice"
            aria-pressed={value === option.id}
            onClick={() => onChange(option.id)}
          >
            <strong>{option.label}</strong>
            <span>{option.hint}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Playbook2027Blueprint() {
  const [goal, setGoal] = useState("");
  const [business, setBusiness] = useState("");
  const [focus, setFocus] = useState("");
  const [copied, setCopied] = useState("");

  const blueprint = useMemo(
    () => buildPlaybookBlueprint({ goal, business, focus }),
    [goal, business, focus],
  );
  const pack = blueprint ? getServicePack(blueprint.packId) : null;
  const shareText = blueprintShareText(blueprint);

  const copyValue = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(label);
      window.setTimeout(() => setCopied(""), 1800);
    } catch {
      setCopied("Copy failed");
    }
  };

  const nativeShare = async () => {
    if (!blueprint) return;
    if (navigator.share) {
      try {
        await navigator.share({
          title: "SocialBureau 2027 Growth Blueprint",
          text: shareText,
          url: PLAYBOOK_2027_URL,
        });
        return;
      } catch (error) {
        if (error?.name === "AbortError") return;
      }
    }
    copyValue("Summary", shareText);
  };

  const encodedUrl = encodeURIComponent(PLAYBOOK_2027_URL);
  const encodedText = encodeURIComponent(shareText);

  return (
    <section id="blueprint" className="pb27-blueprint" aria-labelledby="blueprint-heading">
      <p className="pb27-kicker">Interactive addon</p>
      <h2 id="blueprint-heading">Build your 2027 Growth Blueprint Card</h2>
      <p className="pb27-copy">
        Tap three choices. The card updates immediately with a channel mix, Q1 priorities, share
        actions, and the SocialBureau pack that matches the plan.
      </p>

      <ChoiceGroup
        legend="2027 Primary Goal"
        options={BLUEPRINT_GOALS}
        value={goal}
        onChange={setGoal}
        count={4}
      />
      <ChoiceGroup
        legend="Business Type"
        options={BLUEPRINT_BUSINESS}
        value={business}
        onChange={setBusiness}
        count={4}
      />
      <ChoiceGroup
        legend="Monthly Growth Focus"
        options={BLUEPRINT_FOCUS}
        value={focus}
        onChange={setFocus}
        count={3}
      />

      {blueprint && pack ? (
        <article className="pb27-glass pb27-card" aria-live="polite">
          <p className="pb27-kicker">2027 SocialBureau Blueprint Card</p>
          <h3 style={{ margin: "0.8rem 0 0.35rem", fontSize: "1.45rem", letterSpacing: "-0.03em" }}>
            {blueprint.title}
          </h3>
          <p className="pb27-copy">{blueprint.summary}</p>

          <div className="pb27-bars">
            {CHANNELS.map((channel) => (
              <div key={channel.key}>
                <div className="pb27-bar-label">
                  <span>{channel.label}</span>
                  <strong>{blueprint.allocation[channel.key]}%</strong>
                </div>
                <div className="pb27-bar-track">
                  <div
                    className="pb27-bar-fill"
                    style={{ "--pb-bar": blueprint.allocation[channel.key] / 100 }}
                  />
                </div>
              </div>
            ))}
          </div>

          <h3 style={{ margin: "0 0 0.55rem", fontSize: "0.78rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#f0d78c" }}>
            Q1 2027 priorities
          </h3>
          <ol className="pb27-copy">
            {blueprint.priorities.map((item) => (
              <li key={item} style={{ marginBottom: "0.45rem" }}>
                {item}
              </li>
            ))}
          </ol>

          <div className="pb27-share">
            <button type="button" onClick={nativeShare}>
              Share
            </button>
            <a
              href={`https://wa.me/?text=${encodedText}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
            <a
              href={`https://twitter.com/intent/tweet?text=${encodedText}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              X
            </a>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <button type="button" onClick={() => copyValue("Link", PLAYBOOK_2027_URL)}>
              Copy link
            </button>
            <button type="button" onClick={() => copyValue("Summary", shareText)}>
              Copy summary
            </button>
          </div>
          {copied ? (
            <p className="pb27-copy" style={{ marginTop: "0.6rem" }}>
              {copied} copied.
            </p>
          ) : null}

          <div className="pb27-actions" style={{ marginTop: "1.1rem" }}>
            <Link className="pb27-btn pb27-btn-primary" to={`/services#${pack.id}`}>
              Open {pack.name}
            </Link>
          </div>
        </article>
      ) : (
        <p className="pb27-copy" style={{ marginTop: "1.1rem" }}>
          Select a goal, a business type, and a monthly focus to reveal the card.
        </p>
      )}
    </section>
  );
}
