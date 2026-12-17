# Overreach - agent notes

## Project overview
Overreach is a local-first claim calibrator for students, researchers, and science writers. Paste one claim and one source passage. The app shows whether the wording is stronger than the source supports, highlights the exact cues, explains each mismatch, drafts a calibrated rewrite, and exports an evidence note.

Built for **Syntax Hacks 2026**, an online student hackathon (December 13, 2026 to January 17, 2027).

## Working rules
- Work on one project at a time.
- ALWAYS run two broad improve passes after the first complete version: tell yourself "Make everything better." and improve the whole project, then repeat. Fix gaps and re-check each time.
- Follow the anti-slop rules in the root `AGENTS.md` and `docs/ANTI_SLOP_RULES.md`: image-led UI with minimal text, varied non-beige themes, popular-app layout patterns, 4/8/12/16/24/32 spacing scale, single accent, no gradients, accessible contrast, strict TypeScript, Biome, and Playwright checks at 375px and 1440px.
- Read the root `voice.md` before drafting copy. Run `../tools/vale <file>` on public drafts. No em dash or en dash in public copy. No LLM buzzwords or symmetrical "not just X, it's Y" prose.
- Never invent statistics, citations, sample sizes, or results. Built-in practice examples are synthetic and labeled.
- All repositories must be public. Demo videos go on GitHub too. YouTube uploads are always Unlisted and not made for kids.
- Do not commit unless the user asks. Never commit secrets, session files, `.env`, or `.secrets`.

## Repo layout
- `src/engine/*.ts` - pure ESM TypeScript logic shared by the browser and Node tests.
  - `types.ts` - shared strict types for claims, sources, issues, rewrites, and notes.
  - `lexicon.ts` - strength, certainty, scope, design, species, and caveat cue lists.
  - `claim.ts` - claim analysis and span extraction.
  - `source.ts` - source design, sample, population, caveat, and support-level analysis.
  - `quote.ts` - quoted text extraction and matching.
  - `audit.ts` - combine analyses into verdict, gap, issues, and highlights.
  - `rewrite.ts` - calibrated rewrite and edit list.
  - `note.ts` - Markdown evidence note.
- `src/data/*.ts` - practice examples, real citations, and eval results.
- `src/views/` - `CalibrateView.tsx`, `MethodView.tsx`, `EvidenceView.tsx`.
- `src/components/` - `Art.tsx` (authored vector poster art), `Logo.tsx`, `Icons.tsx`, `Composer.tsx`, `PracticeShelf.tsx`, `ScanPanel.tsx`, `ResultHero.tsx`, `CalibrationLadder.tsx`, `IssuesPanel.tsx`, `RewritePanel.tsx`, `EvidenceProfile.tsx`, `MarkedText.tsx`, `HighlightedText.tsx`, `NotePanel.tsx`, `ErrorBoundary.tsx`.
- `src/hooks/` - `useTheme.ts` (four themes), `useCopyFeedback.ts`.
- `src/styles/app.css` - imports three tokenized stylesheets: `app-base.css` (tokens, themes, shell, composer, shelf), `app-results.css` (results, ladder, evidence profile, marked text, note, static views), and `app-views.css` (Method, Evidence, responsive, reduced motion). Themes: Cobalt (default, dark navy and lime), Cherry (light pink and deep cherry), Meadow (light mint and forest green), Grape (dark violet and sunflower).
- `src/App.tsx` - shell, hash routes (`#/calibrate`, `#/evidence`, `#/method`), sidebar on desktop, top bar and bottom tabs on mobile, recent shelf, busy state, theme switcher.
- `tests/*.test.ts` - Node test runner tests for the engine, examples, and eval data.
- `scripts/eval.ts` - runs `eval/cases.json` and writes `src/data/eval-results.json`.
- `eval/cases.json` - curated synthetic claim-source pairs used as a regression check.
- `docs/` - notes and deployment steps.

## Tech stack
- React 19 + Vite 7, strict TypeScript (`tsconfig.json` with `strict: true`), Biome for lint and format. No backend, no accounts, no API keys. App code makes no network requests of its own.
- Fonts bundled with Fontsource: Bricolage Grotesque Variable (display) and Atkinson Hyperlegible Next Variable (body). Do not add Inter.
- State lives in `localStorage`: recent checks under `overreach.recent.v1`, theme under `overreach.theme.v2`.
- Hosting: Freebuff Sites (static assets served by a Worker `env.ASSETS.fetch`). The host may add its own Cloudflare analytics beacon, disclosed in Method limits, Evidence limits, and the README.

## Commands
- `npm install` - install dependencies.
- `npm run dev` - dev server on `http://localhost:3000`.
- `npm run build` - production build into `dist/`.
- `npm run typecheck` - `tsc --noEmit`.
- `npm run lint` - `biome check .`.
- `npm test` - 55 engine, example, and eval tests through tsx.
- `npm run eval` - eval harness; writes `src/data/eval-results.json`.
- `npm run check` - typecheck, lint, eval, test, and build in order.

## Code style
- Engine code is pure TypeScript, no DOM access, small named exports, typed function signatures.
- All cue matching uses word boundaries and ordered phrases. "Associated with" is not causal.
- Relative imports inside `src/`, `tests/`, and `scripts/` include the `.ts` or `.tsx` extension because tests run under Node with tsx.
- CSS spacing uses `--s1` to `--s8` (4, 8, 12, 16, 24, 32px) only. No gradients. No nested cards. One accent for primary actions. Mark colors are self-contained solid fills with dark ink so they pass contrast on every theme.
- Art is crisp vector SVG in `Art.tsx`, with flat shapes only (no gradients, no grain filters, no text inside images). No raster dependency.
- Copy is plain, calm, and specific. Say "the wording is stronger than the passage supports", not "false".
- Never show a truth score. The verifier is about calibration.

## Testing and visual checks
- `npm test` covers claim analysis, source profiling, quote matching, verdict rules, rewrites, and notes.
- `npm run eval` must write the latest numbers to `src/data/eval-results.json`.
- Browser checks live in the parent workspace: `workspace/e2e-v2.mjs` runs 39 Playwright checks on the local preview or production URL, runs a contrast audit over all four themes, and saves screenshots at 1440px and 375px to `workspace/v2-official/`. Chromium needs the workspace chrome-sysroot libraries via `LD_LIBRARY_PATH` (or use `scripts/_runtime.js`).
- Check every view at 375px and 1440px, confirm zero horizontal overflow, inspect screenshots, and fix defects before finishing.

## Security and privacy
- App code sends no text, cookies, or telemetry of its own. Recent checks and theme choice stay in localStorage.
- Never put API keys, tokens, or personal data in the repo or in demo examples.
- Practice examples are synthetic and labeled. Real citations are verified and linked.

## Domain constraints
- Scope: English-language claims and source passages in science, health, social science, and education.
- The tool reads only the pasted passage. It cannot verify the full paper or whether the paper is right.
