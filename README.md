# DeckMatch

Two-sided matching between founders and investors: founders upload a pitch deck, investors
define thesis / stage / check size / sector / geography, and a scored engine surfaces the best
fits for each side.

This repo currently holds the **static front page** (product explanation, matching model,
build spec). The application itself needs a backend.

## In this repo

- `index.html` — markup only
- `styles.css` — editorial style: Fraunces + Inter, cream paper, oxblood accent, mobile-first
- `data.js` — all copy/content (two-sided steps, scoring weights, sample match, build spec)
- `script.js` — side switcher, animated weight bars, animated fit score
- `SPEC.md` — what the backend has to do

## Still to build (backend)

See `SPEC.md`. Short version: auth with two profile types, deck upload + parsing to structured
fields, a vector store for thesis text, a scoring service with hard filters plus weighted
similarity, two-sided ranked queues with share approvals, and a feedback loop from passes/opens.
