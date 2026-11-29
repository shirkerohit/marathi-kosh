import React, { useState } from "react";
import CitationLinks, { type CitationSource } from "../components/CitationLinks";
import { legacyPeople } from "../data/content";
import { useHelper } from "../hooks/useHelper";

const eraStartYear = (era: string): number => {
  const year = era.match(/\b(\d{3,4})\b/);
  if (year) return Number(year[1]);
  const century = era.match(/\b(\d{1,2})(?:st|nd|rd|th) century\b/i);
  if (century) return (Number(century[1]) - 1) * 100;
  return 9999;
};

const orderedPeople = [...legacyPeople].sort(
  (a, b) => eraStartYear(a.era) - eraStartYear(b.era) || a.name.localeCompare(b.name),
);
const categories = ["All", ...Array.from(new Set(orderedPeople.map((person) => person.category)))];
const INITIAL_VISIBLE = 24;

const Legacy: React.FC = () => {
  const { language, t, getCopyHelper, categoryLabel, getLegacyPersonHelper } = useHelper();
  const [category, setCategory] = useState("All");
  const [expanded, setExpanded] = useState(false);
  const people = category === "All"
    ? orderedPeople
    : orderedPeople.filter((person) => person.category === category);
  const visiblePeople = expanded ? people : people.slice(0, INITIAL_VISIBLE);
  const hasMore = people.length > INITIAL_VISIBLE;

  const selectCategory = (nextCategory: string) => {
    setCategory(nextCategory);
    setExpanded(false);
  };

  return (
    <section className="legacy-section" id="language-shapers" aria-labelledby="legacy-heading">
      <header className="page-header legacy-header">
        <div>
          <p className="eyebrow">The people behind the language</p>
          <h2 id="legacy-heading">People who shaped Marathi <span className="dev">मराठीला आकार देणारी माणसे</span></h2>
          <p className="page-lead">
            Saints, rulers, reformers, teachers, journalists, scholars, poets, playwrights,
            filmmakers and singers who shaped how Marathi is spoken, written and remembered.
            Every profile links to a source you can check yourself.
          </p>
        </div>
        <div className="page-badge"><strong>{legacyPeople.length}</strong><span>language-shapers</span></div>
      </header>

      <div className="legacy-focus" role="note">
        <span className="legacy-focus-mark" aria-hidden="true">✦</span>
        <p lang={language}>{getCopyHelper("legacy.note")}</p>
      </div>

      <section className="section" aria-labelledby="legacy-filter-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Browse by contribution</p>
            <h2 id="legacy-filter-heading">Find a voice</h2>
          </div>
        </div>
        <div className="chip-row" role="group" aria-label="Filter people by contribution">
          {categories.map((item) => (
            <button
              key={item}
              className={`chip${category === item ? " chip--active" : ""}`}
              aria-pressed={category === item}
              onClick={() => selectCategory(item)}
              lang={language}
            >
              {categoryLabel(item)}
            </button>
          ))}
        </div>
        <p className="result-count" aria-live="polite">Showing {visiblePeople.length} of {legacyPeople.length}</p>

        <div className="legacy-grid">
          {visiblePeople.map((person) => {
            const helper = getLegacyPersonHelper(person.id);
            const sourceCitations: CitationSource[] = person.sources.map((source) => ({
              url: source.url,
              label: `${source.title} - ${source.publisher}`,
            }));
            return (
              <article className="legacy-card" key={person.id}>
                <div className="legacy-card-top">
                  <span className="legacy-avatar dev" aria-hidden="true">{person.marathi.slice(0, 1)}</span>
                  <div>
                    <h3 lang={language}>{helper.name}</h3>
                    <p className="legacy-marathi dev" lang="mr">{person.marathi}</p>
                  </div>
                </div>
                <p className="legacy-meta">
                  <span className="legacy-tag" lang={language}>{categoryLabel(helper.category)}</span>
                  <span lang={language}>{helper.era}</span>
                </p>
                <p className="legacy-text">
                  <strong>Known for:</strong> <span lang={language}>{helper.work}</span>
                </p>
                <p className="legacy-text">
                  <strong>Why it matters:</strong> <span lang={language}>{helper.impact}</span>
                </p>
                <CitationLinks
                  sources={sourceCitations}
                  label={t("source")}
                  lang={language}
                  className="legacy-sources"
                />
              </article>
            );
          })}
        </div>
        {hasMore && (
          <div className="legacy-more-row">
            <button
              className="legacy-more"
              onClick={() => setExpanded((current) => !current)}
            >
              {expanded ? "Show fewer" : `Show all ${people.length} profiles`}
            </button>
          </div>
        )}
        <p className="legacy-caveat">
          Dates for early saints are often traditional approximations, and some dates,
          attributions and “first” claims vary by source. The linked references explain the
          evidence behind each profile.
        </p>
        <p className="legacy-wide-list">
          This page stays focused on language contributors. For a wider view of well-known
          Marathi people across many fields, see Wikipedia's{" "}
          <a href="https://en.wikipedia.org/wiki/List_of_Marathi_people" target="_blank" rel="noopener noreferrer">
            wider list of notable Marathi people <span aria-hidden="true">↗</span>
          </a>.
        </p>
      </section>
    </section>
  );
};

export default Legacy;
