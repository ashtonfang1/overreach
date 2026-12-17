import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const results = JSON.parse(readFileSync(new URL('../src/data/eval-results.json', import.meta.url), 'utf8'));

const VERDICTS = [
  'Supported',
  'Supported with limits',
  'Needs hedging',
  'Needs a check',
  'Overreach',
  'Contradicts source',
  'Not enough evidence to tell'
];

test('eval results are present for at least 25 curated cases', () => {
  assert.ok(results.total >= 25);
  assert.equal(results.total, results.results.length);
  assert.match(results.suite, /Curated synthetic regression set/);
  assert.match(results.note, /not accuracy on arbitrary text/i);
});

test('every verdict label is covered by at least two cases', () => {
  for (const verdict of VERDICTS) {
    assert.ok(results.byVerdict[verdict], verdict);
    assert.ok(results.byVerdict[verdict].total >= 2, verdict);
  }
});

test('all curated cases pass and all rewrites are marked clean', () => {
  assert.equal(results.accuracy, 1);
  assert.equal(results.correct, results.total);
  assert.ok(results.results.every((r: { pass: boolean }) => r.pass));
  assert.ok(results.results.every((r: { rewriteClean: boolean }) => r.rewriteClean));
});

test('eval scores stay inside the zero to one hundred range', () => {
  assert.ok(results.averageScore >= 0 && results.averageScore <= 100);
  for (const row of results.results) {
    assert.ok(row.score >= 0 && row.score <= 100, row.id);
    assert.ok(Array.isArray(row.issueCodes), row.id);
  }
});
