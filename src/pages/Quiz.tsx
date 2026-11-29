import React, { useState } from "react";
import { QUIZ_ROUND_SIZE, pickQuizQuestions } from "../data/content";
import { useHelper } from "../hooks/useHelper";

type Props = {
  best: number;
  onBest: (score: number) => void;
};

const Quiz: React.FC<Props> = ({ best, onBest }) => {
  const { language, getCopyHelper, getQuizHelper } = useHelper();
  const [questions, setQuestions] = useState(() => pickQuizQuestions(QUIZ_ROUND_SIZE));
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const question = questions[index];
  const helper = getQuizHelper(question.id);
  const { options, hint, correctOptionIndex } = helper;
  const isRight = selected === correctOptionIndex;

  const check = () => {
    if (selected === null || checked) return;
    if (isRight) {
      setScore((value) => value + 1);
    }
    setChecked(true);
  };

  const next = () => {
    if (index === questions.length - 1) {
      const finalScore = score;
      onBest(finalScore);
      setFinished(true);
      return;
    }
    setIndex((value) => value + 1);
    setSelected(null);
    setChecked(false);
  };

  const restart = () => {
    setQuestions(pickQuizQuestions(QUIZ_ROUND_SIZE));
    setIndex(0);
    setSelected(null);
    setChecked(false);
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    const percent = Math.round((score / questions.length) * 100);
    return (
      <div className="page quiz-page">
        <div className="quiz-result">
          <span className="quiz-result-emoji" aria-hidden="true">{percent >= 80 ? "🎉" : percent >= 50 ? "👏" : "🌱"}</span>
          <p className="eyebrow">Quiz complete</p>
          <h1>You scored {score} / {questions.length}</h1>
          <p>
            {percent >= 80
              ? "Excellent work. You are ready to start speaking in short sentences."
              : percent >= 50
                ? "A solid start. Revisit the alphabet and words, then try again."
                : "Every attempt teaches something. Slow down with the alphabet cards and come back."}
          </p>
          <div className="quiz-result-stats">
            <span>Best so far: <strong>{Math.max(best, score)}</strong></span>
            <span>This round: <strong>{percent}%</strong></span>
          </div>
          <button className="button button--primary" onClick={restart}>Practice again</button>
        </div>
      </div>
    );
  }

  return (
    <div className="page quiz-page">
      <header className="page-header">
        <div>
          <p className="eyebrow">Check what sticks</p>
          <h1>Quick quiz <span className="dev">छोटी चाचणी</span></h1>
          <p className="page-lead" lang={language}>
            {getCopyHelper("quiz.lead")}
          </p>
        </div>
        <div className="page-badge"><strong>{best}</strong><span>best score saved here</span></div>
      </header>

      <div className="quiz-card">
        <div className="quiz-progress">
          <div className="quiz-progress-bar"><span style={{ width: `${((index + 1) / questions.length) * 100}%` }} /></div>
          <span>Question {index + 1} / {questions.length}</span>
        </div>

        <h2 lang={language}>{helper.question}</h2>
        <div className="quiz-options" role="group" aria-label="Answer options">
          {options.map((option, optionIndex) => (
            <button
              key={optionIndex}
              className={`quiz-option${selected === optionIndex ? " quiz-option--selected" : ""}${checked && optionIndex === correctOptionIndex ? " quiz-option--right" : ""}${checked && selected === optionIndex && !isRight ? " quiz-option--wrong" : ""}`}
              onClick={() => { if (!checked) setSelected(optionIndex); }}
              disabled={checked}
              lang={language}
            >
              {option}
            </button>
          ))}
        </div>

        <div className="quiz-action-slot" data-testid="quiz-action-slot" aria-live="polite">
          {!checked && (
            <button className="button button--primary quiz-action" onClick={check} disabled={selected === null}>
              Check answer
            </button>
          )}

          {checked && (
            <div className={`quiz-feedback ${isRight ? "quiz-feedback--good" : "quiz-feedback--try"}`}>
              <strong>
                {isRight ? (
                  "✓ Correct!"
                ) : (
                  <>
                    Not quite. The answer is <span lang={language}>{options[correctOptionIndex]}</span>.
                  </>
                )}
              </strong>
              <p lang={language}>{hint}</p>
              <button className="button button--primary quiz-action" onClick={next}>
                {index === questions.length - 1 ? "See result" : "Next question →"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Quiz;
