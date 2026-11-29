import {
  consonants,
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
import type { HelperPack } from "./types";
import { ENGLISH_UI_HELPER } from "./ui";

export const ENGLISH_HELPER_COPY: Record<string, string> = {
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

export const HELPER_COPY_KEYS: readonly string[] = Object.freeze(Object.keys(ENGLISH_HELPER_COPY));

const toRecord = <T, V>(
  items: readonly T[],
  keyOf: (item: T) => string,
  valueOf: (item: T) => V,
): Record<string, V> =>
  items.reduce<Record<string, V>>((record, item) => {
    record[keyOf(item)] = valueOf(item);
    return record;
  }, {});

const knownCategories = Array.from(
  new Set([
    ...words.map((word) => word.category),
    ...phrases.map((phrase) => phrase.category),
    ...phraseGotchas.map((gotcha) => gotcha.tag),
    ...conversations.map((lesson) => lesson.category),
    ...legacyPeople.map((person) => person.category),
  ]),
);

export const ENGLISH_HELPER_PACK: HelperPack = {
  letters: toRecord([...vowels, ...consonants], (letter) => letter.id, (letter) => ({
    sound: letter.sound,
    tip: letter.tip,
    examples: letter.examples.map((example) => ({ meaning: example.meaning })),
  })),
  words: toRecord(words, (word) => word.id, (word) => ({ meaning: word.meaning })),
  numbers: toRecord(numberEntries, (entry) => entry.id, (entry) => ({
    section: entry.section,
    meaning: entry.meaning,
    note: entry.note,
  })),
  decimals: toRecord(decimalPlaces, (place) => place.id, (place) => ({ note: place.note })),
  numberSources: toRecord(numberSources, (source) => source.id, (source) => ({
    title: source.title,
    publisher: source.publisher,
  })),
  phrases: toRecord(phrases, (phrase) => phrase.id, (phrase) => ({
    meaning: phrase.meaning,
    use: phrase.use,
    category: phrase.category,
  })),
  phraseGotchas: toRecord(phraseGotchas, (gotcha) => gotcha.id, (gotcha) => ({
    meaning: gotcha.meaning,
    use: gotcha.use,
    why: gotcha.why,
  })),
  sentences: toRecord(sentences, (sentence) => sentence.id, (sentence) => ({
    meaning: sentence.meaning,
    pattern: sentence.pattern,
    roles: sentence.parts.map((part) => part.role),
  })),
  conversationLessons: toRecord(conversations, (lesson) => lesson.id, (lesson) => ({
    title: lesson.title,
    situation: lesson.situation,
    category: lesson.category,
    goal: lesson.goal,
  })),
  conversationLines: conversations.reduce<
    Record<string, HelperPack["conversationLines"][string]>
  >((record, lesson) => {
    lesson.lines.forEach((line) => {
      record[line.id] = { person: line.person, meaning: line.meaning, tip: line.tip };
    });
    return record;
  }, {}),
  conversationTakeaways: conversations.reduce<
    Record<string, HelperPack["conversationTakeaways"][string]>
  >((record, lesson) => {
    lesson.takeaways.forEach((takeaway, index) => {
      record[`${lesson.id}:${index}`] = {
        meaning: takeaway.meaning,
        note: takeaway.note,
        use: takeaway.use,
      };
    });
    return record;
  }, {}),
  history: toRecord(history, (item) => item.id, (item) => ({
    title: item.title,
    body: item.body,
    source: item.source,
  })),
  facts: toRecord(languageFacts, (fact) => fact.id, (fact) => ({
    label: fact.label,
    detail: fact.detail,
    source: fact.source,
  })),
  quiz: toRecord(quizQuestions, (question) => question.id, (question) => ({
    question: question.question,
    options: [...question.options],
    hint: question.hint,
    correctOptionIndex: question.options.indexOf(question.answer),
  })),
  mumbaiScenes: toRecord(mumbaiScenes, (scene) => scene.id, (scene) => ({
    title: scene.title,
    meaning: scene.meaning,
    text: scene.text,
  })),
  mumbaiNotes: { ...mumbaiNotes },
  groupLabels: toRecord(Object.keys(groupLabels), (key) => key, (key) => ({
    label: groupLabels[key].english,
    hint: groupLabels[key].hint,
  })),
  legacyPeople: toRecord(legacyPeople, (person) => person.id, (person) => ({
    name: person.name,
    category: person.category,
    era: person.era,
    work: person.work,
    impact: person.impact,
  })),
  categories: toRecord(knownCategories, (category) => category, (category) => category),
  copy: { ...ENGLISH_HELPER_COPY },
  ui: { ...ENGLISH_UI_HELPER },
};
