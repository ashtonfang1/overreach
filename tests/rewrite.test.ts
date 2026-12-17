import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { EXAMPLES, getExample } from '../src/data/examples.ts';
import { auditClaimAndSource } from '../src/engine/audit.ts';
import { buildEvidenceNote } from '../src/engine/note.ts';
import { buildRewrite } from '../src/engine/rewrite.ts';

const cases = JSON.parse(readFileSync(new URL('../eval/cases.json', import.meta.url), 'utf8'));

function run(claim: string, source: string) {
  const audit = auditClaimAndSource(claim, source);
  return { audit, rewrite: buildRewrite(audit), note: buildEvidenceNote(audit, buildRewrite(audit)) };
}

test('causal leap rewrite uses association wording and names the design', () => {
  const example = getExample('energy-drinks')!;
  const { rewrite } = run(example.claim, example.source);
  assert.match(
    rewrite.sentence,
    /In a cross-sectional survey of 2,140 high school students, energy drinks were associated with anxiety in teenagers\./
  );
  assert.ok(!/cause anxiety/i.test(rewrite.sentence));
  assert.equal(rewrite.supported, false);
  assert.ok(rewrite.edits.length >= 2);
  assert.ok(rewrite.edits.every((e) => e.from && e.to && e.why));
});

test('hedged causal rewrite keeps the hedge and drops the causal verb', () => {
  const example = getExample('coffee-headaches')!;
  const { rewrite } = run(example.claim, example.source);
  assert.match(rewrite.sentence, /coffee may be associated with headaches/);
  assert.ok(rewrite.edits.some((e) => e.from === 'cause' && e.to === 'associated with'));
});

test('species leap rewrite keeps the finding in mice and states the limit', () => {
  const example = getExample('mice-to-humans')!;
  const { rewrite } = run(example.claim, example.source);
  assert.ok(rewrite.sentence.startsWith('In an animal study of 24 mice, a new drug reversed memory loss in mice.'));
  assert.match(rewrite.sentence, /may not apply to humans/);
  assert.ok(rewrite.edits.some((e) => e.from === 'humans' && e.to === 'mice'));
});

test('supported wording is returned unchanged with no edits', () => {
  const example = getExample('quote-check')!;
  const { rewrite } = run(example.claim, example.source);
  assert.equal(rewrite.sentence, example.claim);
  assert.equal(rewrite.supported, true);
  assert.deepEqual(rewrite.edits, []);
});

test('contradiction rewrite states what the passage found', () => {
  const { rewrite } = run(
    'The new policy reduced dropout rates.',
    'In a randomized controlled trial of 1,000 students, the new policy did not reduce dropout rates compared with the old policy.'
  );
  assert.match(rewrite.sentence, /^The passage reports no significant effect or association/);
  assert.match(rewrite.sentence, /the new policy reduced dropout rates\.$/);
});

test('missing numbers and missing quotes become visible placeholders', () => {
  const numberCase = cases.find((c: { id: string; claim: string; source: string }) => c.id === 'check-number-missing')!;
  const numberRewrite = run(numberCase.claim, numberCase.source).rewrite;
  assert.match(numberRewrite.sentence, /\[number not in passage\]/);
  assert.ok(!/25%/.test(numberRewrite.sentence));

  const quoteCase = cases.find(
    (c: { id: string; claim: string; source: string }) => c.id === 'overreach-quote-not-found'
  )!;
  const quoteRewrite = run(quoteCase.claim, quoteCase.source).rewrite;
  assert.match(quoteRewrite.sentence, /\[quotation not found in passage\]/);
});

test('paraphrased quote loses quotation marks but keeps wording', () => {
  const quoteCase = cases.find(
    (c: { id: string; claim: string; source: string }) => c.id === 'check-quote-paraphrase'
  )!;
  const { rewrite } = run(quoteCase.claim, quoteCase.source);
  assert.ok(!rewrite.sentence.includes('"'));
  assert.match(rewrite.sentence, /reduced missed appointments by about 18 percent/);
});

test('a small preliminary trial adds a hedge to a firm causal verb', () => {
  const caseItem = cases.find(
    (c: { id: string; claim: string; source: string }) => c.id === 'hedging-small-preliminary-trial'
  )!;
  const { audit, rewrite } = run(caseItem.claim, caseItem.source);
  assert.equal(audit.verdict, 'Needs hedging');
  assert.match(rewrite.sentence, /The drug may improve memory in older adults\./);
});

test('unclear passages get a provisional rewrite', () => {
  const caseItem = cases.find((c: { id: string; claim: string; source: string }) => c.id === 'unclear-no-finding')!;
  const { rewrite } = run(caseItem.claim, caseItem.source);
  assert.match(rewrite.sentence, /provisional/);
  assert.match(rewrite.sentence, /associated with/);
});

test('all example and eval rewrites are clean and explain every edit', () => {
  const pairs = [...EXAMPLES, ...cases];
  for (const pair of pairs) {
    const audit = auditClaimAndSource(pair.claim, pair.source);
    const rewrite = buildRewrite(audit);
    assert.ok(rewrite.sentence.length > 10, pair.id);
    assert.ok(!/undefined|NaN|\s{2,}/.test(rewrite.sentence), pair.id);
    assert.ok(Array.isArray(rewrite.edits), pair.id);
    for (const edit of rewrite.edits) {
      assert.ok(edit.from && edit.to && edit.why, pair.id);
    }
    assert.ok(rewrite.caveat.length > 5, pair.id);
  }
});

test('every student is narrowed to the studied group', () => {
  const { audit, rewrite } = run(
    'The program works for every student.',
    'In a randomized controlled trial of 300 high school students, a mentoring program improved attendance.'
  );
  assert.equal(audit.verdict, 'Needs hedging');
  assert.match(rewrite.sentence, /each of the high school students/);
  assert.ok(rewrite.edits.some((e) => e.from === 'every student'));
});

test('evidence note contains the verdict, ladder, rewrite, and source', () => {
  const example = getExample('energy-drinks')!;
  const { audit, rewrite, note } = run(example.claim, example.source);
  assert.match(note, /^## Evidence note:/);
  assert.ok(note.includes(`**Verdict:** ${audit.verdict}`));
  assert.ok(note.includes('### What to fix'));
  assert.ok(note.includes(rewrite.sentence));
  assert.ok(note.includes('### Source passage'));
  assert.ok(note.includes(example.source));
  assert.ok(!/undefined|NaN|\[object Object\]/.test(note));
});
