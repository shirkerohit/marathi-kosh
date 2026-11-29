import type { HelperUiKey } from "./ui";

export type LetterHelper = {
  sound: string;
  tip: string;
  examples: Array<{ meaning: string }>;
};

export type WordHelper = { meaning: string };

export type NumberHelper = { section: string; meaning: string; note: string };

export type DecimalHelper = { note: string };

export type NumberSourceHelper = { title: string; publisher: string };

export type PhraseHelper = { meaning: string; use: string; category: string };

export type PhraseGotchaHelper = { meaning: string; use: string; why: string };

export type SentenceHelper = { meaning: string; pattern: string; roles: string[] };

export type ConversationHelper = {
  title: string;
  situation: string;
  category: string;
  goal: string;
};

export type ConversationLineHelper = { person: string; meaning: string; tip: string };

export type ConversationTakeawayHelper = { meaning: string; note: string; use: string };

export type HistoryHelper = { title: string; body: string; source: string };

export type FactHelper = { label: string; detail: string; source: string };

export type QuizHelper = {
  question: string;
  options: string[];
  hint: string;
  correctOptionIndex: number;
};

export type MumbaiSceneHelper = { title: string; meaning: string; text: string };

export type GroupLabelHelper = { label: string; hint: string };

export type LegacyPersonHelper = {
  name: string;
  category: string;
  era: string;
  work: string;
  impact: string;
};

export type HelperPack = {
  letters: Record<string, LetterHelper>;
  words: Record<string, WordHelper>;
  numbers: Record<string, NumberHelper>;
  decimals: Record<string, DecimalHelper>;
  numberSources: Record<string, NumberSourceHelper>;
  phrases: Record<string, PhraseHelper>;
  phraseGotchas: Record<string, PhraseGotchaHelper>;
  sentences: Record<string, SentenceHelper>;
  conversationLessons: Record<string, ConversationHelper>;
  conversationLines: Record<string, ConversationLineHelper>;
  conversationTakeaways: Record<string, ConversationTakeawayHelper>;
  history: Record<string, HistoryHelper>;
  facts: Record<string, FactHelper>;
  quiz: Record<string, QuizHelper>;
  mumbaiScenes: Record<string, MumbaiSceneHelper>;
  mumbaiNotes: Record<string, string>;
  groupLabels: Record<string, GroupLabelHelper>;
  legacyPeople: Record<string, LegacyPersonHelper>;
  categories: Record<string, string>;
  copy: Record<string, string>;
  ui: Record<HelperUiKey, string>;
};

// Arrays are replaced wholesale by an overlay; only plain objects are merged key by key.
export type DeepPartial<T> = T extends readonly unknown[] | unknown[]
  ? T
  : T extends object
    ? { [K in keyof T]?: DeepPartial<T[K]> }
    : T;

export type HelperPackOverlay = DeepPartial<HelperPack>;
