import React, { useState } from "react";
import SpeakButton from "../components/SpeakButton";
import { sentences } from "../data/content";

const builderSentence = sentences[0];
const shuffled = [...builderSentence.parts].reverse();

const Sentences: React.FC = () => {
  const [built, setBuilt] = useState<string[]>([]);
  const [result, setResult] = useState<"idle" | "correct" | "retry">("idle");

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

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <p className="eyebrow">From words to thought</p>
          <h1>Sentences <span className="dev">वाक्य रचना</span></h1>
          <p className="page-lead">
            Marathi usually places the verb at the end: <strong>subject → object/place → verb</strong>.
            Every sentence below is broken into its pieces so you can see why it works.
          </p>
        </div>
        <div className="page-badge"><strong>{sentences.length}</strong><span>sentences decoded</span></div>
      </header>

      <section className="builder-card">
        <div className="builder-intro">
          <p className="eyebrow">Try it</p>
          <h2>Build a sentence</h2>
          <p>Tap the pieces in the right order. Target: <strong>{builderSentence.meaning}</strong></p>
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
          <button className="button button--ghost" onClick={() => { setBuilt([]); setResult("idle"); }}>Reset</button>
          {result === "correct" && <p className="builder-feedback builder-feedback--good">✓ Perfect! That is natural Marathi word order.</p>}
          {result === "retry" && <p className="builder-feedback builder-feedback--try">Not quite. In Marathi the verb usually comes last.</p>}
        </div>
      </section>

      <div className="sentence-list">
        {sentences.map((sentence) => (
          <article className="sentence-card" key={sentence.id}>
            <div className="sentence-main">
              <div className="sentence-head">
                <span className="pattern-tag">{sentence.pattern}</span>
                <SpeakButton text={sentence.marathi} compact label={`Listen to ${sentence.marathi}`} />
              </div>
              <h2 className="dev">{sentence.marathi}</h2>
              <p className="sentence-roman">{sentence.roman}</p>
              <p className="sentence-meaning">{sentence.meaning}</p>
            </div>
            <div className="sentence-parts">
              <h3>Word by word</h3>
              <div className="part-list">
                {sentence.parts.map((part, position) => (
                  <div className="part-chip" key={`${part.text}-${position}`}>
                    <span className="dev">{part.text}</span>
                    <small>{part.role}</small>
                  </div>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Sentences;
