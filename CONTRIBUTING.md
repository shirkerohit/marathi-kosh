# Contributing to Marathi Kosh

This project is local-only. There is no account, server, analytics, or network dependency at runtime. Learner progress is stored in `localStorage`.

## Data principles

- `src/data/content.ts` is the canonical source for Marathi learning content.
- Marathi words, example sentences, dialogue lines, numerals, IDs, and source URLs are core content. They do not change when the helper language changes.
- English text in current content fields is the default helper layer.
- `src/data/i18n/` holds helper-language packs. `en` is derived from the existing English fields. `hi` is a review draft overlay.
- Romanization is a stable pronunciation aid. It is not translated.
- Stable IDs are required because `src/hooks/useProgress.ts` stores IDs in `localStorage`. Never rename an existing ID unless you add an explicit migration.

## Add Marathi content

1. Add a new record to the correct collection in `src/data/content.ts`.
2. Use a unique, stable ID. Keep the existing ID prefix convention for that collection.
3. Keep all Marathi fields in Devanagari.
4. Add or preserve the romanization field where the collection uses one.
5. For words, add an example sentence that contains the word and ends with punctuation.
6. For sentences, ensure `parts[].text` joins back to the Marathi sentence when trailing punctuation is removed. `role` values are helper text.
7. For quiz questions, use four options. The answer must exactly match one option.
8. For cited content, use an `https` URL from a trusted source.
9. Add or update contracts in `src/data/content.test.ts`.
10. Run `npm run verify`.

## Add or extend a helper language

1. Add the language code to `HelperLanguage` in `src/data/i18n/types.ts`.
2. Add its native label to `HELPER_LANGUAGE_LABELS` in `src/data/i18n/index.ts`.
3. Add a language pack file under `src/data/i18n/`.
4. Register the pack so selectors can deep-merge it over English.
5. Translate every key in `HelperPack`, including `ui`, `copy`, and `categories`.
6. Do not translate core Marathi strings, romanization, numerals, IDs, years, or URLs.
7. Add tests in `src/data/i18n/i18n.test.ts` for key completeness and fallback behavior.
8. Add a UI test in `src/App.test.tsx` for the header toggle and persistence.
9. Run `npm run verify`.

## Helper key conventions

- Content keys use stable record IDs.
- Conversation takeaways use `${lessonId}:${index}`.
- Quiz answers are checked with `correctOptionIndex`, not translated option text.
- Page-level explanatory prose uses `getCopyHelper(key)` with keys such as `home.step.numbers` and `numbers.decimal.lead`.
- Small helper labels use `t(key)`, for example `t("useItWhen")` and `t("inContext")`.

## Verification

```bash
npm run verify
```

This runs the full test suite and a production build. Run it after every data or UI change.
