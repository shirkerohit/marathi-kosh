import {
  conversations,
  decimalPlaces,
  groupLabels,
  history,
  languageFacts,
  legacyPeople,
  mumbaiNotes,
  mumbaiScenes,
  numberEntries,
  numberSources,
  phraseGotchas,
  phrases,
  quizQuestions,
  sentences,
  vowels,
  words,
} from "../content";
import { ENGLISH_HELPER_PACK } from "./en";
import { HINDI_HELPER_PACK_OVERLAY } from "./hi";
import {
  DEFAULT_HELPER_LANGUAGE,
  HELPER_COPY_KEYS,
  HELPER_LANGUAGE_LABELS,
  HELPER_LANGUAGES,
  HELPER_UI_KEYS,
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
  getLetterHelper,
  getLegacyPersonHelper,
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
  isHelperLanguage,
  type HelperPack,
  type HelperUiKey,
} from "./index";

const expectedUiCopy: Partial<Record<HelperUiKey, string>> = {
  pronunciationTip: "Pronunciation tip:",
  inContext: "In context:",
  statementsYouCanUse: "Statements you can use",
  upNext: "Up next:",
  keepConversationGoing: "Keep the conversation going",
  nextPhrase: "Continue to next phrase",
  showTranslation: "Show English",
  hideTranslation: "Hide English",
  useItWhen: "Use it when:",
  openSource: "Open source ↗",
  helperLanguage: "Helper language",
  meaning: "Meaning",
  note: "Note",
  goal: "Goal",
  situation: "Situation",
  role: "Role",
  pattern: "Pattern",
};

const expectedHindiUiCopy: Record<HelperUiKey, string> = {
  meaning: "अर्थ",
  note: "टिप्पणी",
  useItWhen: "कब इस्तेमाल करें:",
  pronunciationTip: "उच्चारण संकेत:",
  inContext: "संदर्भ में:",
  exampleWords: "उदाहरण शब्द",
  goal: "लक्ष्य",
  situation: "परिस्थिति",
  role: "भूमिका",
  pattern: "संरचना",
  openSource: "स्रोत खोलें ↗",
  value: "मान",
  marathiPlace: "मराठी नाम",
  pronunciation: "उच्चारण",
  statementsYouCanUse: "बोली जा सकने वाली बातें",
  upNext: "आगे:",
  keepConversationGoing: "बातचीत आगे बढ़ाएँ",
  nextPhrase: "अगले वाक्यांश पर जाएँ",
  showTranslation: "अनुवाद दिखाएँ",
  hideTranslation: "अनुवाद छुपाएँ",
  source: "स्रोत",
  sources: "स्रोत",
  publisher: "प्रकाशक",
  helperLanguage: "सहायक भाषा",
  english: "अंग्रेज़ी",
  hindi: "हिंदी",
};

