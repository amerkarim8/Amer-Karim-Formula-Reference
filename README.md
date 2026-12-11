# Amer Karim - Formula Reference

Every formula on the Thanawiya physics and chemistry course in one searchable page: 30 formulas across
mechanics, work and energy, heat, electricity, waves, light and chemistry, each with its Arabic symbol
line and the unit of the answer.

All the data and the search come from `lib.js`, the same file the test suite runs, so the page and the
tests cannot drift apart, and the suite checks that no entry is half-written.

## What it does

- **Search** by the formula itself (`V = I R`), by an Arabic symbol name (`المقاومة`), by the topic
  (`الاحتكاك`) or by the chapter.
- **Chapter chips** to jump to a whole chapter, with the count of formulas in each.
- **Each row shows** the formula, what every symbol means in Arabic, the unit of the result, and the
  chapter, so a formula is never copied out without its symbols.
- **The suite refuses a half-written chart**: a missing symbol line, a missing unit, a duplicate id or a
  chapter that does not exist fails CI before the page can ship it.

## Run the tests

```bash
npm test
```

Node 18, 20 and 22 are tested in CI (`.github/workflows/ci.yml`), which also checks that the page still
loads `lib.js`.

## Files

- `lib.js` - the chart, the chapters and the search, no DOM.
- `index.html` - the page, Arabic, right to left, calling `lib.js`.
- `test/formularef.test.mjs` - the suite.

## License

MIT, Amer Karim.