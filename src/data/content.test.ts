import {
  vowels,
  consonants,
  words,
  phrases,
  sentences,
  history,
  quizQuestions,
  consonantGroups,
} from "./content";

describe("Marathi learning content", () => {
  test("teaches the full alphabet", () => {
    expect(vowels).toHaveLength(11);
    expect(consonants).toHaveLength(33);
    expect(new Set([...vowels, ...consonants].map((l) => l.id)).size).toBe(44);
    expect(new Set([...vowels, ...consonants].map((l) => l.char)).size).toBe(44);
  });

  test("every letter has usable learning metadata", () => {
    [...vowels, ...consonants].forEach((letter) => {
      expect(letter.char).toBeTruthy();
      expect(letter.roman).toBeTruthy();
      expect(letter.sound).toBeTruthy();
      expect(letter.tip.length).toBeGreaterThan(10);
      expect(letter.examples.length).toBeGreaterThan(0);
      letter.examples.forEach((example) => {
        expect(example.word).toBeTruthy();
        expect(example.meaning).toBeTruthy();
      });
    });
  });

  test("consonants are grouped into the traditional seven vargas", () => {
    expect(Object.keys(consonantGroups)).toHaveLength(7);
    const counts = Object.values(consonantGroups).map((group) => group.length);
    expect(counts).toEqual([5, 5, 5, 5, 5, 4, 4]);
    consonants.forEach((letter) => {
      expect(consonantGroups[letter.category]).toContain(letter.char);
    });
  });

  test("has enough real vocabulary, phrases and sentences", () => {
    expect(words.length).toBeGreaterThanOrEqual(30);
    expect(phrases.length).toBeGreaterThanOrEqual(20);
    expect(sentences.length).toBeGreaterThanOrEqual(10);
    expect(history.length).toBeGreaterThanOrEqual(8);
    expect(quizQuestions.length).toBeGreaterThanOrEqual(10);
  });

  test("translated items are complete and have unique ids", () => {
    const collections: { id: string }[][] = [words, phrases, sentences, history, quizQuestions];
    collections.forEach((items) => {
      expect(new Set(items.map((item) => item.id)).size).toBe(items.length);
    });
    words.forEach((word) => {
      expect(word.word).toBeTruthy();
      expect(word.roman).toBeTruthy();
      expect(word.meaning).toBeTruthy();
      expect(word.category).toBeTruthy();
    });
    phrases.forEach((phrase) => {
      expect(phrase.marathi).toBeTruthy();
      expect(phrase.roman).toBeTruthy();
      expect(phrase.meaning).toBeTruthy();
      expect(phrase.use).toBeTruthy();
    });
    sentences.forEach((sentence) => {
      expect(sentence.parts.length).toBeGreaterThanOrEqual(2);
      expect(sentence.parts.every((part) => part.text && part.role)).toBe(true);
      expect(sentence.meaning).toBeTruthy();
    });
    history.forEach((item) => {
      expect(item.year).toBeTruthy();
      expect(item.source).toBeTruthy();
      expect(item.url).toMatch(/^https:\/\//);
    });
    quizQuestions.forEach((question) => {
      expect(question.options).toHaveLength(4);
      expect(question.options).toContain(question.answer);
      expect(question.hint).toBeTruthy();
    });
  });
});
