import type {
  ConversationHelper,
  ConversationLineHelper,
  ConversationTakeawayHelper,
  DecimalHelper,
  FactHelper,
  GroupLabelHelper,
  HelperPack,
  HistoryHelper,
  LegacyPersonHelper,
  LetterHelper,
  MumbaiSceneHelper,
  NumberHelper,
  NumberSourceHelper,
  PhraseGotchaHelper,
  PhraseHelper,
  QuizHelper,
  SentenceHelper,
  WordHelper,
} from "./types";
import { ENGLISH_HELPER_PACK } from "./en";
import { HINDI_HELPER_PACK_OVERLAY } from "./hi";
import type { HelperUiKey } from "./ui";

export type HelperLanguage = "en" | "hi";

export const HELPER_LANGUAGES: readonly HelperLanguage[] = ["en", "hi"];
export const DEFAULT_HELPER_LANGUAGE: HelperLanguage = "en";
export const HELPER_LANGUAGE_LABELS: Record<HelperLanguage, string> = {
  en: "English",
  hi: "हिंदी",
};

export type {
  HelperPack,
  LetterHelper,
  WordHelper,
  NumberHelper,
  DecimalHelper,
  NumberSourceHelper,
  PhraseHelper,
  PhraseGotchaHelper,
  SentenceHelper,
  ConversationHelper,
  ConversationLineHelper,
  ConversationTakeawayHelper,
  HistoryHelper,
  FactHelper,
  QuizHelper,
  MumbaiSceneHelper,
  GroupLabelHelper,
  LegacyPersonHelper,
} from "./types";
export { HELPER_UI_KEYS, type HelperUiKey } from "./ui";
export { HELPER_COPY_KEYS } from "./en";

export function isHelperLanguage(value: unknown): value is HelperLanguage {
  return typeof value === "string" && (HELPER_LANGUAGES as readonly string[]).includes(value);
}

type SectionKey = keyof HelperPack;
type UnknownRecord = Record<string, unknown>;

const isRecord = (value: unknown): value is UnknownRecord =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const cloneValue = <T>(value: T): T => {
  if (Array.isArray(value)) {
    return value.map((item) => cloneValue(item)) as unknown as T;
  }
  if (isRecord(value)) {
    const result: UnknownRecord = {};
    Object.keys(value).forEach((key) => {
      result[key] = cloneValue(value[key]);
    });
    return result as unknown as T;
  }
  return value;
};

const mergeValue = (base: unknown, override: unknown): unknown => {
  if (override === undefined) {
    return cloneValue(base);
  }
  if (isRecord(base) && isRecord(override)) {
    const result = cloneValue(base) as UnknownRecord;
    Object.keys(override).forEach((key) => {
      result[key] = mergeValue(base[key], override[key]);
    });
    return result;
  }
  return cloneValue(override);
};

const overlay = HINDI_HELPER_PACK_OVERLAY as unknown as UnknownRecord;

const englishSection = (section: SectionKey): UnknownRecord =>
  ENGLISH_HELPER_PACK[section] as unknown as UnknownRecord;

const overlaySection = (section: SectionKey): UnknownRecord | undefined => {
  const value = overlay[section];
  return isRecord(value) ? value : undefined;
};

const mergedValue = (section: SectionKey, key: string, useOverlay: boolean): unknown => {
  const base = englishSection(section)[key];
  if (!useOverlay) {
    return cloneValue(base);
  }
  const sectionOverlay = overlaySection(section);
  return mergeValue(base, sectionOverlay ? sectionOverlay[key] : undefined);
};

const sectionKeys = (section: SectionKey, useOverlay: boolean): string[] => {
  const baseKeys = Object.keys(englishSection(section));
  if (!useOverlay) {
    return baseKeys;
  }
  const sectionOverlay = overlaySection(section);
  if (!sectionOverlay) {
    return baseKeys;
  }
  return Array.from(new Set(baseKeys.concat(Object.keys(sectionOverlay))));
};

