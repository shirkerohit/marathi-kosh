import React, { useState } from "react";
import SpeakButton from "../components/SpeakButton";
import { sentences } from "../data/content";
import { useHelper } from "../hooks/useHelper";

const Sentences: React.FC = () => {
  const { language, getCopyHelper, getSentenceHelper } = useHelper();
  const [index, setIndex] = useState(0);
  const [shuffleKey, setShuffleKey] = useState(0);
  const [built, setBuilt] = useState<string[]>([]);
  const [result, setResult] = useState<"idle" | "correct" | "retry">("idle");

  const builderSentence = sentences[index];
  const builderHelper = getSentenceHelper(builderSentence.id);
  const baseOptions = [...builderSentence.parts].reverse();
  const offset = shuffleKey % baseOptions.length;
  const shuffled = [...baseOptions.slice(offset), ...baseOptions.slice(0, offset)];

  const addPart = (text: string) => {
    if (built.includes(text)) return;
    setBuilt((current) => [...current, text]);
    setResult("idle");
  };

  const removePart = (text: string) => {
    setBuilt((current) => current.filter((item) => item !== text));
    setResult("idle");
  };

  const check = () => {
    const expected = builderSentence.parts.map((part) => part.text);
    setResult(built.join("|") === expected.join("|") ? "correct" : "retry");
  };

  const nextSentence = () => {
    setIndex((current) => (current + 1) % sentences.length);
    setShuffleKey(0);
    setBuilt([]);
    setResult("idle");
  };

  const shuffleWords = () => {
    setShuffleKey((current) => current + 1);
    setBuilt([]);
    setResult("idle");
  };

  const reset = () => {
    setBuilt([]);
    setResult("idle");
  };

  return (
    <div className="page sentences-page">
      <header className="page-header">
        <div>
          <p className="eyebrow">From words to thought</p>
          <h1>Sentences <span className="dev">वाक्य रचना</span></h1>
          <p className="page-lead" lang={language}>
            {getCopyHelper("sentences.lead")}
          </p>
        </div>
        <div className="page-badge"><strong>{sentences.length}</strong><span>sentences decoded</span></div>
      </header>

      <section className="builder-card" data-testid="sentence-builder">
        <div className="builder-intro">
          <p className="eyebrow">Try it</p>
          <h2>Build a sentence</h2>
          <p>
            <span className="builder-counter">Sentence {index + 1} / {sentences.length}</span>
            Target: <strong lang={language}>{builderHelper.meaning}</strong>
          </p>
        </div>
        <div className="builder-slots" aria-label="Your sentence">
          {built.length === 0 && <span className="builder-placeholder">Your words appear here…</span>}
          {built.map((text) => (
            <button key={text} className="builder-slot dev" onClick={() => removePart(text)}>{text}</button>
          ))}
        </div>
        <div className="builder-options" role="group" aria-label="Available words">
          {shuffled.map((part) => (
            <button
              key={part.text}
              className="builder-option dev"
              disabled={built.includes(part.text)}
              onClick={() => addPart(part.text)}
            >
              {part.text}
            </button>
          ))}
        </div>
        <div className="builder-footer">
          <button className="button button--primary" onClick={check} disabled={built.length === 0}>Check order</button>
          <button className="button button--ghost" onClick={reset}>Reset</button>
          <button className="button button--ghost" onClick={shuffleWords}>Shuffle words</button>
          <button className="button button--ghost" onClick={nextSentence}>Next sentence</button>
          {result === "correct" && <p className="builder-feedback builder-feedback--good">✓ Perfect! That is natural Marathi word order.</p>}
          {result === "retry" && <p className="builder-feedback builder-feedback--try">Not quite. In Marathi the verb usually comes last.</p>}
        </div>
      </section>

      <div className="sentence-list">
        {sentences.map((sentence, sentenceIndex) => {
          const helper = getSentenceHelper(sentence.id);
          return (
            <article
              className={`sentence-card${sentenceIndex === index ? " sentence-card--active" : ""}`}
              key={sentence.id}
            >
              <div className="sentence-main">
                <div className="sentence-head">
                  <span className="pattern-tag" lang={language}>{helper.pattern}</span>
                  <SpeakButton text={sentence.marathi} compact label={`Listen to ${sentence.marathi}`} />
                </div>
                <h2 className="dev">{sentence.marathi}</h2>
                <p className="sentence-roman">{sentence.roman}</p>
                <p className="sentence-meaning" lang={language}>{helper.meaning}</p>
              </div>
              <div className="sentence-parts">
                <h3>Word by word</h3>
                <div className="part-list">
                  {sentence.parts.map((part, position) => (
                    <div className="part-chip" key={`${part.text}-${position}`}>
                      <span className="dev">{part.text}</span>
                      <small lang={language}>{helper.roles[position]}</small>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};

export default Sentences;
