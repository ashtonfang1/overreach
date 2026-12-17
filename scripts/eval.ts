// Runs the curated synthetic regression set and writes src/data/eval-results.json.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { auditClaimAndSource } from '../src/engine/audit.ts';
import { buildRewrite } from '../src/engine/rewrite.ts';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const casesPath = resolve(root, 'eval/cases.json');
const outPath = resolve(root, 'src/data/eval-results.json');

const VERDICTS = [
  'Supported',
  'Supported with limits',
  'Needs hedging',
  'Needs a check',
  'Overreach',
  'Contradicts source',
  'Not enough evidence to tell'
];

const cases = JSON.parse(readFileSync(casesPath, 'utf8'));
type EvalRow = {
  id: string;
  category: string;
  expected: string;
  predicted: string;
  pass: boolean;
  question: string;
  issueCodes: string[];
  score: number;
  gap: number;
  rewriteClean: boolean;
};

const results: EvalRow[] = [];
const confusion: Record<string, Record<string, number>> = {};
for (const expected of VERDICTS) {
  confusion[expected] = {};
  for (const predicted of VERDICTS) confusion[expected][predicted] = 0;
}

for (const testCase of cases) {
  const audit = auditClaimAndSource(testCase.claim, testCase.source);
  const rewrite = buildRewrite(audit);
  const pass = audit.verdict === testCase.expected;
  if (!confusion[testCase.expected]) confusion[testCase.expected] = {};
  confusion[testCase.expected][audit.verdict] = (confusion[testCase.expected][audit.verdict] || 0) + 1;
  const rewriteIssues = [];
  if (!rewrite.sentence || /undefined|NaN|null/.test(rewrite.sentence)) rewriteIssues.push('rewrite-not-clean');
  if (!Array.isArray(rewrite.edits)) rewriteIssues.push('no-edits-array');
  results.push({
    id: testCase.id,
    category: testCase.category,
    expected: testCase.expected,
    predicted: audit.verdict,
    pass,
    question: testCase.claim,
    issueCodes: audit.issues.map((issue) => issue.code),
    score: audit.score,
    gap: audit.gap,
    rewriteClean: rewriteIssues.length === 0
  });
}

const total = results.length;
const correct = results.filter((r) => r.pass).length;
const byVerdict: Record<string, { total: number; correct: number }> = {};
for (const verdict of VERDICTS) {
  const subset = results.filter((r) => r.expected === verdict);
  byVerdict[verdict] = {
    total: subset.length,
    correct: subset.filter((r) => r.pass).length
  };
}
const averageScore = Math.round(results.reduce((sum, r) => sum + r.score, 0) / total);

const output = {
  suite: 'Curated synthetic regression set',
  note: 'Hand-labeled claim and source pairs written to test the rule engine. These numbers show rule coverage on this set, not accuracy on arbitrary text.',
  total,
  correct,
  accuracy: total > 0 ? correct / total : 0,
  averageScore,
  byVerdict,
  confusion,
  results
};

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, `${JSON.stringify(output, null, 2)}\n`);

console.log(`Eval: ${correct}/${total} correct (${(output.accuracy * 100).toFixed(1)}%) on ${output.suite}`);
const misses = results.filter((r) => !r.pass);
if (misses.length > 0) {
  console.log('Misses:');
  for (const miss of misses) {
    console.log(
      `- ${miss.id}: expected "${miss.expected}", got "${miss.predicted}" [${miss.issueCodes.join(', ')}] :: ${miss.question}`
    );
  }
}
const unclean = results.filter((r) => !r.rewriteClean);
if (unclean.length > 0) {
  console.log(`Rewrite cleanliness failures: ${unclean.map((r) => r.id).join(', ')}`);
}
if (misses.length > 0 || unclean.length > 0) process.exit(1);
