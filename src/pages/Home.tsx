import React from "react";
import { history, phrases, quizQuestions, sentences, words } from "../data/content";

type Props = {
  navigate: (page: string) => void;
};

const Home: React.FC<Props> = ({ navigate }) => {
  const paths = [
    { icon: "अ", title: "1. Meet the alphabet", text: "Hear and trace all 11 swar and 33 vyanjan at your own pace.", page: "swar", tone: "saffron" },
    { icon: "आ", title: "2. Collect words", text: "Start with family, food and the things you see every day.", page: "words", tone: "turmeric" },
    { icon: "इ", title: "3. Speak in phrases", text: "Ready-made lines for greetings, travel, shops and help.", page: "phrases", tone: "teal" },
    { icon: "ई", title: "4. Build sentences", text: "See how Marathi puts a sentence together, word by word.", page: "sentences", tone: "indigo" },
    { icon: "उ", title: "5. Check yourself", text: "A short quiz turns what you read into what you remember.", page: "quiz", tone: "rose" },
    { icon: "ऊ", title: "6. Discover the glory", text: "Meet the poets, saints and milestones behind the language.", page: "history", tone: "green" },
  ];

  const mumbai = [
    { emoji: "🚆", title: "Local train", text: "‘लोकल आली का?’ is a question heard on every platform." },
    { emoji: "🍱", title: "Dabbawala", text: "A lunchbox travels across the city, almost always on time." },
    { emoji: "🌊", title: "Marine Drive", text: "The Queen's Necklace, best seen after the monsoon clears." },
    { emoji: "🏛️", title: "Gateway of India", text: "Where the harbour meets the city's old stone stories." },
  ];

  return (
    <div className="page home-page">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">A learner's home for मराठी</p>
          <h1>Your path to Marathi</h1>
          <p className="hero-lead">
            Start from the first letter and grow into real conversations. Listen, trace,
            repeat and remember - no account, no pressure, just steady practice.
          </p>
          <div className="hero-actions">
            <button className="button button--primary" onClick={() => navigate("swar")}>
              Start with अ आ इ ई <span aria-hidden="true">→</span>
            </button>
            <button className="button button--ghost" onClick={() => navigate("quiz")}>
              Take a 12-question quiz
            </button>
            <button className="button button--ghost" onClick={() => navigate("words")}>
              Browse words
            </button>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="rangoli" />
          <span className="hero-glyph hero-glyph--one">म</span>
          <span className="hero-glyph hero-glyph--two">रा</span>
          <span className="hero-glyph hero-glyph--three">ठी</span>
          <div className="hero-art-caption">मराठी · मराठी · मराठी</div>
        </div>
      </section>

      <section className="stats-strip" aria-label="What you will learn">
        <div className="stat"><strong>11 swar</strong><span>vowels to begin with</span></div>
        <div className="stat"><strong>33 vyanjan</strong><span>consonants, grouped by sound</span></div>
        <div className="stat"><strong>{words.length} words</strong><span>everyday vocabulary</span></div>
        <div className="stat"><strong>{phrases.length} phrases</strong><span>real things to say</span></div>
        <div className="stat"><strong>{sentences.length} sentences</strong><span>with word-by-word meaning</span></div>
        <div className="stat"><strong>{quizQuestions.length} quiz items</strong><span>to check your progress</span></div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Step by step</p>
            <h2>Six small steps, one steady journey</h2>
          </div>
          <p className="section-note">Visit them in order, or jump to whatever you need today.</p>
        </div>
        <div className="path-grid">
          {paths.map((path) => (
            <button
              key={path.title}
              className={`path-card path-card--${path.tone}`}
              onClick={() => navigate(path.page)}
            >
              <span className="path-glyph" aria-hidden="true">{path.icon}</span>
              <span className="path-title">{path.title}</span>
              <span className="path-text">{path.text}</span>
              <span className="path-arrow" aria-hidden="true">Open →</span>
            </button>
          ))}
        </div>
      </section>

      <section className="section split-section">
        <div className="feature-panel">
          <p className="eyebrow">Built for beginners</p>
          <h2>Practice that feels like play</h2>
          <div className="feature-list">
            <div className="feature"><span aria-hidden="true">👂</span><div><strong>Listen first</strong><p>Tap the speaker icon to hear a native-style voice where your browser supports it.</p></div></div>
            <div className="feature"><span aria-hidden="true">✍️</span><div><strong>Trace with a finger or mouse</strong><p>A faded letter sits under your strokes, so you can learn its shape by doing.</p></div></div>
            <div className="feature"><span aria-hidden="true">🧩</span><div><strong>Understand the pieces</strong><p>Every sentence is split into words with its job explained in plain English.</p></div></div>
            <div className="feature"><span aria-hidden="true">🌱</span><div><strong>Come back anytime</strong><p>Letters you have practised are remembered in this browser, without any sign-in.</p></div></div>
          </div>
        </div>
        <div className="glory-panel">
          <p className="eyebrow">The glory of Marathi</p>
          <h2>Old roots, living voice</h2>
          <p>
            From Maharashtri Prakrit to the poems of Dnyaneshwar and Tukaram, Marathi has
            carried philosophy, devotion and everyday life for more than a thousand years.
            Today it is spoken by over eight crore people.
          </p>
          <blockquote>"मराठी ही फक्त भाषा नाही, एक सोय आहे - a way of being at home."</blockquote>
          <button className="button button--primary" onClick={() => navigate("history")}>
            Explore the history <span aria-hidden="true">→</span>
          </button>
          <div className="glory-sources">
            {history.slice(0, 3).map((item) => <span key={item.id}>{item.year}</span>)}
          </div>
        </div>
      </section>

      <section className="section mumbai-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">A little Mumbai, respectfully</p>
            <h2>The city as your classroom</h2>
          </div>
          <p className="section-note">Turn on Mumbai notes in the header to see these beside letters too.</p>
        </div>
        <div className="mumbai-grid">
          {mumbai.map((item) => (
            <article className="mumbai-card" key={item.title}>
              <span className="mumbai-emoji" aria-hidden="true">{item.emoji}</span>
              <div><strong>{item.title}</strong><p>{item.text}</p></div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
