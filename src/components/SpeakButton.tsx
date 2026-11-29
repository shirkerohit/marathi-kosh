import React from "react";
import { useHelper } from "../hooks/useHelper";
import { useSpeech } from "../hooks/useSpeech";

type Props = {
  text: string;
  label?: string;
  compact?: boolean;
};

const SpeakButton: React.FC<Props> = ({ text, label, compact }) => {
  const { language } = useHelper();
  const { speak } = useSpeech();

  return (
    <button
      type="button"
      className={`speak-button${compact ? " speak-button--compact" : ""}`}
      data-helper-language={language}
      onClick={() => speak(text)}
      aria-label={label || `Listen to ${text}`}
      title="Hear the pronunciation"
    >
      <span aria-hidden="true">🔊</span>
      {!compact && <span>Listen</span>}
    </button>
  );
};

export default SpeakButton;
