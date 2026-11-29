import {
  vowels,
  consonants,
  words,
  phrases,
  phraseGotchas,
  sentences,
  conversations,
  history,
  quizQuestions,
  QUIZ_ROUND_SIZE,
  pickQuizQuestions,
  consonantGroups,
  languageFacts,
  mumbaiNotes,
  mumbaiScenes,
  legacyPeople,
  numberEntries,
  decimalPlaces,
  numberSources,
} from "./content";
import { getQuizHelper } from "./i18n";

describe("Marathi learning content", () => {
  test("teaches the full alphabet", () => {
    expect(vowels).toHaveLength(13);
    expect(consonants).toHaveLength(36);
    expect(new Set([...vowels, ...consonants].map((l) => l.id)).size).toBe(49);
    expect(new Set([...vowels, ...consonants].map((l) => l.char)).size).toBe(49);
    expect(vowels.map((letter) => letter.char)).toContain("ऋ");
    expect(vowels.map((letter) => letter.char)).toContain("अः");
    expect(consonants.map((letter) => letter.char)).toContain("ळ");
    expect(consonants.map((letter) => letter.char)).toContain("क्ष");
    expect(consonants.map((letter) => letter.char)).toContain("ज्ञ");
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

  test("consonants are grouped into seven vargas plus conjunct letters", () => {
    expect(Object.keys(consonantGroups)).toHaveLength(8);
    const counts = Object.values(consonantGroups).map((group) => group.length);
    expect(counts).toEqual([5, 5, 5, 5, 5, 5, 4, 2]);
    consonants.forEach((letter) => {
      expect(consonantGroups[letter.category]).toContain(letter.char);
    });
  });

  test("has enough real vocabulary, phrases and sentences", () => {
    expect(words.length).toBeGreaterThanOrEqual(80);
    expect(phrases.length).toBeGreaterThanOrEqual(50);
    expect(sentences.length).toBeGreaterThanOrEqual(60);
    expect(history.length).toBeGreaterThanOrEqual(8);
    expect(quizQuestions.length).toBeGreaterThanOrEqual(50);
  });

  test("phrase gotchas are curated, sourced and learner-facing", () => {
    expect(phraseGotchas.length).toBeGreaterThanOrEqual(8);
    expect(phraseGotchas.length).toBeLessThanOrEqual(12);
    expect(new Set(phraseGotchas.map((item) => item.id)).size).toBe(phraseGotchas.length);

    phraseGotchas.forEach((item) => {
      expect(item.marathi).toMatch(/[\u0900-\u097F]/);
      expect(item.roman).toBeTruthy();
      expect(item.tag).toBeTruthy();
      expect(item.meaning).toBeTruthy();
      expect(item.use).toBeTruthy();
      expect(item.why).toBeTruthy();
      expect(item.sourceUrl).toMatch(/^https:\/\//);
    });

    const ids = phraseGotchas.map((item) => item.id);
    [
      "g-address-register",
      "g-inclusive-apan",
      "g-interjection-are-arre",
      "g-speaker-gender-verb",
      "g-listener-gender-question",
    ].forEach((id) => expect(ids).toContain(id));

    const areGotcha = phraseGotchas.find((item) => item.id === "g-interjection-are-arre");
    expect(areGotcha?.marathi).toContain("अरे");
    expect(areGotcha?.use).toMatch(/close friends/i);
    expect(areGotcha?.why).toMatch(/rough|dismissive/i);
  });

  test("everyday words cover address terms, foods and body parts", () => {
    expect(words.length).toBeGreaterThanOrEqual(130);

    const inCategory = (category: string) => words.filter((word) => word.category === category);
    expect(inCategory("Family").length).toBeGreaterThanOrEqual(22);
    expect(inCategory("Food & drink").length).toBeGreaterThanOrEqual(30);
    expect(inCategory("Numbers")).toHaveLength(0);
    expect(inCategory("Body").length).toBeGreaterThanOrEqual(18);

    const meanings = words.map((word) => word.meaning);
    expect(meanings).toEqual(expect.arrayContaining([
      "aunt, father's brother's wife",
      "maternal uncle",
      "mother-in-law",
      "yogurt",
      "fish",
      "stomach",
      "knee",
    ]));
  });

  test("numbers data teaches digits, Indian grouping and decimal places", () => {
    expect(numberEntries.length).toBeGreaterThanOrEqual(50);
    expect(new Set(numberEntries.map((entry) => entry.id)).size).toBe(numberEntries.length);

    const sections = new Set(numberEntries.map((entry) => entry.section));
    ["Digits", "Cardinals", "Big numbers", "Ordinals", "Fractions", "Decimals"].forEach((section) => {
      expect(sections.has(section)).toBe(true);
    });

    const byNumeral = (numeral: string) => numberEntries.find((entry) => entry.numeral === numeral);
    expect(byNumeral("०")?.marathi).toBe("शून्य");
    expect(byNumeral("९")?.marathi).toBe("नऊ");
    expect(byNumeral("१,००,०००")?.marathi).toBe("एक लाख");
    expect(byNumeral("१,००,००,०००")?.marathi).toBe("एक कोटी");
    expect(byNumeral("८.५")?.marathi).toBe("आठ पूर्णांक पाच दशांश");
    expect(byNumeral("१,०००,०००")?.note).toMatch(/international/i);
    expect(numberEntries.some((entry) => entry.note.includes("दशांश बिंदू"))).toBe(true);

    expect(decimalPlaces.map((place) => place.marathi)).toEqual(expect.arrayContaining([
      "दशांश",
      "शतांश",
      "सहस्रांश",
      "चौथा दशमलव स्थान",
    ]));
    expect(decimalPlaces.some((place) => place.marathi === "दशलक्षांश")).toBe(false);
    expect(decimalPlaces.some((place) => place.note.includes("no verified common Marathi name"))).toBe(true);

    expect(numberSources.length).toBeGreaterThanOrEqual(4);
    numberSources.forEach((source) => expect(source.url).toMatch(/^https:\/\//));
    expect(numberSources.some((source) => source.url.includes("ciil.gov.in"))).toBe(true);
    expect(numberSources.some((source) => source.url.includes("ncert.nic.in"))).toBe(true);
  });

  test("numbers cover every cardinal from zero to one hundred with useful anchors", () => {
    const devanagari = (value: number): string =>
      String(value).replace(/\d/g, (digit) => String.fromCharCode(0x0966 + Number(digit)));
    const cardinals = new Set(
      numberEntries
        .filter((entry) => entry.section === "Digits" || entry.section === "Cardinals")
        .map((entry) => entry.numeral),
    );

    expect(numberEntries.length).toBeGreaterThanOrEqual(130);
    for (let value = 0; value <= 100; value += 1) {
      expect(cardinals.has(devanagari(value))).toBe(true);
    }

    const byId = (id: string) => numberEntries.find((entry) => entry.id === id);
    expect(byId("n22")?.marathi).toBe("बावीस");
    expect(byId("n49")?.marathi).toBe("एकोणपन्नास");
    expect(byId("n99")?.marathi).toBe("नव्याण्णव");
    expect(byId("n101")?.marathi).toBe("एकशे एक");
    expect(byId("n110")?.marathi).toBe("एकशे दहा");
    expect(byId("n500")?.marathi).toBe("पाचशे");
    expect(byId("n10000")?.section).toBe("Big numbers");

    expect(numberSources.map((source) => source.id)).toEqual(expect.arrayContaining([
      "ns-maharashtra-g2",
      "ns-wiktionary-mr-numbers",
      "ns-langpractice-numbers",
      "ns-mrwiki-sankhya",
    ]));
  });

  test("every vocabulary word has a usable example sentence", () => {
    expect(words.length).toBeGreaterThan(0);
    words.forEach((word) => {
      expect(word.example).toBeTruthy();
      expect(word.example).toMatch(/[.!?]$/);
      expect(word.example).toContain(word.word);
    });
    expect(words.find((word) => word.id === "w-chaha")?.example).toBe("मला चहा हवा.");
  });

  test("quiz rounds draw unique random samples from the full question bank", () => {
    expect(QUIZ_ROUND_SIZE).toBe(12);
    expect(quizQuestions.length).toBeGreaterThan(QUIZ_ROUND_SIZE);

    const first = pickQuizQuestions(QUIZ_ROUND_SIZE, quizQuestions, () => 0);
    const second = pickQuizQuestions(QUIZ_ROUND_SIZE, quizQuestions, () => 0.5);
    expect(first).toHaveLength(12);
    expect(new Set(first.map((question) => question.id)).size).toBe(12);
    expect(first.map((question) => question.id)).not.toEqual(second.map((question) => question.id));
    expect(first.every((question) => quizQuestions.includes(question))).toBe(true);
  });

  test("quick-glance history facts are numeric and sourced", () => {
    expect(languageFacts.length).toBeGreaterThanOrEqual(6);
    expect(new Set(languageFacts.map((fact) => fact.id)).size).toBe(languageFacts.length);
    languageFacts.forEach((fact) => {
      expect(fact.value).toMatch(/\d/);
      expect(fact.label).toBeTruthy();
      expect(fact.detail).toBeTruthy();
      expect(fact.source).toBeTruthy();
      expect(fact.url).toMatch(/^https:\/\//);
    });
  });

  test("history records the classical language milestone and deep antiquity", () => {
    const classical = history.find((item) => /classical language/i.test(item.title));
    expect(classical).toBeDefined();
    expect(classical?.year).toMatch(/2024/);
    expect(classical?.url).toMatch(/^https:\/\/(www\.pmindia\.gov\.in|www\.pib\.gov\.in|culture\.gov\.in)/);

    const roots = history.find((item) => /Prakrit|antiquity|roots/i.test(item.title));
    expect(roots).toBeDefined();
    expect(roots?.url).toMatch(/^https:\/\/(www\.pib\.gov\.in|www\.pmindia\.gov\.in)/);

    const factValues = languageFacts.map((fact) => fact.value);
    expect(factValues).toContain("2024");
    expect(factValues).toContain("739 CE");
    expect(factValues).toContain("83M+");
    expect(factValues).toContain("110M+");
    expect(factValues.some((value) => value.includes("2,500"))).toBe(true);

    const natives = languageFacts.find((fact) => fact.value === "83M+");
    expect(natives?.source).toMatch(/Census of India/i);
    expect(natives?.url).toMatch(/censusindia\.gov\.in/);

    const classicalCount = languageFacts.find((fact) => fact.value === "11");
    expect(classicalCount?.detail).toMatch(/one of five languages added in 2024/i);
    expect(classicalCount?.detail).not.toMatch(/ten earlier languages/i);

    const literature = languageFacts.find((fact) => /years of literature/i.test(fact.label));
    expect(literature?.value).toBe("2000+");
    expect(literature?.detail).toMatch(/Gathasaptasati/i);
    expect(literature?.url).toMatch(/pib\.gov\.in/);

    const backgrounder = history.find((item) => item.year === "2025");
    expect(backgrounder?.url).toMatch(/pib\.gov\.in/);
    expect(backgrounder?.body).toMatch(/110 million/i);
  });

  test("history milestones use careful, consistent dates and order", () => {
    const years = history.map((item) => item.year);
    expect(years.indexOf("1913 / 1932")).toBeLessThan(years.indexOf("1950"));
    expect(years.indexOf("1950")).toBeLessThan(years.indexOf("1966"));
    expect(years.indexOf("1966")).toBeLessThan(years.indexOf("2011 census"));

    const attestation = history.find((item) => item.year === "739 CE");
    expect(attestation?.title).toMatch(/probable/i);

    const shravanabelagola = history.find((item) => item.year === "981 CE");
    expect(shravanabelagola?.body).toMatch(/one of the earliest/i);

    const modi = history.find((item) => /Modi script/i.test(item.title));
    expect(modi?.year).toMatch(/13th/);
  });

  test("conversation lessons teach real two-way exchanges", () => {
    expect(conversations.length).toBeGreaterThanOrEqual(8);
    expect(new Set(conversations.map((lesson) => lesson.id)).size).toBe(conversations.length);

    conversations.forEach((lesson) => {
      expect(lesson.title).toBeTruthy();
      expect(lesson.marathiTitle).toMatch(/[\u0900-\u097F]/);
      expect(lesson.situation).toBeTruthy();
      expect(lesson.category).toBeTruthy();
      expect(lesson.goal).toBeTruthy();
      expect(lesson.lines.length).toBeGreaterThanOrEqual(4);
      expect(new Set(lesson.lines.map((line) => line.id)).size).toBe(lesson.lines.length);
      expect(new Set(lesson.lines.map((line) => line.speaker)).size).toBe(2);

      lesson.lines.forEach((line) => {
        expect(line.speaker).toBeTruthy();
        expect(line.person).toBeTruthy();
        expect(line.marathi).toMatch(/[\u0900-\u097F]/);
        expect(line.roman).toBeTruthy();
        expect(line.meaning).toBeTruthy();
        expect(line.tip.length).toBeGreaterThan(8);
      });

      expect(lesson.takeaways.length).toBeGreaterThanOrEqual(6);
      expect(new Set(lesson.takeaways.map((phrase) => phrase.marathi)).size).toBe(
        lesson.takeaways.length,
      );
      lesson.takeaways.forEach((phrase) => {
        expect(phrase.marathi).toMatch(/[\u0900-\u097F]/);
        expect(phrase.meaning).toBeTruthy();
        expect(phrase.note).toBeTruthy();
        expect(phrase.use.length).toBeGreaterThan(8);
      });

      const dialogueLines = lesson.lines.map((line) => line.marathi);
      const reusableFromDialogue = lesson.takeaways.filter((phrase) =>
        dialogueLines.includes(phrase.marathi),
      );
      expect(reusableFromDialogue.length).toBeGreaterThanOrEqual(4);
    });

    expect(conversations.reduce((total, lesson) => total + lesson.takeaways.length, 0)).toBeGreaterThanOrEqual(50);

    const greeting = conversations.find((lesson) => lesson.id === "greetings");
    expect(greeting?.lines[0].marathi).toContain("नमस्कार");
    const chai = conversations.find((lesson) => lesson.id === "chai");
    expect(chai?.lines.some((line) => line.marathi.includes("कटिंग चहा"))).toBe(true);
  });

  test("conversation examples use natural spoken Marathi", () => {
    const spokenLines = conversations.flatMap((lesson) => [
      ...lesson.lines.map((line) => line.marathi),
      ...lesson.takeaways.map((phrase) => phrase.marathi),
    ]);

    expect(spokenLines).toContain("किती साखर घालू?");
    expect(spokenLines).toContain("पाच मिनिटं चालावं लागेल.");
    expect(spokenLines).toContain("मला जागा मिळेल का?");
    expect(spokenLines).toContain("थोडं स्वस्त द्या.");
    expect(spokenLines.some((line) => line.includes("गरम पाणी द्या"))).toBe(false);
    expect(spokenLines.some((line) => line.includes("चालण्यावर"))).toBe(false);
    expect(spokenLines.some((line) => line.includes("थोडे स्वस्त"))).toBe(false);
  });

  test("pure-Marathi audit fixes avoid unlabelled loans and grammar errors", () => {
    const wordBy = (id: string) => words.find((word) => word.id === id);
    const phraseBy = (id: string) => phrases.find((phrase) => phrase.id === id);
    const sentenceBy = (id: string) => sentences.find((sentence) => sentence.id === id);

    expect(words.some((word) => word.word === "अंकल" || word.word === "आंटी")).toBe(false);
    expect(words.map((word) => word.word)).toEqual(expect.arrayContaining(["मासी", "आत्या"]));

    const spokenContent = [
      ...phrases.map((phrase) => phrase.marathi),
      ...sentences.map((sentence) => sentence.marathi),
      ...conversations.flatMap((lesson) => [
        lesson.marathiTitle,
        ...lesson.lines.map((line) => line.marathi),
        ...lesson.takeaways.map((takeaway) => takeaway.marathi),
      ]),
      ...mumbaiScenes.map((scene) => scene.phrase),
    ];

    ["चाय", "स्टेशन", "ट्रेन लेट", "शिकतेय", "थोडे थांबा", "बरे आहात", "नाश्ता", "ऑफिस", "नंबर", "कॉल", "ट्रॅफिक", "किती लांब आहे?"].forEach((form) => {
      expect(spokenContent.some((line) => line.includes(form))).toBe(false);
    });

    expect(spokenContent).toEqual(expect.arrayContaining([
      "एक कटिंग चहा द्या, काका.",
      "चहा तयार आहे.",
      "माफ करा, रेल्वे स्थानक कुठे आहे?",
      "मेट्रो स्थानक कुठे आहे?",
      "तू मराठी शिकतेस का?",
      "थोडं थांबा",
      "तुम्ही ठीक आहात का?",
      "आई न्याहारी करते.",
      "मी बसने कार्यालयाला जातो.",
      "तुमचा फोन क्रमांक काय आहे?",
      "मी तुम्हाला फोन करेन.",
      "रस्त्यावर खूप वाहतूक आहे.",
      "किती दूर आहे?",
    ]));

    expect(wordBy("w-kaka")?.meaning).toMatch(/father's brother/i);
    expect(wordBy("w3-chicken")?.word).toBe("कोंबडी");
    expect(wordBy("w3-face")?.word).toBe("मुख");
    expect(wordBy("w2-table")?.meaning).toMatch(/English loan/i);
    expect(wordBy("w2-fon")?.meaning).toMatch(/English loan/i);
    expect(wordBy("w2-pen")?.meaning).toMatch(/English loan/i);
    expect(wordBy("w2-bil")?.meaning).toMatch(/English loan/i);
    expect(wordBy("w2-bus")?.meaning).toMatch(/unavoidable modern borrowing/i);
    expect(wordBy("w2-kagad")?.roman).toBe("kāgad");
    expect(wordBy("w2-rat")?.roman).toBe("rāt");
    expect(wordBy("w2-tond")?.roman).toBe("toṇḍ");
    expect(wordBy("w2-pay")?.roman).toBe("pāy");
    expect(wordBy("w2-kan")?.roman).toBe("kān");

    expect(wordBy("w2-kha")?.meaning).toMatch(/command/i);
    expect(wordBy("w2-kara")?.meaning).toMatch(/command/i);

    expect(sentenceBy("s7")?.roman).toBe("muḷaṃ maidānāvar kheḷatāt");
    expect(sentenceBy("s43")?.roman).toBe("āmhi sthānakvar pohoclo");
    [
      "s1", "s14", "s15", "s16", "s18", "s19", "s21", "s23", "s24", "s28", "s41", "s59",
    ].forEach((id) => {
      expect(sentenceBy(id)?.meaning).toMatch(/male speaker/i);
    });

    expect(phraseBy("p2-doctor")?.meaning).toBe("Call a doctor");
    expect(
      conversations.find((lesson) => lesson.id === "market")?.lines.map((line) => line.speaker),
    ).toEqual(["A", "B", "A", "B", "A", "B"]);

    const factBy = (id: string) => languageFacts.find((fact) => fact.id === id);
    expect(factBy("f4")?.label).toMatch(/34 consonants/i);
    expect(factBy("f4")?.detail).toMatch(/2 conjuncts/i);
    expect(factBy("f2")?.detail).toMatch(/Maharashtri Prakrit/i);
    expect(factBy("f9")?.detail).toMatch(/antecedents/i);

    const alphabetExamples = [...vowels, ...consonants].flatMap((letter) => letter.examples);
    ["अक्कल", "इमारत", "इशारा", "ईंट", "रंग", "बाग", "रस्ता", "हवा"].forEach((word) => {
      expect(alphabetExamples.some((example) => example.word === word)).toBe(false);
    });

    expect(mumbaiNotes["ट"]).toMatch(/गाडी उशीरा आहे/);
    expect(legacyPeople.some((person) => (person.work ?? "").includes("अणि"))).toBe(false);
  });

  test("Mumbai classroom scenes include usable everyday statements", () => {
    expect(mumbaiScenes.length).toBeGreaterThanOrEqual(12);
    expect(new Set(mumbaiScenes.map((scene) => scene.id)).size).toBe(mumbaiScenes.length);

    mumbaiScenes.forEach((scene) => {
      expect(scene.title).toBeTruthy();
      expect(scene.phrase).toMatch(/[\u0900-\u097F]/);
      expect(scene.roman).toBeTruthy();
      expect(scene.meaning).toBeTruthy();
      expect(scene.text.length).toBeGreaterThan(20);
    });

    const statements = mumbaiScenes.map((scene) => scene.phrase);
    expect(statements).toContain("बस कधी येईल?");
    expect(statements).toContain("मेट्रो स्थानक कुठे आहे?");
    expect(statements).toContain("थोडं स्वस्त द्या.");
    expect(statements).toContain("कृपया देयक द्या.");
    expect(statements).toContain("मला समजले नाही.");
    expect(statements).toContain("पुन्हा भेटू.");
  });

  test("Mumbai moments are everyday cultural scenes for every letter", () => {
    expect(Object.keys(mumbaiNotes)).toHaveLength(49);
    [...vowels, ...consonants].forEach((letter) => {
      expect(mumbaiNotes[letter.char]).toBeTruthy();
    });
    expect(mumbaiNotes["क"]).toMatch(/auto-rickshaw/i);
    expect(mumbaiNotes["ड"]).toMatch(/dabbawala/i);
    expect(mumbaiNotes["म"]).toMatch(/traffic policeman/i);
  });

  test("ङ, ञ and ज्ञ use Wikipedia's transliteration and IPA", () => {
    const nga = consonants.find((letter) => letter.char === "ङ");
    const nya = consonants.find((letter) => letter.char === "ञ");
    const gnya = consonants.find((letter) => letter.char === "ज्ञ");

    expect(nga?.sound).toMatch(/^‘ṅa’/);
    expect(nga?.sound).toContain("/ŋə/");
    expect(nya?.sound).toMatch(/^‘ña’/);
    expect(nya?.sound).toContain("/ɲə/");
    expect(gnya?.sound).toMatch(/^‘jña’/);
    expect(gnya?.sound).toContain("/dɲə/");

    [nga, nya, gnya].forEach((letter) => {
      expect(letter).toBeDefined();
      expect(letter).not.toHaveProperty("listenText");
      letter?.examples.forEach((example) => {
        expect(letter.sound).not.toContain(example.word);
      });
    });
  });

  test("ञ is taught with the Marathi sound and its own examples", () => {
    const nya = consonants.find((letter) => letter.char === "ञ");
    expect(nya?.roman).toBe("ña");
    expect(nya?.sound).toContain("/ɲə/");
    expect(nya?.tip).toMatch(/dnya|gya/i);
    expect(nya?.tip).toMatch(/rare on its own/i);
    expect(nya?.examples.map((example) => example.word)).toEqual(["विज्ञान", "प्रज्ञा"]);
  });

  test("city classroom scenes each teach a Marathi phrase", () => {
    expect(mumbaiScenes.length).toBeGreaterThanOrEqual(6);
    expect(new Set(mumbaiScenes.map((scene) => scene.id)).size).toBe(mumbaiScenes.length);
    mumbaiScenes.forEach((scene) => {
      expect(scene.emoji).toBeTruthy();
      expect(scene.title).toBeTruthy();
      expect(scene.phrase).toMatch(/[\u0900-\u097F]/);
      expect(scene.roman).toBeTruthy();
      expect(scene.meaning).toBeTruthy();
      expect(scene.text).toBeTruthy();
    });
    const dabbawala = mumbaiScenes.find((scene) => /dabbawala/i.test(scene.title));
    expect(dabbawala?.phrase).toContain("डब्बा");
    const chai = mumbaiScenes.find((scene) => /chai/i.test(scene.title));
    expect(chai?.phrase).toMatch(/[\u0900-\u097F]/);
  });

  test("legacy figures are curated for direct language impact and cited to trusted sources", () => {
    expect(legacyPeople.length).toBeGreaterThanOrEqual(75);
    expect(legacyPeople.length).toBeLessThanOrEqual(90);
    expect(new Set(legacyPeople.map((person) => person.id)).size).toBe(legacyPeople.length);
    legacyPeople.forEach((person) => {
      expect(person.name).toBeTruthy();
      expect(person.marathi).toMatch(/[\u0900-\u097F]/);
      expect(person.category).toBeTruthy();
      expect(person.era).toBeTruthy();
      expect(person.work).toBeTruthy();
      expect(person.impact).toBeTruthy();
      expect(person.sources.length).toBeGreaterThan(0);
      person.sources.forEach((source) => {
        expect(source.title).toBeTruthy();
        expect(source.publisher).toBeTruthy();
        expect(source.url).toMatch(/^https:\/\//);
      });
    });

    const ids = legacyPeople.map((person) => person.id);
    [
      "ahilyabai-holkar", "ranade", "phalke", "dhondo-keshav-karve",
      "anandi-gopal-joshi", "ramabai-ranade", "ramkrishna-gopal-bhandarkar",
      "pandurang-vaman-kane", "shahu-maharaj", "bhaurao-patil", "bal-gandharva",
      "vijaya-mehta", "baburao-painter", "v-shantaram", "vishnupant-pagnis",
      "durga-khote", "lata-mangeshkar", "asha-bhosle", "bhimsen-joshi",
      "kishori-amonkar", "vasantrao-deshpande", "jitendra-abhisheki",
      "jadunath-sarkar", "vaman-shivaram-apte", "shanta-apte", "hansa-wadkar",
      "sudhir-phadke", "s-n-ratanjankar", "william-carey", "narayan-vaman-tilak",
    ].forEach((id) => expect(ids).not.toContain(id));

    [
      "shivaji", "jyotirao-phule", "savitribai-phule", "tarabai-shinde",
      "pandita-ramabai", "tilak", "sane-guruji", "ambedkar", "samarth-ramdas",
      "vishwanath-kashinath-rajwade", "govind-sakharam-sardesai",
      "narayan-meghaji-lokhande", "savarkar", "james-thomas-molesworth",
      "jules-bloch", "n-g-kalelkar", "irawati-karve", "franklin-c-southworth",
      "s-n-pendse", "laxman-gaikwad", "gauri-deshpande",
    ].forEach((id) => expect(ids).toContain(id));

    const byId = (id: string) => legacyPeople.find((person) => person.id === id);
    [
      "shivaji", "jyotirao-phule", "savitribai-phule", "tarabai-shinde",
      "pandita-ramabai", "tilak", "sane-guruji", "ambedkar", "samarth-ramdas",
      "vishwanath-kashinath-rajwade", "govind-sakharam-sardesai",
      "narayan-meghaji-lokhande", "savarkar", "james-thomas-molesworth",
      "jules-bloch", "n-g-kalelkar", "irawati-karve", "franklin-c-southworth",
      "s-n-pendse", "laxman-gaikwad", "gauri-deshpande",
    ].forEach((id) => {
      const person = byId(id)!;
      expect(`${person.work} ${person.impact}`).toMatch(/Marathi|मराठी/i);
    });
    expect(byId("savarkar")?.impact).not.toMatch(/debated separately/i);
    expect(new Set(legacyPeople.map((person) => person.category)).size).toBeGreaterThanOrEqual(10);
  });

  test("translated items are complete and have unique ids", () => {
    const collections: { id: string }[][] = [
      words,
      phrases,
      phraseGotchas,
      sentences,
      conversations,
      history,
      quizQuestions,
      numberEntries,
      decimalPlaces,
      numberSources,
      legacyPeople,
    ];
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
      expect(new Set(sentence.parts.map((part) => part.text)).size).toBe(sentence.parts.length);
      expect(sentence.parts.map((part) => part.text).join(" ")).toBe(
        sentence.marathi.replace(/[.?]$/, ""),
      );
      expect(sentence.roman).toBeTruthy();
      expect(sentence.pattern).toBeTruthy();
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

  test("quiz helper keys derive from every quiz answer", () => {
    quizQuestions.forEach((question) => {
      const correctOptionIndex = question.options.indexOf(question.answer);
      expect(question.options).toContain(question.answer);
      expect(correctOptionIndex).toBeGreaterThanOrEqual(0);
      expect(getQuizHelper("en", question.id)).toEqual({
        question: question.question,
        options: question.options,
        hint: question.hint,
        correctOptionIndex,
      });
    });
  });
});