const expectedPageCopy: Record<string, string> = {
  "home.lead": "Start from the first letter and grow into real conversations. Listen, trace, repeat and remember - no account, no pressure, just steady practice.",
  "home.step.alphabet": "Hear and trace all 13 swar and 36 vyanjan at your own pace.",
  "home.step.words": "Start with family, food and the things you see every day.",
  "home.step.numbers": "Learn digits, big numbers, fractions and every decimal place.",
  "home.step.phrases": "Ready-made lines for greetings, travel, shops and help.",
  "home.step.sentences": "See how Marathi puts a sentence together, word by word.",
  "home.step.conversations": "Follow short two-way dialogues for cafés, shops, trains and home.",
  "home.step.quiz": "A short quiz turns what you read into what you remember.",
  "home.step.history": "Meet the poets, saints and milestones behind the language.",
  "home.feature.letters": "A faded letter sits under your strokes, so you can learn its shape by doing.",
  "home.feature.words": "Every sentence is split into words with its job explained in plain English.",
  "home.feature.practise": "Letters you have practised are remembered in this browser, without any sign-in.",
  "home.glory.lead": "From the Gathasaptasati to the poems of Dnyaneshwar and Tukaram, Marathi has carried philosophy, devotion and everyday life for around two thousand years. Today it is spoken by over eight crore people.",
  "home.glory.quote": '"मराठी ही फक्त भाषा नाही, एक सोय आहे - a way of being at home."',
  "alphabet.swar.lead": "Thirteen vowels are the heartbeat of Marathi. Listen to each one, then trace it.",
  "alphabet.vyanjan.lead": "Thirty-six consonants - seven traditional vargas plus the conjunct letters क्ष and ज्ञ.",
  "words.lead": "Short, useful words you will hear at home, in a shop and on the street. Search by Marathi, pronunciation or English meaning.",
  "numbers.lead": "Digits, everyday counting, Indian large-number grouping, ordinals, fractions and decimal places - taught in Marathi, with pronunciation and notes on when each form is used.",
  "numbers.decimal.lead": "After the दशांश बिंदू, each digit has a place. The first three have established Marathi names; the fourth is described rather than invented.",
  "numbers.sources.lead": "Core counting follows official primers. Decimal terms and large-number grouping are cross-checked against Marathi and Indian education references.",
  "phrases.lead": "Whole lines you can use today. Each card tells you when to say it, so you learn the situation along with the words.",
  "phrases.gotchas.lead": "Small wording traps that native speakers notice. These are safe defaults, not fixed rules: relationship, region and setting all matter.",
  "sentences.lead": "Marathi usually places the verb at the end: subject → object/place → verb. Every sentence below is broken into its pieces so you can see why it works.",
  "conversations.lead": "Short two-way dialogues for real situations. Follow one line at a time, listen to it, then hide the English and try to remember what comes next.",
  "quiz.lead": "12 small questions picked fresh from a larger bank on every visit. No timer, no judgement - just useful feedback.",
  "history.lead": "A language that carried philosophy to the marketplace, poetry to the village square, and today travels by local train and smartphone alike.",
  "legacy.note": "Our focus is the language. This is a curated list of people who contributed to the Marathi language - its richness, its reach and its glory. It is not a ranking of every famous Marathi person.",
};

