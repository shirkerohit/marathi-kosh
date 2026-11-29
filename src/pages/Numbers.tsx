import React, { useMemo, useState } from "react";
import CitationLinks, { type CitationSource } from "../components/CitationLinks";
import SpeakButton from "../components/SpeakButton";
import { decimalPlaces, numberEntries, numberSources } from "../data/content";
import { useHelper } from "../hooks/useHelper";

const sections = ["All", ...Array.from(new Set(numberEntries.map((entry) => entry.section)))];

const sectionCopy: Record<string, string> = {
  Digits: "Start with the Devanagari shapes and their sounds.",
  Cardinals: "Learn the anchors, then build numbers by saying the small unit first.",
  "Big numbers": "Read Indian 3-2-2 grouping before converting to international units.",
  Ordinals: "Use these for position, rank and 'first time, second time'.",
  Fractions: "Everyday fraction words are often shorter than literal translations.",
  Decimals: "Read the whole part, then name each place after the decimal marker.",
};

const Numbers: React.FC = () => {
  const {
    language,
    t,
    getCopyHelper,
    getNumberHelper,
    getDecimalHelper,
    getNumberSourceHelper,
  } = useHelper();
  const [section, setSection] = useState("All");

  const sectionLabel = (canonicalSection: string) => {
    const entry = numberEntries.find((item) => item.section === canonicalSection);
    return entry ? getNumberHelper(entry.id).section : canonicalSection;
  };

  const grouped = useMemo(() => {
    return sections
      .filter((item) => item !== "All" && (section === "All" || section === item))
      .map((name) => ({
        name,
        entries: numberEntries.filter((entry) => entry.section === name),
      }))
      .filter((group) => group.entries.length > 0);
  }, [section]);

  const visibleCount = grouped.reduce((total, group) => total + group.entries.length, 0);

  const sourceCitations: CitationSource[] = numberSources.map((source) => {
    const helper = getNumberSourceHelper(source.id);
    return { url: source.url, label: `${helper.title} - ${helper.publisher}` };
  });

  return (
    <div className="page numbers-page">
      <header className="page-header">
        <div>
          <p className="eyebrow">Count, price, measure</p>
          <h1>Learn numbers <span className="dev">अंक शिका</span></h1>
          <p className="page-lead" lang={language}>
            {getCopyHelper("numbers.lead")}
          </p>
        </div>
        <div className="page-badge"><strong>{numberEntries.length}</strong><span>number cards</span></div>
      </header>

      <div className="filter-bar">
        <div className="chip-row" role="group" aria-label="Number sections">
          {sections.map((item) => (
            <button
              key={item}
              type="button"
              className={`chip${section === item ? " chip--active" : ""}`}
              aria-pressed={section === item}
              onClick={() => setSection(item)}
            >
              {item === "All" ? item : sectionLabel(item)}
            </button>
          ))}
        </div>
      </div>

      <p className="result-count" aria-live="polite">
        Showing {visibleCount} of {numberEntries.length} number cards
      </p>

      <div className="numbers-content" data-testid="numbers-content">
        {grouped.map((group) => {
          const headingId = `number-section-${group.name.toLowerCase().replace(/\s+/g, "-")}`;
          const groupLabel = sectionLabel(group.name);
          return (
            <section key={group.name} className="number-section" aria-labelledby={headingId}>
              <div className="section-heading">
                <div>
                  <p className="eyebrow">Numbers</p>
                  <h2 id={headingId}>{groupLabel}</h2>
                  <p className="section-hint" lang={language}>{sectionCopy[group.name] ?? ""}</p>
                </div>
                <span className="takeaway-count">{group.entries.length} cards</span>
              </div>
              <div className="number-grid">
                {group.entries.map((entry) => {
                  const helper = getNumberHelper(entry.id);
                  return (
                    <article className="number-card" key={entry.id}>
                      <div className="number-card-top">
                        <span className="category-tag">{helper.section}</span>
                        <SpeakButton text={entry.marathi} compact label={`Listen to ${entry.marathi}`} />
                      </div>
                      <p className="number-numeral dev" lang="mr">{entry.numeral}</p>
                      <h3 className="number-marathi dev" lang="mr">{entry.marathi}</h3>
                      <p className="number-roman">{entry.roman}</p>
                      <p className="number-meaning" lang={language}>{helper.meaning}</p>
                      <p className="number-note" lang={language}>{helper.note}</p>
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      <section className="decimal-place-section" data-testid="decimal-place-table" aria-labelledby="decimal-place-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Place value</p>
            <h2 id="decimal-place-heading">Decimal places</h2>
            <p className="section-hint" lang={language}>
              {getCopyHelper("numbers.decimal.lead")}
            </p>
          </div>
        </div>
        <div className="decimal-table-wrap">
          <table className="decimal-table">
            <thead>
              <tr>
                <th scope="col">Value</th>
                <th scope="col">Marathi place</th>
                <th scope="col">Pronunciation</th>
                <th scope="col">Note</th>
              </tr>
            </thead>
            <tbody>
              {decimalPlaces.map((place) => {
                const helper = getDecimalHelper(place.id);
                return (
                  <tr key={place.id}>
                    <td className="dev">{place.fraction}</td>
                    <td className="dev"><strong>{place.marathi}</strong></td>
                    <td>{place.roman}</td>
                    <td lang={language}>{helper.note}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <div className="source-citations" data-testid="number-source-citations">
        <CitationLinks
          sources={sourceCitations}
          label={t("source")}
          visibleLabel={t("sources")}
          lang={language}
        />
      </div>
    </div>
  );
};

export default Numbers;
