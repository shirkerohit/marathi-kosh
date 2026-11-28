import React, { useMemo, useState } from "react";
import SpeakButton from "../components/SpeakButton";
import { phrases } from "../data/content";

const categories = ["All", ...Array.from(new Set(phrases.map((phrase) => phrase.category)))];

const Phrases: React.FC = () => {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return phrases.filter((phrase) => {
      const matchesCategory = category === "All" || phrase.category === category;
      const haystack = `${phrase.marathi} ${phrase.roman} ${phrase.meaning} ${phrase.use}`.toLowerCase();
      return matchesCategory && (!needle || haystack.includes(needle));
    });
  }, [query, category]);

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <p className="eyebrow">Ready to speak</p>
          <h1>Useful phrases <span className="dev">वाक्ये</span></h1>
          <p className="page-lead">
            Whole lines you can use today. Each card tells you when to say it, so you
            learn the situation along with the words.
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
              className={`chip${category === item ? " chip--active" : ""}`}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <p className="result-count" aria-live="polite">
        Showing {filtered.length} of {phrases.length} phrases
      </p>

      <div className="phrase-grid">
        {filtered.map((phrase) => (
          <article className="phrase-card" key={phrase.id}>
            <div className="phrase-card-top">
              <span className="category-tag">{phrase.category}</span>
              <SpeakButton text={phrase.marathi} compact label={`Listen to ${phrase.marathi}`} />
            </div>
            <h2 className="dev phrase-card-main">{phrase.marathi}</h2>
            <p className="phrase-card-roman">{phrase.roman}</p>
            <p className="phrase-card-meaning">{phrase.meaning}</p>
            <div className="usage-note"><span aria-hidden="true">🗣️</span> {phrase.use}</div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="empty-state">
          <span aria-hidden="true">🔍</span>
          <h2>No phrases found</h2>
          <p>Try another word or choose a different situation.</p>
        </div>
      )}
    </div>
  );
};

export default Phrases;