describe("helper language packs", () => {
  test("English helper values mirror representative current fields", () => {
    const letter = vowels.find((item) => item.id === "a")!;
    const word = words.find((item) => item.id === "w-chaha")!;
    const number = numberEntries.find((item) => item.id === "n1")!;
    const decimal = decimalPlaces.find((item) => item.id === "dp1")!;
    const source = numberSources.find((item) => item.id === "ns-ciil")!;
    const phrase = phrases.find((item) => item.id === "p-namaste")!;
    const gotcha = phraseGotchas.find((item) => item.id === "g-interjection-are-arre")!;
    const sentence = sentences.find((item) => item.id === "s1")!;
    const lesson = conversations.find((item) => item.id === "greetings")!;
    const line = lesson.lines[0];
    const takeaway = lesson.takeaways[0];
    const event = history.find((item) => item.id === "h12")!;
    const fact = languageFacts.find((item) => item.id === "f1")!;
    const quiz = quizQuestions.find((item) => item.id === "q1")!;
    const scene = mumbaiScenes.find((item) => item.id === "chai")!;
    const person = legacyPeople.find((item) => item.id === "dnyaneshwar")!;

    expect(getLetterHelper("en", letter.id)).toEqual({
      sound: letter.sound,
      tip: letter.tip,
      examples: letter.examples.map((example) => ({ meaning: example.meaning })),
    });
    expect(getWordHelper("en", word.id)).toEqual({ meaning: word.meaning });
    expect(getNumberHelper("en", number.id)).toEqual({
      section: number.section,
      meaning: number.meaning,
      note: number.note,
    });
    expect(getDecimalHelper("en", decimal.id)).toEqual({ note: decimal.note });
    expect(getNumberSourceHelper("en", source.id)).toEqual({
      title: source.title,
      publisher: source.publisher,
    });
    expect(getPhraseHelper("en", phrase.id)).toEqual({
      meaning: phrase.meaning,
      use: phrase.use,
      category: phrase.category,
    });
    expect(getPhraseGotchaHelper("en", gotcha.id)).toEqual({
      meaning: gotcha.meaning,
      use: gotcha.use,
      why: gotcha.why,
    });
    expect(getSentenceHelper("en", sentence.id)).toEqual({
      meaning: sentence.meaning,
      pattern: sentence.pattern,
      roles: sentence.parts.map((part) => part.role),
    });
    expect(getConversationHelper("en", lesson.id)).toEqual({
      title: lesson.title,
      situation: lesson.situation,
      category: lesson.category,
      goal: lesson.goal,
    });
    expect(getConversationLineHelper("en", line.id)).toEqual({
      person: line.person,
      meaning: line.meaning,
      tip: line.tip,
    });
    expect(getConversationTakeawayHelper("en", lesson.id, 0)).toEqual({
      meaning: takeaway.meaning,
      note: takeaway.note,
      use: takeaway.use,
    });
    expect(getHistoryHelper("en", event.id)).toEqual({
      title: event.title,
      body: event.body,
      source: event.source,
    });
    expect(getFactHelper("en", fact.id)).toEqual({
      label: fact.label,
      detail: fact.detail,
      source: fact.source,
    });
    expect(getQuizHelper("en", quiz.id)).toEqual({
      question: quiz.question,
      options: quiz.options,
      hint: quiz.hint,
      correctOptionIndex: quiz.options.indexOf(quiz.answer),
    });
    expect(getMumbaiSceneHelper("en", scene.id)).toEqual({
      title: scene.title,
      meaning: scene.meaning,
      text: scene.text,
    });
    expect(getMumbaiNoteHelper("en", "क")).toBe(mumbaiNotes["क"]);
    expect(getGroupLabelHelper("en", "swar")).toEqual({
      label: groupLabels.swar.english,
      hint: groupLabels.swar.hint,
    });
    expect(getLegacyPersonHelper("en", person.id)).toEqual({
      name: person.name,
      category: person.category,
      era: person.era,
      work: person.work,
      impact: person.impact,
    });
  });

  test("every quiz helper has a valid correct option index", () => {
    quizQuestions.forEach((question) => {
      const helper = getQuizHelper("en", question.id);
      expect(helper.options).toEqual(question.options);
      expect(helper.correctOptionIndex).toBeGreaterThanOrEqual(0);
      expect(helper.options[helper.correctOptionIndex]).toBe(question.answer);
    });
  });

  test("Hindi packs fall back to English for keys without an override", () => {
    const fallbackCopyKey = "test.fallback.copy";
    const fallbackCategory = "TestFallbackCategory";
    const overlay = HINDI_HELPER_PACK_OVERLAY as Record<string, any>;
    const originalWord = overlay.words["w-chaha"];
    const hadCopy = Object.prototype.hasOwnProperty.call(overlay.copy, fallbackCopyKey);
    const originalCopy = overlay.copy[fallbackCopyKey];
    const hadCategory = Object.prototype.hasOwnProperty.call(overlay.categories, fallbackCategory);
    const originalCategory = overlay.categories[fallbackCategory];

    try {
      delete overlay.words["w-chaha"];
      delete overlay.copy[fallbackCopyKey];
      delete overlay.categories[fallbackCategory];
      ENGLISH_HELPER_PACK.copy[fallbackCopyKey] = "English fallback copy";
      ENGLISH_HELPER_PACK.categories[fallbackCategory] = "English fallback category";

      expect(getWordHelper("hi", "w-chaha")).toEqual(getWordHelper("en", "w-chaha"));
      expect(getCopyHelper("hi", fallbackCopyKey)).toBe("English fallback copy");
      expect(categoryLabel("hi", fallbackCategory)).toBe("English fallback category");
    } finally {
      overlay.words["w-chaha"] = originalWord;
      if (hadCopy) overlay.copy[fallbackCopyKey] = originalCopy;
      else delete overlay.copy[fallbackCopyKey];
      if (hadCategory) overlay.categories[fallbackCategory] = originalCategory;
      else delete overlay.categories[fallbackCategory];
      delete ENGLISH_HELPER_PACK.copy[fallbackCopyKey];
      delete ENGLISH_HELPER_PACK.categories[fallbackCategory];
    }
  });

  test("helper language guards and constants accept only supported values", () => {
    expect(HELPER_LANGUAGES).toEqual(["en", "hi"]);
    expect(DEFAULT_HELPER_LANGUAGE).toBe("en");
    expect(HELPER_LANGUAGE_LABELS).toEqual({ en: "English", hi: "हिंदी" });
    expect(isHelperLanguage("en")).toBe(true);
    expect(isHelperLanguage("hi")).toBe(true);
    [undefined, null, "mr", "EN", "english", 1, {}, ["en"]].forEach((value) => {
      expect(isHelperLanguage(value)).toBe(false);
    });
  });

  test("getHelperPack does not mutate the underlying packs", () => {
    const englishBaseline = JSON.stringify(getHelperPack("en"));
    const hindiBaseline = JSON.stringify(getHelperPack("hi"));

    const englishPack = getHelperPack("en");
    englishPack.words["w-chaha"].meaning = "changed";
    englishPack.letters.a.examples.push({ meaning: "changed" });
    englishPack.ui.meaning = "changed";
    englishPack.copy["home.lead"] = "changed";

    const hindiPack = getHelperPack("hi");
    hindiPack.words["w-aai"].meaning = "changed";
    hindiPack.letters.ka.examples.push({ meaning: "changed" });
    hindiPack.ui.role = "changed";
    hindiPack.copy["home.lead"] = "changed";

    expect(JSON.stringify(getHelperPack("en"))).toBe(englishBaseline);
    expect(JSON.stringify(getHelperPack("hi"))).toBe(hindiBaseline);
  });

  test("missing IDs return empty-safe helper data", () => {
    (["en", "hi"] as const).forEach((language) => {
      expect(getLetterHelper(language, "missing")).toEqual({ sound: "", tip: "", examples: [] });
      expect(getWordHelper(language, "missing")).toEqual({ meaning: "" });
      expect(getNumberHelper(language, "missing")).toEqual({ section: "", meaning: "", note: "" });
      expect(getDecimalHelper(language, "missing")).toEqual({ note: "" });
      expect(getNumberSourceHelper(language, "missing")).toEqual({ title: "", publisher: "" });
      expect(getPhraseHelper(language, "missing")).toEqual({ meaning: "", use: "", category: "" });
      expect(getPhraseGotchaHelper(language, "missing")).toEqual({ meaning: "", use: "", why: "" });
      expect(getSentenceHelper(language, "missing")).toEqual({
        meaning: "",
        pattern: "",
        roles: [],
      });
      expect(getConversationHelper(language, "missing")).toEqual({
        title: "",
        situation: "",
        category: "",
        goal: "",
      });
      expect(getConversationLineHelper(language, "missing")).toEqual({
        person: "",
        meaning: "",
        tip: "",
      });
      expect(getConversationTakeawayHelper(language, "missing", 0)).toEqual({
        meaning: "",
        note: "",
        use: "",
      });
      expect(getHistoryHelper(language, "missing")).toEqual({ title: "", body: "", source: "" });
      expect(getFactHelper(language, "missing")).toEqual({ label: "", detail: "", source: "" });
      expect(getQuizHelper(language, "missing")).toEqual({
        question: "",
        options: [],
        hint: "",
        correctOptionIndex: -1,
      });
      expect(getMumbaiSceneHelper(language, "missing")).toEqual({
        title: "",
        meaning: "",
        text: "",
      });
      expect(getMumbaiNoteHelper(language, "missing")).toBe("");
      expect(getGroupLabelHelper(language, "missing")).toEqual({ label: "", hint: "" });
      expect(getLegacyPersonHelper(language, "missing")).toEqual({
        name: "",
        category: "",
        era: "",
        work: "",
        impact: "",
      });
      expect(getCopyHelper(language, "missing.copy")).toBe("");
    });
  });

  test("all helper UI keys are present in both language packs", () => {
    expect(HELPER_UI_KEYS.length).toBeGreaterThanOrEqual(25);
    (["en", "hi"] as const).forEach((language) => {
      const pack = getHelperPack(language);
      HELPER_UI_KEYS.forEach((key) => {
        expect(typeof pack.ui[key]).toBe("string");
        expect(pack.ui[key].length).toBeGreaterThan(0);
        expect(getUiHelper(language, key)).toBe(pack.ui[key]);
      });
    });
  });

  test("English UI helper preserves the existing visible strings", () => {
    Object.entries(expectedUiCopy).forEach(([key, value]) => {
      expect(getUiHelper("en", key as HelperUiKey)).toBe(value);
    });
  });

  test("Hindi UI helper uses the agreed Hindi labels", () => {
    (Object.keys(expectedHindiUiCopy) as HelperUiKey[]).forEach((key) => {
      expect(getUiHelper("hi", key)).toBe(expectedHindiUiCopy[key]);
    });
  });

  test("all helper copy keys are present in both packs", () => {
    expect([...HELPER_COPY_KEYS].sort()).toEqual(Object.keys(expectedPageCopy).sort());
    (["en", "hi"] as const).forEach((language) => {
      const pack = getHelperPack(language);
      HELPER_COPY_KEYS.forEach((key) => {
        expect(typeof pack.copy[key]).toBe("string");
        expect(pack.copy[key].length).toBeGreaterThan(0);
        expect(getCopyHelper(language, key)).toBe(pack.copy[key]);
      });
    });
    Object.entries(expectedPageCopy).forEach(([key, value]) => {
      expect(getCopyHelper("en", key)).toBe(value);
    });
  });

  test("English category labels are the identity for every known category", () => {
    const known = new Set([
      ...words.map((word) => word.category),
      ...phrases.map((phrase) => phrase.category),
      ...phraseGotchas.map((gotcha) => gotcha.tag),
      ...conversations.map((lesson) => lesson.category),
      ...legacyPeople.map((person) => person.category),
    ]);
    expect(known.size).toBeGreaterThan(0);
    expect(Object.keys(getHelperPack("en").categories).sort()).toEqual(Array.from(known).sort());
    known.forEach((category) => {
      expect(categoryLabel("en", category)).toBe(category);
    });
  });

  test("Hindi quiz options are unique and key answers map clearly", () => {
    const hindiPack = getHelperPack("hi");

    Object.entries(hindiPack.quiz).forEach(([id, quiz]) => {
      expect(new Set(quiz.options).size).toBe(quiz.options.length);
    });

    [
      { id: "q25", index: 0, value: "हम" },
      { id: "q26", index: 2, value: "आने वाला कल" },
      { id: "q53", index: 0, value: "आज" },
    ].forEach(({ id, index, value }) => {
      expect(hindiPack.quiz[id].correctOptionIndex).toBe(index);
      expect(hindiPack.quiz[id].options[index]).toBe(value);
    });
  });

  test("Hindi phrase gotchas translate helper text without translating Marathi", () => {
    const gotcha = phraseGotchas.find((item) => item.id === "g-interjection-are-arre")!;
    const helper = getPhraseGotchaHelper("hi", gotcha.id);

    expect(helper.meaning).toMatch(/अरे/);
    expect(helper.use).toMatch(/दोस्तों/);
    expect(helper.why).toMatch(/बड़ों|अजनबियों/);
  });

  test("Hindi numbers translate the added cardinals and anchors", () => {
    expect(getNumberHelper("hi", "n22")).toEqual({
      section: "मूल संख्याएँ",
      meaning: "बाइस",
      note: "२ + २०, इकाई पहले",
    });
    expect(getNumberHelper("hi", "n99").meaning).toBe("निन्यानबे");
    expect(getNumberHelper("hi", "n101").meaning).toBe("एक सौ एक");
    expect(getNumberHelper("hi", "n10000")).toEqual({
      section: "बड़ी संख्याएँ",
      meaning: "दस हज़ार",
      note: "लाख से पहले का नामित चरण",
    });
  });

  test("Hindi legacy helpers focus on language work and drop retired profiles", () => {
    const molesworth = getLegacyPersonHelper("hi", "james-thomas-molesworth");
    expect(molesworth.work).toMatch(/शब्दकोश/);
    expect(molesworth.impact).toMatch(/मराठी/);

    const bloch = getLegacyPersonHelper("hi", "jules-bloch");
    expect(bloch.work).toMatch(/मराठी/);
    expect(bloch.impact).toMatch(/भाषा/);

    expect(getLegacyPersonHelper("hi", "william-carey")).toEqual({
      name: "",
      category: "",
      era: "",
      work: "",
      impact: "",
    });
  });

  test("Hindi helper pack covers every English key and array shape", () => {
    const englishPack = getHelperPack("en");
    const hindiPack = getHelperPack("hi");
    const expectMatchingShape = (englishValue: unknown, hindiValue: unknown, path: string): void => {
      if (typeof englishValue === "string") {
        expect(typeof hindiValue).toBe("string");
        expect((hindiValue as string).length).toBeGreaterThan(0);
        return;
      }
      if (typeof englishValue === "number") {
        expect(hindiValue).toBe(englishValue);
        return;
      }
      if (Array.isArray(englishValue)) {
        expect(Array.isArray(hindiValue)).toBe(true);
        expect((hindiValue as unknown[]).length).toBe(englishValue.length);
        englishValue.forEach((item, index) => {
          expectMatchingShape(item, (hindiValue as unknown[])[index], `${path}[${index}]`);
        });
        return;
      }
      if (englishValue && typeof englishValue === "object") {
        expect(hindiValue && typeof hindiValue === "object" && !Array.isArray(hindiValue)).toBe(true);
        const englishKeys = Object.keys(englishValue).sort();
        const hindiKeys = Object.keys(hindiValue as Record<string, unknown>).sort();
        expect(hindiKeys).toEqual(englishKeys);
        englishKeys.forEach((key) => {
          expectMatchingShape(
            (englishValue as Record<string, unknown>)[key],
            (hindiValue as Record<string, unknown>)[key],
            `${path}.${key}`,
          );
        });
        return;
      }
      expect(hindiValue).toBe(englishValue);
    };

    expectMatchingShape(englishPack, hindiPack, "helperPack");

    (Object.keys(englishPack) as Array<keyof HelperPack>).forEach((section) => {
      expect(Object.keys(hindiPack[section]).sort()).toEqual(Object.keys(englishPack[section]).sort());
    });
    Object.keys(englishPack.quiz).forEach((id) => {
      expect(hindiPack.quiz[id].correctOptionIndex).toBe(englishPack.quiz[id].correctOptionIndex);
    });
    Object.keys(englishPack.categories).forEach((category) => {
      expect(categoryLabel("hi", category).length).toBeGreaterThan(0);
    });
    HELPER_UI_KEYS.forEach((key) => {
      expect(hindiPack.ui[key].length).toBeGreaterThan(0);
    });
    HELPER_COPY_KEYS.forEach((key) => {
      expect(hindiPack.copy[key].length).toBeGreaterThan(0);
    });
  });
});
