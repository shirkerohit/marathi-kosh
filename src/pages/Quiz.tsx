import React, { useState } from "react";
import { quizQuestions } from "../data/content";

type Props = {
  best: number;
  onBest: (score: number) => void;
};

const Quiz: React.FC<Props> = ({ best, onBest }) => {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const question = quizQuestions[index];
  const isRight = selected === question.answer;

  const check = () => {
    if (!selected || checked) return;
    if (isRight) {
      setScore((value) => value + 1);
    }
    setChecked(true);
  };

  const next = () => {
    if (index === quizQuestions.length - 1) {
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
    setIndex(0);
    setSelected(null);
    setChecked(false);
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    const percent = Math.round((score / quizQuestions.length) * 100);
    return (
      <div className="page quiz-page">
        <div className="quiz-result">
          <span className="quiz-result-emoji" aria-hidden="true">{percent >= 80 ? "🎉" : percent >= 50 ? "👏" : "🌱"}</span>
          <p className="eyebrow">Quiz complete</p>
          <h1>You scored {score} / {quizQuestions.length}</h1>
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
          <p className="page-lead">Twelve small questions. No timer, no judgement - just useful feedback.</p>
        </div>
        <div className="page-badge"><strong>{best}</strong><span>best score saved here</span></div>
      </header>

      <div className="quiz-card">
        <div className="quiz-progress">
          <div className="quiz-progress-bar"><span style={{ width: `${((index + 1) / quizQuestions.length) * 100}%` }} /></div>
          <span>Question {index + 1} / {quizQuestions.length}</span>
        </div>

        <h2>{question.question}</h2>
        <div className="quiz-options" role="group" aria-label="Answer options">
          {question.options.map((option) => (
            <button
              key={option}
              className={`quiz-option${selected === option ? " quiz-option--selected" : ""}${checked && option === question.answer ? " quiz-option--right" : ""}${checked && selected === option && !isRight ? " quiz-option--wrong" : ""}`}
              onClick={() => { if (!checked) setSelected(option); }}
              disabled={checked}
            >
              {option}
            </button>
          ))}
        </div>

        {!checked && (
          <button className="button button--primary quiz-action" onClick={check} disabled={!selected}>
            Check answer
          </button>
        )}

        {checked && (
          <div className={`quiz-feedback ${isRight ? "quiz-feedback--good" : "quiz-feedback--try"}`}>
            <strong>{isRight ? "✓ Correct!" : `Not quite. The answer is ${question.answer}.`}</strong>
            <p>{question.hint}</p>
            <button className="button button--primary quiz-action" onClick={next}>
              {index === quizQuestions.length - 1 ? "See result" : "Next question →"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Quiz;
