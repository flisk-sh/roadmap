# The map is also in Chinese

Status: accepted by the owner, December 28, 2026.

## What we saw

Some visitors browse in Chinese, and the site was in English only.

## What we decided

- Every page has a Chinese one at the same address under `/zh/`. English stays the default at the old addresses, and nobody is redirected by the language of their browser: the header has a link to the same page in the other language.
- Both pages name each other with `hreflang` (`en`, `zh`, and `x-default` for English), and each is its own canonical page.
- `_data/zh/` maps the English text to the Chinese one. The key is the English text itself, not an id, so a changed text can't keep an old translation: it shows in English until somebody translates it again. Contributors don't need Chinese.
- The texts of the site itself must be complete: `scripts/check-chinese.rb` fails in CI when one has no Chinese. For tools, roles and skills it only lists what is missing.
- Search and Ask understand English on the Chinese pages too, because people type tool names in English.

## What stays in English

Names of tools and skills, the languages and skills that job ads name, the test questions and answers of the skills (they are what the model really saw), the badge pictures and the shared Flisk bar.

## What to know

The first translation was written by AI (Claude) and not yet read by a person who speaks Chinese. The footer says so and links to the texts.

`assets/data.zh.json` holds the same data for the charts of the Chinese pages, plus the texts of `app.js`. It is not a public API: `assets/data.json` is.
