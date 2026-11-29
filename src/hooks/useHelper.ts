import {
  categoryLabel,
  getConversationHelper,
  getConversationLineHelper,
  getConversationTakeawayHelper,
  getCopyHelper,
  getDecimalHelper,
  getFactHelper,
  getGroupLabelHelper,
  getHelperPack,
  getHistoryHelper,
  getLegacyPersonHelper,
  getLetterHelper,
  getMumbaiNoteHelper,
  getMumbaiSceneHelper,
  getNumberHelper,
  getNumberSourceHelper,
  getPhraseGotchaHelper,
  getPhraseHelper,
  getQuizHelper,
  getSentenceHelper,
  getUiHelper,
  getWordHelper,
  type HelperLanguage,
  type HelperUiKey,
} from "../data/i18n";
import { useMemo } from "react";
import { useLanguage } from "../context/LanguageContext";

export type UseHelperResult = {
  language: HelperLanguage;
  setLanguage: (language: HelperLanguage) => void;
  t: (key: HelperUiKey) => string;
  getHelperPack: () => ReturnType<typeof getHelperPack>;
  categoryLabel: (category: string) => ReturnType<typeof categoryLabel>;
  getLetterHelper: (id: string) => ReturnType<typeof getLetterHelper>;
  getWordHelper: (id: string) => ReturnType<typeof getWordHelper>;
  getNumberHelper: (id: string) => ReturnType<typeof getNumberHelper>;
  getDecimalHelper: (id: string) => ReturnType<typeof getDecimalHelper>;
  getNumberSourceHelper: (id: string) => ReturnType<typeof getNumberSourceHelper>;
  getPhraseHelper: (id: string) => ReturnType<typeof getPhraseHelper>;
  getPhraseGotchaHelper: (id: string) => ReturnType<typeof getPhraseGotchaHelper>;
  getSentenceHelper: (id: string) => ReturnType<typeof getSentenceHelper>;
  getConversationHelper: (id: string) => ReturnType<typeof getConversationHelper>;
  getConversationLineHelper: (id: string) => ReturnType<typeof getConversationLineHelper>;
  getConversationTakeawayHelper: (
    lessonId: string,
    index: number
  ) => ReturnType<typeof getConversationTakeawayHelper>;
  getHistoryHelper: (id: string) => ReturnType<typeof getHistoryHelper>;
  getFactHelper: (id: string) => ReturnType<typeof getFactHelper>;
  getQuizHelper: (id: string) => ReturnType<typeof getQuizHelper>;
  getMumbaiSceneHelper: (id: string) => ReturnType<typeof getMumbaiSceneHelper>;
  getMumbaiNoteHelper: (letter: string) => ReturnType<typeof getMumbaiNoteHelper>;
  getGroupLabelHelper: (key: string) => ReturnType<typeof getGroupLabelHelper>;
  getLegacyPersonHelper: (id: string) => ReturnType<typeof getLegacyPersonHelper>;
  getCopyHelper: (key: string) => ReturnType<typeof getCopyHelper>;
};

/** Binds the helper-language from context to every helper selector. */
export function useHelper(): UseHelperResult {
  const { helperLanguage, setHelperLanguage } = useLanguage();

  // The context setter is stable; a language change is the only reason to
  // rebuild the bound selectors, so dependent useMemo hooks stay valid.
  return useMemo<UseHelperResult>(
    () => ({
      language: helperLanguage,
      setLanguage: setHelperLanguage,
      t: (key: HelperUiKey) => getUiHelper(helperLanguage, key),
      getHelperPack: () => getHelperPack(helperLanguage),
      categoryLabel: (category: string) => categoryLabel(helperLanguage, category),
      getLetterHelper: (id: string) => getLetterHelper(helperLanguage, id),
      getWordHelper: (id: string) => getWordHelper(helperLanguage, id),
      getNumberHelper: (id: string) => getNumberHelper(helperLanguage, id),
      getDecimalHelper: (id: string) => getDecimalHelper(helperLanguage, id),
      getNumberSourceHelper: (id: string) => getNumberSourceHelper(helperLanguage, id),
      getPhraseHelper: (id: string) => getPhraseHelper(helperLanguage, id),
      getPhraseGotchaHelper: (id: string) => getPhraseGotchaHelper(helperLanguage, id),
      getSentenceHelper: (id: string) => getSentenceHelper(helperLanguage, id),
      getConversationHelper: (id: string) => getConversationHelper(helperLanguage, id),
      getConversationLineHelper: (id: string) => getConversationLineHelper(helperLanguage, id),
      getConversationTakeawayHelper: (lessonId: string, index: number) =>
        getConversationTakeawayHelper(helperLanguage, lessonId, index),
      getHistoryHelper: (id: string) => getHistoryHelper(helperLanguage, id),
      getFactHelper: (id: string) => getFactHelper(helperLanguage, id),
      getQuizHelper: (id: string) => getQuizHelper(helperLanguage, id),
      getMumbaiSceneHelper: (id: string) => getMumbaiSceneHelper(helperLanguage, id),
      getMumbaiNoteHelper: (letter: string) => getMumbaiNoteHelper(helperLanguage, letter),
      getGroupLabelHelper: (key: string) => getGroupLabelHelper(helperLanguage, key),
      getLegacyPersonHelper: (id: string) => getLegacyPersonHelper(helperLanguage, id),
      getCopyHelper: (key: string) => getCopyHelper(helperLanguage, key),
    }),
    [helperLanguage, setHelperLanguage]
  );
}
