# Marathi Kosh (मराठी कोश)

A friendly, no-sign-in learning hub for anyone beginning Marathi. Learners can hear,
trace and compare all the core letters, build everyday vocabulary, practise phrases and
sentences, check themselves with a short quiz, and read about the language's history and
the people who shaped it, with links to reliable sources.

## What is inside

- **Home dashboard** - eight guided learning steps, topic stats and a short introduction to the language.
- **स्वर / व्यंजन ** - 13 vowels and 36 consonants (seven vargas plus conjuncts) in Practice and View All modes. Each letter has
  pronunciation guidance, example words, a browser voice (where available) and a pointer-based
  tracing canvas that works with a mouse, finger or stylus.
- **Words** - 134 everyday words across family and address terms, food, nature, daily life, body,
  verbs, questions and Mumbai. Every card has a transliteration, meaning, a usable Marathi example
  sentence and a save-for-later star.
- **Numbers** - 66 cards covering digits, cardinals, Indian large-number grouping, ordinals, fractions
  and decimals. Includes the decimal place ladder from दशांश to the fourth decimal place, notes on
  international borrowings and checked source links.
- **Phrases** - 57 ready-to-use lines grouped by situation, each with a note on when to say it.
- **Sentences** - 63 everyday sentences with word-by-word breakdowns plus an interactive word-order builder.
- **Every day conversations** - 9 short two-way dialogues for greetings, chai, directions, locals,
  markets, health, phone calls, family meals and classrooms. Step through one line at a time,
  hear it, show the full exchange, hide the English to recall it, and use the 54 ready-to-say
  statements in the phrase bank built into that same dialogue workspace, each with a meaning and
  a "use it when" note.
- **Quick quiz** - 12 questions drawn fresh from a bank of 54 on every visit and restart, with instant
  feedback; your best score is kept locally.
- **History** - a timeline of the language's milestones with links to Britannica, Wikipedia,
  Census of India, the Constitution of India, PIB, the Ministry of Culture and the Government of Maharashtra.
  A prominent link jumps to the era-ordered people section embedded on the same page.
- **Legacy** - a growing, era-ordered set of sourced profiles focused on people who contributed
  to the Marathi language, its richness and its glory: saints, reformers, rulers, journalists,
  scholars, writers, theatre makers, filmmakers and musicians. Each card has a "known for" /
  "why it matters" note and verification links from sources such as Britannica, Sahitya Akademi,
  PIB, university and government sites, Marathi Vishwakosh and Google Arts & Culture. A prominent
  note explains that this is a curated language-led list, not a ranking of every famous Marathi
  person; the section ends with a broader Wikipedia reference list. Filter by contribution.
- **Mumbai moments** - everyday cultural scenes with a Marathi statement, romanisation and meaning
  (dabbawalas, auto-rickshaws, cutting chai, traffic police, locals, buses, the metro, market
  haggling, cafe bills and friendly goodbyes), woven into the home page and every letter under a
  neutral "In context:" label, always on.
- **Helper language toggle** - choose English or Hindi helper text from the header. Marathi words,
  examples, dialogues, numerals and source links stay canonical in every mode. The Hindi pack is a
  review draft. Navigation and general controls remain in English for now.

Progress (practised letters, saved words, best quiz score) and the selected helper language live in
`localStorage`. There are no accounts, no analytics and no server calls.

## Project layout

```
src/
  App.tsx                 app shell, navigation, helper-language toggle and page routing
  App.css                 full visual design system and responsive layouts
  config/site.ts          build-time author name, links and issue URL
  data/content.ts         typed Marathi learning content and reference links
  data/i18n/              helper-language packs, typed selectors and fallback rules
  context/                helper-language state provider
  pages/                  Home, Alphabet, Words, Numbers, Phrases, Sentences,
                          Conversations, Quiz, History
  components/             TracingCanvas, SpeakButton
  hooks/                  useSpeech, useProgress, useHelper
```

## Getting started

```bash
npm install
npm start        # http://localhost:3000
npm test         # interactive test runner
npm run build    # production bundle in build/
npm run verify   # all tests once + production build (use after any change)
```

`npm run verify` is the quick confidence check: it runs the data, canvas and UI smoke
tests in CI mode, then builds the production bundle.

### Author links

Footer author details are build-time config, not page content. `.env` holds the defaults:

```dotenv
REACT_APP_AUTHOR_NAME=रोहित शिर्के
REACT_APP_AUTHOR_URL=https://shirkerohit.github.io
REACT_APP_AUTHOR_TAGLINE=मराठीसाठी, मराठीच्या प्रेमातून
REACT_APP_GITHUB_REPO_URL=https://github.com/shirkerohit/marathi-kosh
```

Create React App inlines `REACT_APP_*` values into the production bundle at build time.
For local overrides, create a gitignored `.env.local` with the same keys. Restart the dev
server after changing environment values.

### GitHub Pages deployment

The production bundle is built for GitHub Pages with relative asset paths because
`package.json` sets `"homepage": "."`. That works for a user site
(`https://<username>.github.io`) and a project site (`https://<username>.github.io/<repo>`).

`.github/workflows/deploy.yml` runs `npm run verify` and deploys `build/` whenever `main`
is pushed. In the repository settings, choose **GitHub Actions** as the Pages source. No extra
deploy dependency is needed.

For a local Pages-style build, run `npm run verify` and serve the `build/` folder. To force an
explicit base path, set `PUBLIC_URL=/<repo-name>/` in `.env.local` before building.

### SEO and indexing

`public/index.html` carries the canonical URL, Open Graph and Twitter preview tags, WebSite
structured data, and mobile app metadata. The canonical URL comes from `REACT_APP_SITE_URL` in
`.env`, so it is inlined at build time. Favicon, app icons and the 1200x630 social preview live in
`public/`. The icon set is generated from the same brand mark for consistency.

Indexing uses an allow-all `robots.txt`, a canonical link, and `public/sitemap.xml`. Because the
site is a single-page app with one public URL, the sitemap has one entry. If the deployed URL
changes, update `REACT_APP_SITE_URL`, `public/robots.txt`, `public/sitemap.xml`, and
`scripts/check-seo.mjs` together.

`npm run verify` ends with `npm run check:seo` and `npm run check:release`. They fail the build if
placeholders return, SEO assets are missing, or release metadata is incomplete.

Speech playback uses the browser's Speech Synthesis API. If a Marathi voice is unavailable,
the app falls back to a Hindi voice or simply continues without audio; no feature depends on it.

See `CONTRIBUTING.md` for the Marathi content contract, the helper-language contract, and the
checklist for adding a new word or a new helper language.

## License

Released under the MIT License. See `LICENSE`.