// Cached merged views. They are live over the English source so late English fallback keys are
// visible, while every value read through a view is cloned and every write is ignored.
const createSectionView = (section: SectionKey, useOverlay: boolean): UnknownRecord => {
  const target: UnknownRecord = {};
  return new Proxy(target, {
    get: (_target, property) => {
      if (typeof property !== "string" || property === "toJSON") {
        return Reflect.get(target, property);
      }
      return mergedValue(section, property, useOverlay);
    },
    has: (_target, property) =>
      typeof property === "string" && sectionKeys(section, useOverlay).indexOf(property) !== -1,
    ownKeys: () => sectionKeys(section, useOverlay),
    getOwnPropertyDescriptor: (_target, property) => {
      if (typeof property !== "string") {
        return undefined;
      }
      if (sectionKeys(section, useOverlay).indexOf(property) === -1) {
        return undefined;
      }
      return {
        value: mergedValue(section, property, useOverlay),
        enumerable: true,
        configurable: true,
        writable: false,
      };
    },
    set: () => true,
    deleteProperty: () => true,
    defineProperty: () => true,
    getPrototypeOf: () => Object.prototype,
  });
};

const createPackView = (useOverlay: boolean): HelperPack => {
  const view = {} as HelperPack;
  (Object.keys(ENGLISH_HELPER_PACK) as SectionKey[]).forEach((section) => {
    const sectionView = createSectionView(section, useOverlay);
    Object.defineProperty(view, section, {
      enumerable: true,
      configurable: false,
      get: () => sectionView,
      set: () => undefined,
    });
  });
  return Object.freeze(view) as unknown as HelperPack;
};

const cachedPacks: Record<HelperLanguage, HelperPack> = {
  en: createPackView(false),
  hi: createPackView(true),
};

export function getHelperPack(language: HelperLanguage): HelperPack {
  return cachedPacks[language] ?? cachedPacks.en;
}

const readCached = <T>(
  language: HelperLanguage,
  section: SectionKey,
  key: string,
): T | undefined => {
  const sectionView = cachedPacks[language][section] as unknown as Record<string, T | undefined>;
  return cloneValue(sectionView[key]);
};

export function getUiHelper(language: HelperLanguage, key: HelperUiKey): string {
  return readCached<string>(language, "ui", key) ?? "";
}

export function categoryLabel(language: HelperLanguage, category: string): string {
  return readCached<string>(language, "categories", category) ?? category;
}

const emptyLetter = (): LetterHelper => ({ sound: "", tip: "", examples: [] });
const emptyWord = (): WordHelper => ({ meaning: "" });
const emptyNumber = (): NumberHelper => ({ section: "", meaning: "", note: "" });
const emptyDecimal = (): DecimalHelper => ({ note: "" });
const emptyNumberSource = (): NumberSourceHelper => ({ title: "", publisher: "" });
const emptyPhrase = (): PhraseHelper => ({ meaning: "", use: "", category: "" });
const emptyPhraseGotcha = (): PhraseGotchaHelper => ({ meaning: "", use: "", why: "" });
const emptySentence = (): SentenceHelper => ({ meaning: "", pattern: "", roles: [] });
const emptyConversation = (): ConversationHelper => ({
  title: "",
  situation: "",
  category: "",
  goal: "",
});
const emptyConversationLine = (): ConversationLineHelper => ({ person: "", meaning: "", tip: "" });
const emptyConversationTakeaway = (): ConversationTakeawayHelper => ({
  meaning: "",
  note: "",
  use: "",
});
const emptyHistory = (): HistoryHelper => ({ title: "", body: "", source: "" });
const emptyFact = (): FactHelper => ({ label: "", detail: "", source: "" });
const emptyQuiz = (): QuizHelper => ({
  question: "",
  options: [],
  hint: "",
  correctOptionIndex: -1,
});
const emptyMumbaiScene = (): MumbaiSceneHelper => ({ title: "", meaning: "", text: "" });
const emptyGroupLabel = (): GroupLabelHelper => ({ label: "", hint: "" });
const emptyLegacyPerson = (): LegacyPersonHelper => ({
  name: "",
  category: "",
  era: "",
  work: "",
  impact: "",
});

