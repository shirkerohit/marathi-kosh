import React from "react";
import {
  consonants,
  conversations,
  history,
  mumbaiScenes,
  numberEntries,
  phrases,
  quizQuestions,
  QUIZ_ROUND_SIZE,
  sentences,
  vowels,
  words,
} from "../data/content";
import { useHelper } from "../hooks/useHelper";

type Props = {
  navigate: (page: string) => void;
};

const Home: React.FC<Props> = ({ navigate }) => {
  const { language, getCopyHelper, getMumbaiSceneHelper } = useHelper();
  const paths = [
    { icon: "अ", title: "1. Meet the alphabet", copyKey: "home.step.alphabet", page: "swar", tone: "saffron" },
    { icon: "आ", title: "2. Collect words", copyKey: "home.step.words", page: "words", tone: "turmeric" },
    { icon: "इ", title: "3. Count in detail", copyKey: "home.step.numbers", page: "numbers", tone: "saffron" },
    { icon: "ई", title: "4. Speak in phrases", copyKey: "home.step.phrases", page: "phrases", tone: "teal" },
    { icon: "उ", title: "5. Build sentences", copyKey: "home.step.sentences", page: "sentences", tone: "indigo" },
    { icon: "ऊ", title: "6. Hold a conversation", copyKey: "home.step.conversations", page: "conversations", tone: "teal" },
    { icon: "ए", title: "7. Check yourself", copyKey: "home.step.quiz", page: "quiz", tone: "rose" },
    { icon: "ऐ", title: "8. Discover the glory", copyKey: "home.step.history", page: "history", tone: "green" },
  ];

  return (
    <div className="page home-page">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">A learner's home for मराठी</p>
          <h1>Your path to Marathi</h1>
          <p className="hero-lead" lang={language}>{getCopyHelper("home.lead")}</p>
          <div className="hero-actions">
            <button className="button button--primary" onClick={() => navigate("swar")}>
              Start with अ आ इ ई <span aria-hidden="true">→</span>
            </button>
            <button className="button button--ghost" onClick={() => navigate("quiz")}>
              Take a {QUIZ_ROUND_SIZE}-question quiz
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
        <div className="stat"><strong>{vowels.length} swar</strong><span>vowels to begin with</span></div>
        <div className="stat"><strong>{consonants.length} vyanjan</strong><span>consonants, grouped by sound</span></div>
        <div className="stat"><strong>{words.length} words</strong><span>everyday vocabulary</span></div>
        <div className="stat"><strong>{numberEntries.length} numbers</strong><span>digits to decimals</span></div>
        <div className="stat"><strong>{phrases.length} phrases</strong><span>real things to say</span></div>
        <div className="stat"><strong>{sentences.length} sentences</strong><span>with word-by-word meaning</span></div>
        <div className="stat"><strong>{conversations.length} dialogues</strong><span>two-way conversations to follow</span></div>
        <div className="stat"><strong>{quizQuestions.length} quiz items</strong><span>to check your progress</span></div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Step by step</p>
            <h2>Eight small steps, one steady journey</h2>
          </div>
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
              <span className="path-text" lang={language}>{getCopyHelper(path.copyKey)}</span>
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
            <div className="feature"><span aria-hidden="true">✍️</span><div><strong>Trace with a finger or mouse</strong><p lang={language}>{getCopyHelper("home.feature.letters")}</p></div></div>
            <div className="feature"><span aria-hidden="true">🧩</span><div><strong>Understand the pieces</strong><p lang={language}>{getCopyHelper("home.feature.words")}</p></div></div>
            <div className="feature"><span aria-hidden="true">🌱</span><div><strong>Come back anytime</strong><p lang={language}>{getCopyHelper("home.feature.practise")}</p></div></div>
          </div>
        </div>
        <div className="glory-panel">
          <p className="eyebrow">The glory of Marathi</p>
          <h2>Old roots, living voice</h2>
          <p lang={language}>{getCopyHelper("home.glory.lead")}</p>
          <blockquote lang={language}>{getCopyHelper("home.glory.quote")}</blockquote>
          <button className="button button--primary" onClick={() => navigate("history")}>
            Explore the history <span aria-hidden="true">→</span>
          </button>
          <div className="glory-sources">
            {history.slice(0, 3).map((item) => <span key={item.id}>{item.year}</span>)}
          </div>
        </div>
      </section>

      <section className="section mumbai-section" aria-labelledby="mumbai-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">A little Mumbai, respectfully</p>
            <h2 id="mumbai-heading">The city as your classroom</h2>
            <p className="section-hint">Every scene comes with a Marathi statement you can say today.</p>
          </div>
        </div>
        <div className="mumbai-grid">
          {mumbaiScenes.map((scene) => {
            const helper = getMumbaiSceneHelper(scene.id);
            return (
              <article className="mumbai-card" key={scene.id}>
                <span className="mumbai-emoji" aria-hidden="true">{scene.emoji}</span>
                <div>
                  <strong lang={language}>{helper.title}</strong>
                  <p className="mumbai-phrase dev" lang="mr">{scene.phrase}</p>
                  <p className="mumbai-roman">{scene.roman} <span lang={language}>- {helper.meaning}</span></p>
                  <p lang={language}>{helper.text}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default Home;
