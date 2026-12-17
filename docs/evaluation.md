# Evaluation notes

Overreach ships with a small evaluation harness. It is a regression check for the rule engine, not a benchmark of real-world accuracy.

## What runs

```bash
npm run eval
```

The TypeScript script (`scripts/eval.ts`, run through tsx) reads `eval/cases.json`, runs each pair through `auditClaimAndSource` and `buildRewrite`, compares the verdict with the expected label, and writes `src/data/eval-results.json`. The command exits with status 1 if any verdict misses or any rewrite contains a placeholder defect. The in-app Evidence page renders the generated file.

## Current results

| Verdict label | Cases | Matched |
| --- | --- | --- |
| Supported | 3 | 3 |
| Supported with limits | 6 | 6 |
| Needs hedging | 5 | 5 |
| Needs a check | 2 | 2 |
| Overreach | 9 | 9 |
| Contradicts source | 2 | 2 |
| Not enough evidence to tell | 2 | 2 |
| **Total** | **29** | **29** |

Average calibration score across the 29 cases: 73 / 100.

`npm test` runs 55 checks covering claim cues, source profiling, quote matching, verdict rules, rewrites, evidence notes, practice examples, real citations, and data integrity. It also verifies that all 7 verdict labels have at least two cases in the generated results. `npm run check` runs strict type checking, Biome, eval, tests, and the production build in order.

## How the cases were built

- Every case is a synthetic claim and passage pair written for this project. No real study data is used.
- Cases cover each rule: causal verbs from observational designs, hedged causal verbs, certainty words, proof language, scope words, animal-to-human and cell-to-human leaps, missing quotes, paraphrased quotes, missing numbers, unnamed designs, no-effect findings, and passages that say nothing about a study.
- Expected labels were written by hand before running the harness. During development, two misses exposed real engine bugs (a trailing-space bug in number comparison, and an aligned animal-model claim not reaching Supported with limits); both were fixed, and all 29 then matched.
- The unit tests include a clean-rewrite check for every example and eval case, so placeholder text such as "undefined" or "NaN" fails the check.

## What these numbers mean

A perfect score on this set means the rules do what the author intended on cases the author wrote. It shows coverage across every verdict label and guards against regressions when rules change.

## What these numbers do not mean

- They are not an accuracy estimate for arbitrary claims or papers.
- The cases are synthetic and hand-labeled by the same person who wrote the rules.
- The engine does not read the full paper, check statistics, or decide whether a study is right.
- Rewrites are template drafts. They are checked for clean text and explained edits, not rated for style by external readers.

## Reproduce

```bash
npm install
npm run eval   # regenerate src/data/eval-results.json
npm test       # 55 checks, including eval-results.json integrity
npm run check  # typecheck, Biome, eval, tests, and build
```

Open the app on `#/evidence` to see the same results table, the two real citations, and the limits list.
