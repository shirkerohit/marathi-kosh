import React, { useMemo, useState } from "react";
import { CitationLink } from "../components/CitationLinks";
import SpeakButton from "../components/SpeakButton";
import { phraseGotchas, phrases } from "../data/content";
import { useHelper } from "../hooks/useHelper";

const categories = ["All", ...Array.from(new Set(phrases.map((phrase) => phrase.category)))];

const Phrases: React.FC = () => {
  const {
    language,
    t,
    getCopyHelper,
    categoryLabel,
    getPhraseHelper,
    getPhraseGotchaHelper,
  } = useHelper();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return phrases.filter((phrase) => {
      const helper = getPhraseHelper(phrase.id);
      const matchesCategory = category === "All" || phrase.category === category;
      const haystack = `${phrase.marathi} ${phrase.roman} ${helper.meaning} ${helper.use}`.toLowerCase();
      return matchesCategory && (!needle || haystack.includes(needle));
    });
  }, [query, category, getPhraseHelper]);

  return (
    <div className="page phrases-page">
      <header className="page-header">
        <div>
          <p className="eyebrow">Ready to speak</p>
          <h1>Useful phrases <span className="dev">वाक्ये</span></h1>
          <p className="page-lead" lang={language}>
            {getCopyHelper("phrases.lead")}
          </p>
        </div>
        <div className="page-badge"><strong>{phrases.length}</strong><span>phrases to try</span></div>
      </header>

      <div className="filter-bar">
        <label className="search-field">
          <span aria-hidden="true">🔎</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search phrases..."
            aria-label="Search phrases"
          />
        </label>
        <div className="chip-row" role="group" aria-label="Phrase situations">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              className={`chip${category === item ? " chip--active" : ""}`}
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
            >
              {item === "All" ? item : categoryLabel(item)}
            </button>
          ))}
        </div>
      </div>

      <p className="result-count" aria-live="polite">
        Showing {filtered.length} of {phrases.length} phrases
      </p>

      <div className="phrase-grid">
        {filtered.map((phrase) => {
          const helper = getPhraseHelper(phrase.id);
          return (
            <article className="phrase-card" key={phrase.id}>
              <div className="phrase-card-top">
                <span className="category-tag">{categoryLabel(phrase.category)}</span>
                <SpeakButton text={phrase.marathi} compact label={`Listen to ${phrase.marathi}`} />
              </div>
              <h2 className="dev phrase-card-main">{phrase.marathi}</h2>
              <p className="phrase-card-roman">{phrase.roman}</p>
              <p className="phrase-card-meaning" lang={language}>{helper.meaning}</p>
              <div className="usage-note" lang={language}><span aria-hidden="true">🗣️</span> {helper.use}</div>
            </article>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="empty-state">
          <span aria-hidden="true">🔍</span>
          <h2>No phrases found</h2>
          <p>Try another word or choose a different situation.</p>
        </div>
      )}

      <section className="gotchas-section" aria-labelledby="phrase-gotchas-heading">
        <div className="gotchas-intro">
          <p className="eyebrow">Listen for the difference</p>
          <h2 id="phrase-gotchas-heading">Quick gotchas</h2>
          <p className="page-lead" lang={language}>
            {getCopyHelper("phrases.gotchas.lead")}
          </p>
        </div>
        <div className="gotchas-grid">
          {phraseGotchas.map((gotcha) => {
            const helper = getPhraseGotchaHelper(gotcha.id);
            return (
              <article className="gotcha-card" key={gotcha.id}>
                <div className="gotcha-card-top">
                  <span className="category-tag">{categoryLabel(gotcha.tag)}</span>
                  <SpeakButton
                    text={gotcha.marathi}
                    compact
                    label={`Listen to ${gotcha.marathi}`}
                  />
                </div>
                <h3 className="dev gotcha-card-main">{gotcha.marathi}</h3>
                <p className="phrase-card-roman">{gotcha.roman}</p>
                <p className="gotcha-meaning" lang={language}>
                  <strong>{t("meaning")}:</strong> {helper.meaning}
                </p>
                <p className="gotcha-use" lang={language}>
                  <strong>{t("useItWhen")}</strong> {helper.use}
                </p>
                <p className="gotcha-why" lang={language}>
                  <strong>{t("note")}:</strong> {helper.why}
                </p>
                <div className="gotcha-source">
                  <CitationLink
                    source={{ url: gotcha.sourceUrl, label: `${gotcha.tag}: ${gotcha.marathi}` }}
                    number={1}
                    label={t("source")}
                    lang={language}
                  />
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default Phrases;
