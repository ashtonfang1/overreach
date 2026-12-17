# Overreach - agent notes

## Project overview
Overreach is a local-first claim calibrator for students, researchers, and science writers. Paste one claim and one source passage. The app shows whether the wording is stronger than the source supports, highlights the exact cues, explains each mismatch, drafts a calibrated rewrite, and exports an evidence note.

Built for **Syntax Hacks 2026**, an online student hackathon (December 13, 2026 to January 17, 2027).

## Working rules
- Work on one project at a time.
- ALWAYS run two broad improve passes after the first complete version: tell yourself "Make everything better." and improve the whole project, then repeat. Fix gaps and re-check each time.
- Aim for the highest quality. Use installed tools and skills when they help, and read their docs first.
- No em dash in public copy. Use short, plain sentences.
- Never invent statistics, citations, sample sizes, or results. Built-in practice examples are synthetic and labeled.
- All repositories must be public. Demo videos go on GitHub too. YouTube uploads are always Unlisted and not made for kids.
- Do not commit unless the user asks. Never commit secrets, session files, `.env`, or `.secrets`.

## Repo layout
- `src/engine/` - pure ESM logic shared by the browser and Node tests.
  - `lexicon.js` - strength, certainty, scope, design, species, and caveat cue lists.
  - `claim.js` - claim analysis and span extraction.
  - `source.js` - source design, sample, population, caveat, and support-level analysis.
  - `quote.js` - quoted text extraction and matching.
  - `audit.js` - combine analyses into verdict, gap, issues, and highlights.
  - `rewrite.js` - calibrated rewrite and edit list.
  - `note.js` - Markdown evidence note.
- `src/data/` - practice examples, real citations, and eval results.
- `src/views/` - Calibrate, Method, and Evidence views.
- `src/components/` - ladder, marked text, issues, rewrite, evidence profile, note, result header, icons, logo, and error boundary.
- `src/styles/` - hand-written CSS.
- `tests/` - Node test runner tests for the engine and examples.
- `scripts/eval.js` - runs `eval/cases.json` and writes `src/data/eval-results.json`.
- `eval/cases.json` - curated synthetic claim-source pairs used as a regression check.
- `docs/` - notes and deployment steps.

## Tech stack
- React 19 + Vite, plain JavaScript (ESM). No backend, no accounts, no API keys. App code makes no network requests.
- Fonts bundled with `@fontsource`: Space Grotesk (UI and display), Source Serif 4 (claim and source text), IBM Plex Mono (labels and code).
- State lives in `localStorage` for recent checks only.
- Hosting: Freebuff Sites (static assets served by a Worker `env.ASSETS.fetch`).

## Commands
- `npm install` - install dependencies.
- `npm run dev` - dev server on `http://localhost:3000`.
- `npm run build` - production build into `dist/`.
- `npm test` - engine and example tests.
- `npm run eval` - eval harness; writes `src/data/eval-results.json`.

## Code style
- Engine code is pure ESM, no DOM access, small named exports, JSDoc on public functions.
- All cue matching uses word boundaries and ordered phrases. "Associated with" is not causal.
- Copy is plain, calm, and specific. Say "the wording is stronger than the passage supports", not "false".
- Never show a truth score. The verifier is about calibration.

## Testing instructions
- `npm test` covers claim analysis, source profiling, quote matching, verdict rules, rewrites, and notes.
- `npm run eval` must write the latest numbers to `src/data/eval-results.json`.
- Browser smoke test: `npm run build` passes, `npm run dev` serves on port 3000, and all examples run with no console errors.

## Security and privacy
- App code sends no text, cookies, or telemetry. Recent checks stay in localStorage.
- Never put API keys, tokens, or personal data in the repo or in demo examples.
- Practice examples are synthetic and labeled. Real citations are verified and linked.

## Domain constraints
- Scope: English-language claims and source passages in science, health, social science, and education.
- The tool reads only the pasted passage. It cannot verify the full paper or whether the paper is right.