export function getLetterHelper(language: HelperLanguage, id: string): LetterHelper {
  return readCached<LetterHelper>(language, "letters", id) ?? emptyLetter();
}

export function getWordHelper(language: HelperLanguage, id: string): WordHelper {
  return readCached<WordHelper>(language, "words", id) ?? emptyWord();
}

export function getNumberHelper(language: HelperLanguage, id: string): NumberHelper {
  return readCached<NumberHelper>(language, "numbers", id) ?? emptyNumber();
}

export function getDecimalHelper(language: HelperLanguage, id: string): DecimalHelper {
  return readCached<DecimalHelper>(language, "decimals", id) ?? emptyDecimal();
}

export function getNumberSourceHelper(language: HelperLanguage, id: string): NumberSourceHelper {
  return readCached<NumberSourceHelper>(language, "numberSources", id) ?? emptyNumberSource();
}

export function getPhraseHelper(language: HelperLanguage, id: string): PhraseHelper {
  return readCached<PhraseHelper>(language, "phrases", id) ?? emptyPhrase();
}

export function getPhraseGotchaHelper(language: HelperLanguage, id: string): PhraseGotchaHelper {
  return readCached<PhraseGotchaHelper>(language, "phraseGotchas", id) ?? emptyPhraseGotcha();
}

export function getSentenceHelper(language: HelperLanguage, id: string): SentenceHelper {
  return readCached<SentenceHelper>(language, "sentences", id) ?? emptySentence();
}

export function getConversationHelper(language: HelperLanguage, id: string): ConversationHelper {
  return readCached<ConversationHelper>(language, "conversationLessons", id) ?? emptyConversation();
}

export function getConversationLineHelper(
  language: HelperLanguage,
  id: string,
): ConversationLineHelper {
  return readCached<ConversationLineHelper>(language, "conversationLines", id) ?? emptyConversationLine();
}

export function getConversationTakeawayHelper(
  language: HelperLanguage,
  lessonId: string,
  index: number,
): ConversationTakeawayHelper {
  return readCached<ConversationTakeawayHelper>(
    language,
    "conversationTakeaways",
    `${lessonId}:${index}`,
  ) ?? emptyConversationTakeaway();
}

export function getHistoryHelper(language: HelperLanguage, id: string): HistoryHelper {
  return readCached<HistoryHelper>(language, "history", id) ?? emptyHistory();
}

export function getFactHelper(language: HelperLanguage, id: string): FactHelper {
  return readCached<FactHelper>(language, "facts", id) ?? emptyFact();
}

export function getQuizHelper(language: HelperLanguage, id: string): QuizHelper {
  return readCached<QuizHelper>(language, "quiz", id) ?? emptyQuiz();
}

export function getMumbaiSceneHelper(language: HelperLanguage, id: string): MumbaiSceneHelper {
  return readCached<MumbaiSceneHelper>(language, "mumbaiScenes", id) ?? emptyMumbaiScene();
}

export function getMumbaiNoteHelper(language: HelperLanguage, letter: string): string {
  return readCached<string>(language, "mumbaiNotes", letter) ?? "";
}

export function getGroupLabelHelper(language: HelperLanguage, key: string): GroupLabelHelper {
  return readCached<GroupLabelHelper>(language, "groupLabels", key) ?? emptyGroupLabel();
}

export function getLegacyPersonHelper(language: HelperLanguage, id: string): LegacyPersonHelper {
  return readCached<LegacyPersonHelper>(language, "legacyPeople", id) ?? emptyLegacyPerson();
}

export function getCopyHelper(language: HelperLanguage, key: string): string {
  return readCached<string>(language, "copy", key) ?? "";
}
