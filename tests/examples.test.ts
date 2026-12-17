import assert from 'node:assert/strict';
import test from 'node:test';
import { CITATIONS, EVIDENCE_LIMITS } from '../src/data/citations.ts';
import { EXAMPLES, getExample, PRACTICE_DISCLOSURE } from '../src/data/examples.ts';
import { auditClaimAndSource } from '../src/engine/audit.ts';
import { buildRewrite } from '../src/engine/rewrite.ts';

test('practice examples are labeled synthetic and have unique ids', () => {
  assert.ok(EXAMPLES.length >= 4);
  const ids = new Set(EXAMPLES.map((e) => e.id));
  assert.equal(ids.size, EXAMPLES.length);
  assert.ok(EXAMPLES.every((e) => e.synthetic === true));
  assert.match(PRACTICE_DISCLOSURE, /synthetic/i);
});

test('every practice example hits its expected verdict and has a usable rewrite', () => {
  for (const example of EXAMPLES) {
    const audit = auditClaimAndSource(example.claim, example.source);
    assert.equal(audit.verdict, example.expectedVerdict, example.id);
    const rewrite = buildRewrite(audit);
    assert.ok(rewrite.sentence.length > 10, example.id);
    assert.ok(
      rewrite.edits.every((edit) => edit.why),
      example.id
    );
  }
});

test('practice examples cover at least four distinct verdicts', () => {
  const verdicts = new Set(EXAMPLES.map((e) => e.expectedVerdict));
  assert.ok(verdicts.size >= 4);
  assert.equal(getExample('missing-id'), null);
  assert.equal(getExample('quote-check')!.expectedVerdict, 'Supported');
});

test('real citations have DOI links and are not slices of practice data', () => {
  assert.equal(CITATIONS.length, 2);
  for (const citation of CITATIONS) {
    assert.match(citation.url, /^https:\/\/doi\.org\/10\./);
    assert.ok(citation.authors && citation.title && citation.journal && citation.year && citation.finding);
  }
  assert.ok(CITATIONS.some((c) => c.id === 'sumner-2014' && c.journal === 'BMJ'));
  assert.ok(CITATIONS.some((c) => c.id === 'haber-2018' && c.journal === 'PLOS ONE'));
});

test('public data copy has no em dash or en dash characters', () => {
  const publicCopy = JSON.stringify({ EXAMPLES, PRACTICE_DISCLOSURE, CITATIONS, EVIDENCE_LIMITS });
  assert.ok(!/[\u2014\u2013]/.test(publicCopy));
});
