import React, { useState } from "react";
import Home from "./pages/Home";
import Alphabet from "./pages/Alphabet";
import Words from "./pages/Words";
import Phrases from "./pages/Phrases";
import Sentences from "./pages/Sentences";
import History from "./pages/History";
import Quiz from "./pages/Quiz";
import { useProgress } from "./hooks/useProgress";
import "./App.css";

const navItems = [
  { id: "home", label: "Home", glyph: "🏠", aria: "Home dashboard" },
  { id: "swar", label: "स्वर Swar", glyph: "अ", aria: "Swar vowels" },
  { id: "vyanjan", label: "व्यञ्जन Vyanjan", glyph: "क", aria: "Vyanjan consonants" },
  { id: "words", label: "Words", glyph: "📚", aria: "Words vocabulary" },
  { id: "phrases", label: "Phrases", glyph: "💬", aria: "Phrases daily use" },
  { id: "sentences", label: "Sentences", glyph: "🧩", aria: "Sentences structure" },
  { id: "quiz", label: "Quiz", glyph: "⭐", aria: "Quick quiz" },
  { id: "history", label: "History", glyph: "📜", aria: "History glory" },
];

const App: React.FC = () => {
  const [page, setPage] = useState("home");
  const [mumbaiOn, setMumbaiOn] = useState(false);
  const { progress, markLetter, toggleFavorite, setQuizBest } = useProgress();

  const navigate = (id: string) => {
    setPage(id);
    try {
      window.scrollTo?.({ top: 0, behavior: "smooth" });
    } catch {
      // Scroll is a nicety; some test environments do not implement it.
    }
  };

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to learning content</a>

      <header className="site-header">
        <div className="header-inner">
          <button className="brand" onClick={() => navigate("home")} aria-label="Marathi Kosh home">
            <span className="brand-mark dev" aria-hidden="true">म</span>
            <span className="brand-text">
              <strong>Marathi Kosh</strong>
              <small>मराठी कोश · a learner's home</small>
            </span>
          </button>

          <nav className="main-nav" aria-label="Main">
            {navItems.map((item) => (
              <button
                key={item.id}
                className={`nav-item${page === item.id ? " nav-item--active" : ""}`}
                aria-label={item.aria}
                aria-current={page === item.id ? "page" : undefined}
                onClick={() => navigate(item.id)}
              >
                <span className="nav-glyph" aria-hidden="true">{item.glyph}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </nav>

          <button
            className={`mumbai-toggle${mumbaiOn ? " mumbai-toggle--on" : ""}`}
            aria-label="Mumbai touch"
            aria-pressed={mumbaiOn}
            onClick={() => setMumbaiOn((value) => !value)}
          >
            <span aria-hidden="true">🚆</span> Mumbai {mumbaiOn ? "on" : "off"}
          </button>
        </div>
      </header>

      <main id="main-content" className="site-main">
        {page === "home" && <Home navigate={navigate} />}
        {page === "swar" && (
          <Alphabet kind="swar" mumbaiOn={mumbaiOn} practised={progress.letters} onPractise={markLetter} />
        )}
        {page === "vyanjan" && (
          <Alphabet kind="vyanjan" mumbaiOn={mumbaiOn} practised={progress.letters} onPractise={markLetter} />
        )}
        {page === "words" && <Words favorites={progress.favorites} onToggleFavorite={toggleFavorite} />}
        {page === "phrases" && <Phrases />}
        {page === "sentences" && <Sentences />}
        {page === "quiz" && <Quiz best={progress.quizBest} onBest={setQuizBest} />}
        {page === "history" && <History />}
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div>
            <span className="dev footer-brand">मराठी कोश</span>
            <p>Practice a little every day. The language will meet you halfway.</p>
          </div>
          <div className="footer-note">
            <span>{progress.letters.length} letters practised</span>
            <span>{progress.favorites.length} words saved</span>
            <span>Best quiz: {progress.quizBest}/{12}</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
