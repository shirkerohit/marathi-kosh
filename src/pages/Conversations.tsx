import React, { useMemo, useState } from "react";
import SpeakButton from "../components/SpeakButton";
import { conversations } from "../data/content";
import { useHelper } from "../hooks/useHelper";

const categories = ["All", ...Array.from(new Set(conversations.map((lesson) => lesson.category)))];

const firstLessonFor = (category: string) =>
  conversations.find((lesson) => category === "All" || lesson.category === category) ?? conversations[0];

const Conversations: React.FC = () => {
  const {
    language,
    t,
    categoryLabel,
    getCopyHelper,
    getConversationHelper,
    getConversationLineHelper,
    getConversationTakeawayHelper,
  } = useHelper();
  const [category, setCategory] = useState("All");
  const [lessonId, setLessonId] = useState(conversations[0].id);
  const [lineIndex, setLineIndex] = useState(0);
  const [fullDialogue, setFullDialogue] = useState(false);
  const [showEnglish, setShowEnglish] = useState(true);

  const filtered = useMemo(
    () => conversations.filter((lesson) => category === "All" || lesson.category === category),
    [category],
  );
  const lesson = filtered.find((item) => item.id === lessonId) ?? filtered[0] ?? conversations[0];
  const lessonHelper = getConversationHelper(lesson.id);
  const currentLine = lesson.lines[lineIndex];
  const nextLine = lesson.lines[(lineIndex + 1) % lesson.lines.length];
  const nextLineHelper = getConversationLineHelper(nextLine.id);
  const visibleLines = fullDialogue ? lesson.lines : [currentLine];

  const resetPractice = () => {
    setLineIndex(0);
    setFullDialogue(false);
    setShowEnglish(true);
  };

  const selectCategory = (next: string) => {
    setCategory(next);
    setLessonId(firstLessonFor(next).id);
    resetPractice();
  };

  const selectLesson = (id: string) => {
    setLessonId(id);
    resetPractice();
  };

  const move = (direction: number) => {
    setLineIndex((value) => (value + direction + lesson.lines.length) % lesson.lines.length);
  };

  return (
    <div className="page conversations-page">
      <header className="page-header">
        <div>
          <p className="eyebrow">Talk, listen, repeat</p>
          <h1>Every day conversations <span className="dev">रोजच्या गप्पा</span></h1>
          <p className="page-lead" lang={language}>
            {getCopyHelper("conversations.lead")}
          </p>
        </div>
        <div className="page-badge"><strong>{conversations.length}</strong><span>dialogues to try</span></div>
      </header>

      <div className="filter-bar">
        <div className="chip-row" role="group" aria-label="Conversation situations">
          {categories.map((item) => (
            <button
              key={item}
              className={`chip${category === item ? " chip--active" : ""}`}
              aria-pressed={category === item}
              onClick={() => selectCategory(item)}
            >
              {item === "All" ? item : categoryLabel(item)}
            </button>
          ))}
        </div>
      </div>

      <div className="conversation-layout">
        <section className="conversation-lessons" aria-label="Conversation lessons">
          <h2>Choose a situation</h2>
          <p>Start with greetings, or jump to the place you will use Marathi next.</p>
          <div className="lesson-list">
            {filtered.map((item) => {
              const itemHelper = getConversationHelper(item.id);
              return (
                <button
                  key={item.id}
                  className={`lesson-button${item.id === lesson.id ? " lesson-button--active" : ""}`}
                  aria-label={`${itemHelper.title} - ${categoryLabel(item.category)}`}
                  aria-pressed={item.id === lesson.id}
                  onClick={() => selectLesson(item.id)}
                >
                  <span className="lesson-emoji" aria-hidden="true">
                    {item.id === "greetings" ? "👋" : item.id === "chai" ? "☕" : item.id === "directions" ? "🧭" : item.id === "local-train" ? "🚆" : item.id === "market" ? "🛍️" : item.id === "doctor" ? "🩺" : item.id === "phone" ? "📞" : item.id === "dinner" ? "🍽️" : "📚"}
                  </span>
                  <span className="lesson-button-copy">
                    <strong lang={language}>{itemHelper.title}</strong>
                    <small lang={language}>{itemHelper.situation}</small>
                  </span>
                  <span className="lesson-line-count">{item.lines.length} lines</span>
                </button>
              );
            })}
          </div>
        </section>

        <section className="conversation-workspace" data-testid="guided-conversation" aria-label="Guided conversation">
          <div className="conversation-workspace-head">
            <div>
              <p className="eyebrow" lang={language}>{lessonHelper.category}</p>
              <h2>{lessonHelper.title} <span className="dev">{lesson.marathiTitle}</span></h2>
              <p className="conversation-situation" lang={language}>
                <strong>{t("situation")}</strong> {lessonHelper.situation}
              </p>
            </div>
            <p className="conversation-goal" lang={language}>
              <strong>{t("goal")}</strong> {lessonHelper.goal}
            </p>
          </div>

          <div className="conversation-toolbar" role="group" aria-label="Conversation practice controls">
            <button className="mini-button conversation-prev" aria-label="Previous line" onClick={() => move(-1)}>← Previous</button>
            <span className="builder-counter conversation-step" aria-live="polite">Line {lineIndex + 1} / {lesson.lines.length}</span>
            <button className="mini-button conversation-next" aria-label="Next line" onClick={() => move(1)}>Next →</button>
            <button
              className="mini-button conversation-view"
              aria-label={fullDialogue ? "Show one line at a time" : "Show full dialogue"}
              onClick={() => setFullDialogue((value) => !value)}
            >
              {fullDialogue ? "One line at a time" : "Show full dialogue"}
            </button>
            <button
              className="mini-button conversation-english"
              aria-label={showEnglish ? t("hideTranslation") : t("showTranslation")}
              lang={language}
              onClick={() => setShowEnglish((value) => !value)}
            >
              {showEnglish ? t("hideTranslation") : t("showTranslation")}
            </button>
          </div>

          <div className="dialogue-lines" data-testid="dialogue-lines">
            {visibleLines.map((line) => {
              const lineHelper = getConversationLineHelper(line.id);
              return (
                <article
                  className={`dialogue-line dialogue-line--${line.speaker}${line.id === currentLine.id ? " dialogue-line--current" : ""}`}
                  key={line.id}
                >
                  <div className="dialogue-person">
                    <span aria-hidden="true">{line.speaker === "A" ? "🧑" : "🙋"}</span>
                    <strong lang={language}>{lineHelper.person}</strong>
                  </div>
                  <div className="dialogue-copy">
                    <p className="dialogue-marathi dev" lang="mr">{line.marathi}</p>
                    <p className="dialogue-roman">{line.roman}</p>
                    {showEnglish && <p className="dialogue-meaning" lang={language}>{lineHelper.meaning}</p>}
                    <p className="dialogue-tip" lang={language}><span aria-hidden="true">💡</span> {lineHelper.tip}</p>
                  </div>
                  <div className="dialogue-audio">
                    <SpeakButton text={line.marathi} compact label={`Listen to ${line.marathi}`} />
                  </div>
                </article>
              );
            })}
          </div>

          {!fullDialogue && (
            <div className="dialogue-continue" data-testid="next-line-prompt">
              <div className="dialogue-continue-copy">
                <span className="dialogue-continue-kicker" lang={language}>{t("keepConversationGoing")}</span>
                <strong lang={language}>{t("upNext")} {nextLineHelper.person}</strong>
              </div>
              <button
                className="button button--primary dialogue-continue-button"
                type="button"
                aria-label={t("nextPhrase")}
                lang={language}
                onClick={() => move(1)}
              >
                Next phrase <span aria-hidden="true">→</span>
              </button>
            </div>
          )}

          <p className="dialogue-hint">
            {fullDialogue
              ? "Read both parts aloud. Then return to one line at a time and hide the English."
              : "Say the line out loud before you move on. Repetition is how a dialogue becomes yours."}
          </p>

          <section
            className="takeaway-section"
            data-testid="conversation-takeaways"
            aria-labelledby="takeaway-heading"
          >
            <div className="section-heading">
              <div>
                <p className="eyebrow">Phrase bank</p>
                <h3 id="takeaway-heading" lang={language}>{t("statementsYouCanUse")}</h3>
                <p className="section-hint">
                  These are the everyday lines to start a conversation and keep it going.
                </p>
              </div>
              <span className="takeaway-count">{lesson.takeaways.length} ready-to-say lines</span>
            </div>
            <div className="takeaway-grid">
              {lesson.takeaways.map((phrase, takeawayIndex) => {
                const takeawayHelper = getConversationTakeawayHelper(lesson.id, takeawayIndex);
                return (
                  <article className="takeaway-card" key={phrase.marathi}>
                    <p className="dev takeaway-marathi" lang="mr">{phrase.marathi}</p>
                    <strong lang={language}>{takeawayHelper.meaning}</strong>
                    <p className="takeaway-note" lang={language}>{takeawayHelper.note}</p>
                    <p className="takeaway-use">
                      <strong>{t("useItWhen")}</strong> <span lang={language}>{takeawayHelper.use}</span>
                    </p>
                    <SpeakButton text={phrase.marathi} compact label={`Listen to ${phrase.marathi}`} />
                  </article>
                );
              })}
            </div>
          </section>
        </section>
      </div>
    </div>
  );
};

export default Conversations;
