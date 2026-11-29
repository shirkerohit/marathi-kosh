import React, { useRef, useState } from "react";
import Home from "./pages/Home";
import Alphabet from "./pages/Alphabet";
import Words from "./pages/Words";
import Numbers from "./pages/Numbers";
import Phrases from "./pages/Phrases";
import Sentences from "./pages/Sentences";
import Conversations from "./pages/Conversations";
import History from "./pages/History";
import Quiz from "./pages/Quiz";
import { useProgress } from "./hooks/useProgress";
import { getUiHelper } from "./data/i18n";
import { LanguageProvider, useLanguage } from "./context/LanguageContext";
import { QUIZ_ROUND_SIZE } from "./data/content";
import { siteConfig, sourceIssueUrl } from "./config/site";
import "./App.css";

const navItems = [
  { id: "home", label: "Home", glyph: "🏠", aria: "Home dashboard" },
  { id: "swar", label: "Swar", glyph: "अ", aria: "Swar vowels" },
  { id: "vyanjan", label: "Vyanjan", glyph: "क", aria: "Vyanjan consonants" },
  { id: "words", label: "Words", glyph: "📚", aria: "Words vocabulary" },
  { id: "numbers", label: "Numbers", glyph: "🔢", aria: "Numbers in detail" },
  { id: "phrases", label: "Phrases", glyph: "💬", aria: "Phrases daily use" },
  { id: "sentences", label: "Sentences", glyph: "🧩", aria: "Sentences structure" },
  { id: "conversations", label: "Talk", glyph: "🗣️", aria: "Every day conversations" },
  { id: "quiz", label: "Quiz", glyph: "⭐", aria: "Quick quiz" },
  { id: "history", label: "History", glyph: "📜", aria: "History glory" },
];

const AppShell: React.FC = () => {
  const [page, setPage] = useState("home");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);
  const navToggleRef = useRef<HTMLButtonElement | null>(null);
  const { progress, toggleLetter, toggleFavorite, setQuizBest } = useProgress();
  const { helperLanguage, setHelperLanguage } = useLanguage();

  const closeMobileNav = (returnFocus: boolean) => {
    setMobileNavOpen(false);
    if (returnFocus && navRef.current?.contains(document.activeElement)) {
      navToggleRef.current?.focus();
    }
  };

  const navigate = (id: string) => {
    if (mobileNavOpen) closeMobileNav(true);
    setPage(id);
    try {
      window.scrollTo?.({ top: 0, behavior: "smooth" });
    } catch {
      // Scroll is a nicety; some test environments do not implement it.
    }
  };

  const handleHeaderKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === "Escape" && mobileNavOpen) {
      event.preventDefault();
      closeMobileNav(true);
    }
  };

  return (
    <div
      className={`site-shell${page === "swar" || page === "vyanjan" ? " site-shell--alphabet" : ""}`}
      data-helper-language={helperLanguage}
    >
      <a className="skip-link" href="#main-content">Skip to learning content</a>

      <header className="site-header" onKeyDown={handleHeaderKeyDown}>
        <div className="header-inner">
          <button className="brand" onClick={() => navigate("home")} aria-label="Marathi Kosh home">
            <span className="brand-mark dev" aria-hidden="true">म</span>
            <span className="brand-text">
              <strong>Marathi Kosh</strong>
              <small>मराठी कोश · a learner's home</small>
            </span>
          </button>

          <div
            className="language-toggle"
            role="group"
            aria-label={getUiHelper(helperLanguage, "helperLanguage")}
            data-testid="helper-language-toggle"
          >
            <span className="language-toggle__label">
              {getUiHelper(helperLanguage, "helperLanguage")}
            </span>
            <button
              type="button"
              lang="en"
              title="English"
              data-testid="helper-language-en"
              aria-pressed={helperLanguage === "en"}
              className={`language-toggle__button${helperLanguage === "en" ? " language-toggle__button--active" : ""}`}
              onClick={() => setHelperLanguage("en")}
            >
              En
            </button>
            <button
              type="button"
              lang="hi"
              title="हिंदी"
              data-testid="helper-language-hi"
              aria-pressed={helperLanguage === "hi"}
              className={`language-toggle__button${helperLanguage === "hi" ? " language-toggle__button--active" : ""}`}
              onClick={() => setHelperLanguage("hi")}
            >
              हिं
            </button>
          </div>

          <button
            ref={navToggleRef}
            className="nav-toggle"
            type="button"
            aria-label={mobileNavOpen ? "Close learning pages" : "Open learning pages"}
            aria-expanded={mobileNavOpen}
            aria-controls="main-navigation"
            onClick={() => setMobileNavOpen((value) => !value)}
          >
            <span className="nav-toggle__icon" aria-hidden="true">☰</span>
            <span>{mobileNavOpen ? "Close" : "Pages"}</span>
          </button>

          <nav
            id="main-navigation"
            ref={navRef}
            className={`main-nav${mobileNavOpen ? " main-nav--open" : ""}`}
            aria-label="Main"
          >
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
        </div>
      </header>

      <main id="main-content" className="site-main">
        {page === "home" && <Home navigate={navigate} />}
        {page === "swar" && (
          <Alphabet kind="swar" practised={progress.letters} onTogglePractise={toggleLetter} />
        )}
        {page === "vyanjan" && (
          <Alphabet kind="vyanjan" practised={progress.letters} onTogglePractise={toggleLetter} />
        )}
        {page === "words" && <Words favorites={progress.favorites} onToggleFavorite={toggleFavorite} />}
        {page === "numbers" && <Numbers />}
        {page === "phrases" && <Phrases />}
        {page === "sentences" && <Sentences />}
        {page === "conversations" && <Conversations />}
        {page === "quiz" && <Quiz best={progress.quizBest} onBest={setQuizBest} />}
        {page === "history" && <History />}
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div>
            <span className="dev footer-brand">मराठी कोश</span>
            <p>Practice a little every day. The language will meet you halfway.</p>
            <p className="footer-disclaimer">
              Source data is still being updated. Please validate the linked source before relying on it.
              If you spot a any errors or a detail's mismatch, please {" "}
              <a
                href={sourceIssueUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                raise an issue
              </a>
            </p>
          </div>
          <div className="footer-note">
            <span>{progress.letters.length} letters practised</span>
            <span>{progress.favorites.length} words saved</span>
            <span>Best quiz: {progress.quizBest}/{QUIZ_ROUND_SIZE}</span>
            <span className="footer-credit">
              <span className="dev">निर्माण:</span>{" "}
              <a
                href={siteConfig.authorUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {siteConfig.authorName}
              </a>
              {" · "}
              <a
                href={siteConfig.githubRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {siteConfig.authorTagline}
              </a>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};

const App: React.FC = () => (
  <LanguageProvider>
    <AppShell />
  </LanguageProvider>
);

export default App;
