# Marathi Kosh (मराठी कोश)

A friendly, no-sign-in learning hub for anyone beginning Marathi. Learners can hear,
trace and compare all the core letters, build everyday vocabulary, practise phrases and
sentences, check themselves with a short quiz, and read about the language's history with
links to reliable sources.

## What is inside

- **Home dashboard** - six guided learning steps, topic stats and a short introduction to the language.
- **स्वर / व्यञ्जन** - 11 vowels and 33 consonants in Practice and View All modes. Each letter has
  pronunciation guidance, example words, a browser voice (where available) and a pointer-based
  tracing canvas that works with a mouse, finger or stylus.
- **Words** - 45 everyday words with transliteration, meanings, examples and a save-for-later star.
- **Phrases** - 28 ready-to-use lines grouped by situation, each with a note on when to say it.
- **Sentences** - 13 sentences with word-by-word breakdowns plus an interactive word-order builder.
- **Quick quiz** - 12 multiple-choice questions with instant feedback; your best score is kept locally.
- **History** - a timeline of the language's milestones with links to Britannica, Wikipedia,
  Sahitya Akademi and the Government of Maharashtra.
- **Mumbai touch** - an optional header toggle that adds respectful, city-themed notes to letters.

Progress (practised letters, saved words, best quiz score) lives in `localStorage`. There are no
accounts, no analytics and no server calls.

## Project layout

```
src/
  App.tsx                 app shell, navigation and page routing
  App.css                 full visual design system and responsive layouts
  data/content.ts         typed Marathi learning content and reference links
  pages/                  Home, Alphabet, Words, Phrases, Sentences, Quiz, History
  components/             TracingCanvas, SpeakButton
  hooks/                  useSpeech, useProgress
```

## Getting started

```bash
npm install
npm start        # http://localhost:3000
npm test         # interactive test runner
npm run build    # production bundle in build/
```

Speech playback uses the browser's Speech Synthesis API. If a Marathi voice is unavailable,
the app falls back to a Hindi voice or simply continues without audio; no feature depends on it.
