import { useCallback, useEffect, useState } from "react";

/**
 * Thin wrapper around the browser Speech Synthesis API.
 * Speech is a bonus: when a browser has no Marathi voice (or no API at all)
 * the rest of the app keeps working without errors.
 */
export function useSpeech() {
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    setSupported(typeof window !== "undefined" && "speechSynthesis" in window);
  }, []);

  const speak = useCallback((text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      const voices = window.speechSynthesis.getVoices();
      const preferred =
        voices.find((voice) => voice.lang.toLowerCase().startsWith("mr")) ||
        voices.find((voice) => voice.lang.toLowerCase().startsWith("hi"));
      if (preferred) utterance.voice = preferred;
      utterance.lang = preferred?.lang || "mr-IN";
      utterance.rate = 0.8;
      window.speechSynthesis.speak(utterance);
    } catch {
      // Audio support is optional; never break the lesson because of it.
    }
  }, []);

  return { speak, supported };
}
