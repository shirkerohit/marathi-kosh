import React, { useEffect, useMemo, useState } from "react";
import TracingCanvas from "../components/TracingCanvas";
import SpeakButton from "../components/SpeakButton";
import {
  consonantGroups,
  consonants,
  groupLabels,
  mumbaiNotes,
  vowels,
  type AlphabetLetter,
} from "../data/content";

type Props = {
  kind: "swar" | "vyanjan";
  mumbaiOn: boolean;
  practised: string[];
  onPractise: (id: string) => void;
};

const Alphabet: React.FC<Props> = ({ kind, mumbaiOn, practised, onPractise }) => {
  const letters = kind === "swar" ? vowels : consonants;
  const [index, setIndex] = useState(0);
  const [mode, setMode] = useState<"practice" | "viewAll">("practice");
  const [guideVisible, setGuideVisible] = useState(true);
  const [strokesKey, setStrokesKey] = useState(0);

  useEffect(() => {
    setIndex(0);
    setMode("practice");
  }, [kind]);

  const current = letters[index];
  const groups = useMemo(() => {
    if (kind === "swar") return [{ key: "swar", items: vowels }];
    return Object.entries(consonantGroups).map(([key, chars]) => ({
      key,
      items: chars
        .map((char) => consonants.find((letter) => letter.char === char))
        .filter((letter): letter is AlphabetLetter => Boolean(letter)),
    }));
  }, [kind]);

  const move = (direction: number) => {
    setIndex((value) => (value + direction + letters.length) % letters.length);
  };

  return (
    <div className="page alphabet-page">
      <header className="page-header">
        <div>
          <p className="eyebrow">{kind === "swar" ? "The open sounds" : "The speech sounds"}</p>
          <h1>
            Learn {kind === "swar" ? "swar" : "vyanjan"}{" "}
            <span className="dev">{kind === "swar" ? "स्वर" : "व्यञ्जन"}</span>
          </h1>
          <p className="page-lead">
            {kind === "swar"
              ? "Eleven vowels are the heartbeat of Marathi. Listen to each one, then trace it."
              : "Thirty-three consonants, arranged the traditional way - from the throat to the lips."}
          </p>
        </div>
        <div className="mode-switch" role="group" aria-label="Alphabet view">
          <button
            className={mode === "practice" ? "active" : ""}
            aria-label="Practice mode"
            onClick={() => setMode("practice")}
          >
            ✍️ Practice
          </button>
          <button
            className={mode === "viewAll" ? "active" : ""}
            aria-label="View all"
            onClick={() => setMode("viewAll")}
          >
            🔢 View all
          </button>
        </div>
      </header>

      {mode === "practice" ? (
        <div className="practice-layout">
          <section className="letter-card">
            <div className="letter-card-top">
              <div className="letter-display">
                <span className="letter-display-glyph">{current.char}</span>
                <span className="letter-display-roman">{current.roman}</span>
              </div>
              <div className="letter-details">
                <div className="detail-row">
                  <span className="detail-label" data-testid="letter-sound">Sound</span>
                  <span className="detail-value">{current.sound}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Group</span>
                  <span className="detail-value">
                    {groupLabels[current.category].marathi} · {current.category}
                  </span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Listen</span>
                  <span className="detail-value"><SpeakButton text={current.char} compact label={`Listen to ${current.char}`} /></span>
                </div>
              </div>
            </div>

            <div className="tip-box">
              <span aria-hidden="true">💡</span>
              <p><strong>Pronunciation tip:</strong> {current.tip}</p>
            </div>

            {mumbaiOn && mumbaiNotes[current.char] && (
              <div className="mumbai-note">
                <span aria-hidden="true">🚆</span>
                <p><strong>Mumbai note:</strong> {mumbaiNotes[current.char]}</p>
              </div>
            )}

            <div className="example-box">
              <h3>Start with these words</h3>
              <div className="example-list">
                {current.examples.map((example) => (
                  <div className="example-item" key={example.word}>
                    <span className="dev example-word">{example.word}</span>
                    <span className="example-meaning">{example.meaning}</span>
                    <SpeakButton text={example.word} compact label={`Listen to ${example.word}`} />
                  </div>
                ))}
              </div>
            </div>

            <div className="practice-actions">
              <button className="button button--ghost" aria-label="Previous letter" onClick={() => move(-1)}>← Previous</button>
              <span className="counter" aria-live="polite">{index + 1} / {letters.length}</span>
              <button className="button button--ghost" aria-label="Next letter" onClick={() => move(1)}>Next →</button>
              <button
                className={`button ${practised.includes(current.id) ? "button--done" : "button--primary"}`}
                onClick={() => onPractise(current.id)}
              >
                {practised.includes(current.id) ? "✓ Practised" : "I practised this"}
              </button>
            </div>
          </section>

          <section className="canvas-card">
            <div className="canvas-card-head">
              <div>
                <h2>Trace {current.char}</h2>
                <p>Draw over the faded letter with a mouse, finger or stylus.</p>
              </div>
              <div className="canvas-tools">
                <button className="mini-button" onClick={() => setGuideVisible((value) => !value)}>
                  {guideVisible ? "Hide guide" : "Show guide"}
                </button>
                <button
                  className="mini-button"
                  onClick={() => setStrokesKey((value) => value + 1)}
                >
                  Clear
                </button>
              </div>
            </div>
            <TracingCanvas key={`${current.id}-${strokesKey}`} glyph={current.char} guideVisible={guideVisible} />
            <p className="canvas-caption">
              <span aria-hidden="true">①</span> Look carefully <span aria-hidden="true">②</span> Trace slowly <span aria-hidden="true">③</span> Try again from memory
            </p>
          </section>
        </div>
      ) : (
        <div className="all-letters" data-testid="letter-grid">
          {groups.map((group) => (
            <section className="letter-group" key={group.key}>
              <div className="group-heading">
                <h2>{groupLabels[group.key].marathi}</h2>
                <span>{groupLabels[group.key].hint}</span>
                {practised.length > 0 && (
                  <span className="group-progress">
                    {group.items.filter((item) => practised.includes(item.id)).length}/{group.items.length} practised
                  </span>
                )}
              </div>
              <div className="letter-grid">
                {group.items.map((letter) => (
                  <button
                    key={letter.id}
                    className={`letter-tile${practised.includes(letter.id) ? " letter-tile--done" : ""}`}
                    onClick={() => {
                      setIndex(letters.findIndex((item) => item.id === letter.id));
                      setMode("practice");
                    }}
                  >
                    <span className="dev letter-tile-glyph">{letter.char}</span>
                    <span className="letter-tile-roman">{letter.roman}</span>
                    {practised.includes(letter.id) && <span className="letter-tile-check" aria-label="practised">✓</span>}
                  </button>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
};

export default Alphabet;
