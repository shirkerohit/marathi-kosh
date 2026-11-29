import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  DEFAULT_HELPER_LANGUAGE,
  isHelperLanguage,
  type HelperLanguage,
} from "../data/i18n";

export type LanguageContextValue = {
  helperLanguage: HelperLanguage;
  setHelperLanguage: (language: HelperLanguage) => void;
};

const STORAGE_KEY = "teach-marathi:helper-language";
const DOCUMENT_LANGUAGE = "mr";

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

function readStoredLanguage(): HelperLanguage {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return isHelperLanguage(stored) ? stored : DEFAULT_HELPER_LANGUAGE;
  } catch {
    // Storage can be unavailable in private browsing; use the default.
    return DEFAULT_HELPER_LANGUAGE;
  }
}

export function LanguageProvider({ children }: { children: React.ReactNode }): React.JSX.Element {
  const [helperLanguage, setHelperLanguage] = useState<HelperLanguage>(readStoredLanguage);

  useEffect(() => {
    // Marathi stays the learning target even when helper copy changes language.
    document.documentElement.lang = DOCUMENT_LANGUAGE;
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, helperLanguage);
    } catch {
      // Private browsing can disable storage; the choice still lives in memory.
    }
  }, [helperLanguage]);

  const value = useMemo<LanguageContextValue>(
    () => ({ helperLanguage, setHelperLanguage }),
    [helperLanguage]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
