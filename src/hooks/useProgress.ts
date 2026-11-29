import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "marathi-kosh-progress-v1";

type Progress = {
  letters: string[];
  favorites: string[];
  quizBest: number;
};

const emptyProgress: Progress = { letters: [], favorites: [], quizBest: 0 };

function readProgress(): Progress {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return emptyProgress;
    const parsed = JSON.parse(stored) as Partial<Progress>;
    return {
      letters: Array.isArray(parsed.letters) ? parsed.letters : [],
      favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [],
      quizBest: typeof parsed.quizBest === "number" ? parsed.quizBest : 0,
    };
  } catch {
    return emptyProgress;
  }
}

/** Small local-only progress store. No account, no server, no personal data. */
export function useProgress() {
  const [progress, setProgress] = useState<Progress>(readProgress);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Private browsing can disable storage; progress simply stays in memory.
    }
  }, [progress]);

  const toggleLetter = useCallback((id: string) => {
    setProgress((current) => ({
      ...current,
      letters: current.letters.includes(id)
        ? current.letters.filter((item) => item !== id)
        : [...current.letters, id],
    }));
  }, []);

  const toggleFavorite = useCallback((id: string) => {
    setProgress((current) => ({
      ...current,
      favorites: current.favorites.includes(id)
        ? current.favorites.filter((item) => item !== id)
        : [...current.favorites, id],
    }));
  }, []);

  const setQuizBest = useCallback((score: number) => {
    setProgress((current) =>
      score > current.quizBest ? { ...current, quizBest: score } : current
    );
  }, []);

  return { progress, toggleLetter, toggleFavorite, setQuizBest };
}
