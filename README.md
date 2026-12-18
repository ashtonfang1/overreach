# Overreach

**See when your sentence outruns your source.**

[Live app](https://overreach-ga2xbp.freebuff.site) · [Demo video](https://youtu.be/BMiu35NMca0) · [Method](https://overreach-ga2xbp.freebuff.site/#/method) · [Evidence](https://overreach-ga2xbp.freebuff.site/#/evidence) · [MIT License](LICENSE)

![Overreach calibration result for a causal claim against a cross-sectional survey](https://overreach-ga2xbp.freebuff.site/screenshots/calibrate-result.jpg)

Overreach is a local-first claim calibrator for students, student researchers, and science writers. Paste one sentence you want to say and the passage you want to cite. Overreach shows whether the wording is stronger than the passage can support, highlights the exact cues, explains each mismatch in plain words, and drafts a calibrated version that keeps the point without overstating it.

Built for [Syntax Hacks 2026](https://syntax-hacks-2026.devpost.com), an online student hackathon (December 13, 2026 to January 17, 2027). No backend, no accounts, no API keys. No text leaves the page.

[Watch the 2:22 demo video](https://youtu.be/BMiu35NMca0) on YouTube. It shows live typing, hover, and click footage of the app across all four themes, three complete flows, then the method and evaluation, cut into 33 short narration beats with visuals triggered on the spoken word, a 0.40 s pause after every sentence, and squares that light up on their spoken word (81% on entry, since it was just spoken). Release notes are on [GitHub Releases](https://github.com/ashtonfang1/overreach/releases/tag/v1.0.0).

## The problem

Overstatement is common in science writing, and it usually starts with one sentence.

- In a retrospective study of 462 university press releases and 668 linked news stories, exaggeration in news was associated with exaggeration in the press release. When press releases exaggerated causal claims, 81% of linked news stories made causal claims the research did not support, compared with 18% when press releases did not exaggerate.[^sumner]
- In a systematic review of academic and media articles, 34% of academic articles overstated causal language, 48% of media articles were stronger than the academic article, and 58% of media articles inaccurately reported study features.[^haber]

Students are taught to cite sources, but rarely given a fast way to check whether their own sentence claims more than the source does. Overreach is a small, explainable tool for that one step.

## What it does

The fastest way to try it: open the [live app](https://overreach-ga2xbp.freebuff.site) and click the **Causal leap** cover. Overreach runs the check and returns **Overreach** with a score of 62, a calmer sentence, and the list of edits.

1. **Cover shelf and app shell.** Five illustrated practice covers sit on the home screen. A persistent sidebar holds the three routes, recent checks, and a color theme picker; on phones the routes move to a bottom tab bar. The shell takes familiar patterns from popular apps (a library sidebar and shelf, chunky primary buttons, image-led cards) without copying any brand assets.
2. **Four color themes.** Cobalt is the default: dark navy ground with a lime accent. Cherry is light pink with deep cherry red, Meadow is mint white with forest green, and Grape is deep violet with sunflower yellow. The theme is saved under `overreach.theme.v2`.
3. **Claim and source composer.** Two clear inputs, five practice examples, recent checks saved only in this browser, and keyboard support (Ctrl/Cmd + Enter).
4. **Strength ladder.** Five levels: Mentions, Associates, Predicts, Causes, and Proves. Markers show where the sentence sits and where the passage supports it, so the gap is visible at a glance.
5. **Transparent rule engine.** A deterministic cue matcher reads wording strength, certainty, scope, population, numbers, and quotes. A source profiler reads the study design, sample, species, finding, no-effect language, and stated caveats.
6. **Verdict and issues.** Seven verdict labels, ordered issues with severity, plain explanations, and the exact phrase in the claim and in the passage that caused each one.
7. **Calibrated rewrite.** A draft sentence built from the design, sample, and species in the passage, plus an edit list that shows each replaced phrase and the reason. Missing numbers or quotes become visible placeholders. The rewrite never invents a statistic.
8. **Marked-up text.** Both inputs are highlighted by cue type, so a reader can see what the engine noticed.
9. **Evidence note.** Copy or download a Markdown note with the verdict, ladder levels, issues, edits, and source passage.
10. **Method and Evidence pages.** The ladder definitions, engine rules, limits, two real citations with DOI links, and the live evaluation table.

### Design notes

- The interface is image-led with short labels. Fourteen original vector posters in `src/components/Art.tsx` carry the home hero, the five practice covers, the result stage, and the Method and Evidence heroes. Flat shapes only, no gradients, no text baked into art.
- Type is set in Bricolage Grotesque for display and Atkinson Hyperlegible Next for body text, bundled through Fontsource. Inter is not used.
- Spacing uses a single scale of 4, 8, 12, 16, 24, and 32px. Each theme has one accent for primary actions. Contrast was audited across all four themes on all three routes.
- Empty, loading, error, stale-result, and clean-result states are explicit. The loading panel uses `role="status"`, validation and fatal errors use alerts, and every result can be copied or downloaded.

### Verdict labels

| Verdict | Meaning |
| --- | --- |
| Supported | The wording fits the passage, with strong design support and no issues. |
| Supported with limits | The wording fits, but the study has limits worth keeping in view. |
| Needs hedging | The wording is one level too strong, or a few words reach past the study. |
| Needs a check | The core wording fits, but a quote or number needs checking first. |
| Overreach | The wording claims more than the design, sample, species, or quote can carry. |
| Contradicts source | The claim says there is an effect while the passage reports no significant effect or association. |
| Not enough evidence to tell | The passage does not describe a study design or result. |

### Strength ladder

| Level | Label | Example wording |
| --- | --- | --- |
| 1 | Mentions | The survey describes 1,200 students. |
| 2 | Associates | X was associated with Y. |
| 3 | Predicts | X may increase Y. |
| 4 | Causes | X causes Y. |
| 5 | Proves | X proves Y. |

## Practice examples (synthetic)

The five built-in examples are **synthetic passages written for practice**. They are not real studies, and the app labels them as synthetic wherever they appear.

| Example | Claim | Verdict |
| --- | --- | --- |
| Causal leap | Energy drinks cause anxiety in teenagers. | Overreach |
| Hedged causal | Coffee may cause headaches in adults. | Needs hedging |
| Species leap | A new drug reverses memory loss in humans. | Overreach |
| Quote check | A randomized trial of 480 adults found that the reminder program "reduced missed appointments by 18%" compared with usual care. | Supported |
| Faithful link | Heavy social media use was associated with shorter sleep among 1,200 college students. | Supported with limits |

## Evaluation at a glance

`npm run eval` runs 29 hand-labeled synthetic claim and passage pairs through the same engine the browser uses. It writes the results to `src/data/eval-results.json`, and the in-app Evidence page renders that file.

| Metric | Result |
| --- | --- |
| Curated cases | 29 |
| Verdict labels covered | 7 of 7 |
| Exact verdict match | 29 / 29 (100%) |
| Average calibration score | 73 / 100 |
| Unit tests (`npm test`) | 55 / 55 pass |
| Typecheck and Biome (`npm run typecheck`, `npm run lint`) | Pass |
| Production build (`npm run build`) | Passes |

**What this is:** a regression check that the rules behave as designed across every verdict label. Every case and label is visible in `eval/cases.json` and in the app.

**What this is not:** a blind benchmark or accuracy claim for arbitrary text. The cases and rules were written by the same author, so a perfect score on this set shows rule coverage, not real-world accuracy. See [docs/evaluation.md](docs/evaluation.md) for the method and limits.

## Quick start

Requires Node 22 or newer.

```bash
npm install
npm run dev       # http://localhost:3000
npm test          # 55 engine, rewrite, data, and eval tests (node --test with tsx)
npm run eval      # 29 curated cases; rewrites src/data/eval-results.json
npm run typecheck # strict TypeScript check
npm run lint      # Biome
npm run build     # production build in dist/
npm run check     # typecheck, lint, eval, tests, and build in one command
```

Routes are hash-based: `#/calibrate`, `#/method`, and `#/evidence`.

## How it works

```text
claim sentence
   |
   v
claim.ts       strength cues -> level 1 to 5, populations, scope, numbers, quotes
   |
   v
source.ts      design, sample, species, finding, no effect, caveats -> support level
   |
   v
audit.ts       compare with ordered rules -> issues, verdict, gap, score, highlights
   |
   +--> rewrite.ts   cautious wording from the passage's design, sample, and species
   |
   +--> note.ts      Markdown evidence note
```

- **Engine (`src/engine/*.ts`)**: pure ESM TypeScript with no DOM access, shared by the browser and Node tests.
  - `types.ts`: shared strict types for claims, sources, issues, rewrites, and notes.
  - `lexicon.ts`: certainty, causal, association, hedge, scope, population, design, and caveat cue lists.
  - `text.ts`: phrase matching with word boundaries, negation and hedge checks, sample and number extraction, span merging.
  - `claim.ts`: claim analysis and quoted text extraction.
  - `source.ts`: passage profiling and support ceiling.
  - `quote.ts`: exact, paraphrase, and missing quote detection.
  - `audit.ts`: issue rules, verdict, calibration score, and highlight segments.
  - `rewrite.ts`: calibrated rewrite templates and explained edits.
  - `note.ts`: evidence note builder.
- **Data (`src/data/*.ts`)**: synthetic practice examples, real citations, and generated evaluation results.
- **UI (`src/`)**: React 19 with Vite, strict TypeScript, Biome, one tokenized stylesheet in `src/styles/app.css` (split into `app-base.css`, `app-results.css`, and `app-views.css` via CSS imports), hooks for theme and copy feedback, an error boundary, and authored SVG poster art.
- **State**: recent checks in `localStorage` under `overreach.recent.v1`, theme under `overreach.theme.v2`.

### Rules the engine follows

1. **Design sets the ceiling.** Randomized trials and reviews of randomized trials can reach Causes (level 4). Observational studies top out at Associates (level 2), unless cautious prediction is the point. Qualitative work, case reports, commentary, and unnamed designs sit at Mentions (level 1).
2. **Association is not causation.** Words like "associated with" and "linked to" describe a link. Verbs like "causes", "reduces", and "prevents" claim cause and effect, including after a hedge ("may cause").
3. **Caveats lower the ceiling.** "Cannot establish cause and effect" caps support at Associates and blocks causal support. "Preliminary" or "small pilot" caps support at Predicts. An explicit no-effect finding caps support at Mentions.
4. **Species and samples do not stretch.** Animal and cell studies cannot support claims about people. A narrow sample cannot support words like "everyone". General words such as "people" get narrowed to the group studied.
5. **Quotes must be exact.** Quoted text is matched against the passage. Missing words raise a high issue; close paraphrases lose their quotation marks; the draft uses `[quotation not found in passage]` rather than inventing words.
6. **Numbers must appear.** A claim number absent from the passage becomes `[number not in passage]` in the draft. The engine never supplies a replacement number.

### Project layout

```text
src/engine/        deterministic TypeScript analysis, rewrite, and note builders
src/components/    art, icons, shell pieces, ladder, marked text, issues, rewrite, profile, note
src/views/         Calibrate, Method, and Evidence views
src/hooks/         theme and copy feedback hooks
src/data/          practice examples, citations, eval-results.json
src/styles/        app.css imports app-base.css, app-results.css, and app-views.css
eval/cases.json    29 labeled synthetic claim and passage pairs
scripts/eval.ts    TypeScript evaluation harness
tests/             55 node:test checks
site/worker.js     two-line static asset Worker for Freebuff Sites
docs/              evaluation, deployment, and screenshots
```

## Privacy and limits

- The app sends no claim text, cookies, or telemetry of its own, and the app code makes no network requests. Fonts and assets are bundled. Recent checks stay in browser storage. The hosting provider (Freebuff Sites, behind Cloudflare) adds its own analytics beacon, which may log page views.
- Overreach reads only the passage you paste. It cannot check the full paper, the statistics behind it, or whether the study is any good.
- Cue matching can be confused by sarcasm, unusual phrasing, and field-specific conventions. Rewrites are drafts, not verdicts on truth.
- The tool is English-only today and covers common quantitative and science-writing cues.

Next steps: a larger set of independently labeled real-world sentence pairs, a browser extension for quick checks while reading, sentence-level splitting for multi-claim paragraphs, and more design-specific rewrite templates.

## Built with, and what is not original

Overreach was built new during the Syntax Hacks 2026 submission window (December 2026). These third-party tools and libraries are used, and the project does not claim them as its own:

- **React 19** and **React DOM**: UI runtime.
- **Vite** and **@vitejs/plugin-react**: development server and production build.
- **TypeScript 7**, **tsx**, and **Biome 2.6**: strict types, TypeScript test and eval runner, lint and formatting.
- **Fontsource** variable packages for Bricolage Grotesque and Atkinson Hyperlegible Next: bundled open-source fonts.
- **Node.js built-in test runner**: unit and data-integrity tests.
- **Playwright**, **FFmpeg**, and **edge-tts** (via the Freebuff hackathon toolkit): browser verification, screenshots, demo video capture, motion post-processing, encoding, upscaling, loudness normalization, and voiceover. The demo music bed and sound effects were synthesized originally for this project. These tools are not shipped in the app.
- **AI tools**: built with the Freebuff coding agent (Buffy) for implementation, tests, copy review, deployment, and demo production. The app itself is deterministic and calls no AI model or API. Raster image generation was unavailable when the redesign was built, so all artwork is original vector SVG authored in `src/components/Art.tsx`. The demo video uses real app footage, authored web motion, and synthesized audio; no external generative video tool was used.

All engine rules, copy, examples, evaluation cases, artwork, and UI were written for this project. The two research studies cited below are real and linked by DOI; the practice examples and evaluation cases are synthetic and labeled.

## Built for Syntax Hacks 2026

Syntax Hacks 2026 asks for a real software project shipped before January 17, 2027, judged on the problem, the build, originality, and the demo.

| Judging focus | How Overreach addresses it |
| --- | --- |
| Real problem | Student writers get a fast, private way to check whether a sentence outruns its source. The problem is backed by two published studies. |
| The build | Complete end-to-end app: deterministic strict TypeScript engine, five-level ladder, marked text, issue explanations, safe rewrites, evidence notes, Method and Evidence pages, tests, evaluation harness, and a live deploy. |
| Originality | A focused calibration tool instead of another claim verifier or AI detector. It never shows a truth score and never calls a model. |
| The demo | A judge can open the app and get a result in one click with no setup, and the 2:22 demo walks through live typing and three real flows on the four-theme design. |

## References

[^sumner]: Sumner P, Vivian-Griffiths S, Boivin J, et al. The association between exaggeration in health related science news and academic press releases: retrospective observational study. *BMJ*. 2014;349:g7015. https://doi.org/10.1136/bmj.g7015

[^haber]: Haber N, Smith ER, Moscoe E, Andrews K, Audy R, Bell W, Brennan AT, Breskin A, Kane J, Karim ME, Kwan S, Shochet T, Windle A, Yamey G, Karnofsky B, Bärnighausen T. Causal language and strength of inference in academic and media articles shared in social media (CLAIMS): A systematic review. *PLOS ONE*. 2018;13(5):e0196346. https://doi.org/10.1371/journal.pone.0196346

## License

MIT. See [LICENSE](LICENSE).
