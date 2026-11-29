import React, { useMemo, useState } from "react";
import SpeakButton from "../components/SpeakButton";
import { words } from "../data/content";
import { useHelper } from "../hooks/useHelper";

type Props = {
  favorites: string[];
  onToggleFavorite: (id: string) => void;
};

const categories = ["All", ...Array.from(new Set(words.map((word) => word.category)))];

const Words: React.FC<Props> = ({ favorites, onToggleFavorite }) => {
  const { language, getCopyHelper, categoryLabel, getWordHelper } = useHelper();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return words.filter((word) => {
      const helper = getWordHelper(word.id);
      const matchesCategory = category === "All" || word.category === category;
      const haystack = `${word.word} ${word.roman} ${word.example ?? ""} ${helper.meaning}`.toLowerCase();
      return matchesCategory && (!needle || haystack.includes(needle));
    });
  }, [query, category, getWordHelper]);

  return (
    <div className="page words-page">
      <header className="page-header">
        <div>
          <p className="eyebrow">Your first vocabulary</p>
          <h1>Everyday words <span className="dev">दैनंदिन शब्द</span></h1>
          <p className="page-lead" lang={language}>
            {getCopyHelper("words.lead")}
          </p>
        </div>
        <div className="page-badge"><strong>{words.length}</strong><span>words collected</span></div>
      </header>

      <div className="filter-bar">
        <label className="search-field">
          <span aria-hidden="true">🔎</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search words, meanings..."
            aria-label="Search words"
          />
        </label>
        <div className="chip-row" role="group" aria-label="Word categories">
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
        Showing {filtered.length} of {words.length} words
      </p>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <span aria-hidden="true">🔍</span>
          <h2>No words found</h2>
          <p>Try a different spelling, or clear the search to see everything.</p>
          <button className="button button--ghost" onClick={() => { setQuery(""); setCategory("All"); }}>Show all words</button>
        </div>
      ) : (
        <div className="word-grid">
          {filtered.map((word) => {
            const isFavorite = favorites.includes(word.id);
            const helper = getWordHelper(word.id);
            return (
              <article className="word-card" key={word.id}>
                <div className="word-card-top">
                  <span className="category-tag">{categoryLabel(word.category)}</span>
                  <button
                    className={`favorite-button${isFavorite ? " favorite-button--on" : ""}`}
                    aria-label={`${isFavorite ? "Remove" : "Save"} ${word.word}`}
                    aria-pressed={isFavorite}
                    onClick={() => onToggleFavorite(word.id)}
                  >
                    {isFavorite ? "★" : "☆"}
                  </button>
                </div>
                <h2 className="dev word-card-word">{word.word}</h2>
                <p className="word-card-roman">{word.roman}</p>
                <p className="word-card-meaning" lang={language}>{helper.meaning}</p>
                {word.example && <p className="word-card-example dev">{word.example}</p>}
                <SpeakButton text={word.word} label={`Listen to ${word.word}`} />
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Words;
