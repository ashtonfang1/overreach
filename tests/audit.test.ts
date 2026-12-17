import assert from 'node:assert/strict';
import test from 'node:test';
import { EXAMPLES, getExample } from '../src/data/examples.ts';
import { auditClaimAndSource } from '../src/engine/audit.ts';

const RCT_SOURCE =
  'In a randomized controlled trial of 480 adults, a text-message reminder program reduced missed appointments by 18% compared with usual care.';

test('marked segments always rebuild the original text', () => {
  const audit = auditClaimAndSource(EXAMPLES[0].claim, EXAMPLES[0].source);
  assert.equal(audit.claimSegments.map((s) => s.text).join(''), audit.claim.text);
  assert.equal(audit.sourceSegments.map((s) => s.text).join(''), audit.source.text);
  assert.ok(audit.claimSegments.some((s) => s.type !== 'text'));
  assert.ok(audit.sourceSegments.some((s) => s.type === 'design'));
});

test('causal leap gets Overreach with a causal issue and gap of two levels', () => {
  const example = getExample('energy-drinks')!;
  const audit = auditClaimAndSource(example.claim, example.source);
  assert.equal(audit.verdict, 'Overreach');
  assert.equal(audit.gap, 2);
  assert.deepEqual(
    audit.issues.map((i) => i.code),
    ['CAUSAL_OVERREACH']
  );
  assert.ok(audit.score < 100 && audit.score >= 0);
});

test('hedged causal claim from a survey needs hedging', () => {
  const example = getExample('coffee-headaches')!;
  const audit = auditClaimAndSource(example.claim, example.source);
  assert.equal(audit.verdict, 'Needs hedging');
  assert.equal(audit.gap, 1);
  assert.ok(audit.issues.some((i) => i.code === 'CAUSAL_OVERREACH' && i.severity === 'medium'));
});

test('species leap reports both the jump and the causal overreach', () => {
  const example = getExample('mice-to-humans')!;
  const audit = auditClaimAndSource(example.claim, example.source);
  const codes = audit.issues.map((i) => i.code);
  assert.equal(audit.verdict, 'Overreach');
  assert.ok(codes.includes('POPULATION_LEAP'));
  assert.ok(codes.includes('CAUSAL_OVERREACH'));
  assert.ok(audit.issues.every((i) => i.title && i.detail));
});

test('exact quote on a clean trial is Supported', () => {
  const example = getExample('quote-check')!;
  const audit = auditClaimAndSource(example.claim, example.source);
  assert.equal(audit.verdict, 'Supported');
  assert.equal(audit.issues.length, 0);
  assert.equal(audit.score, 100);
  assert.equal(audit.quotes[0].status, 'exact');
});

test('faithful association with a caveat is Supported with limits', () => {
  const example = getExample('faithful-link')!;
  const audit = auditClaimAndSource(example.claim, example.source);
  assert.equal(audit.verdict, 'Supported with limits');
  assert.equal(audit.issues.length, 0);
});

test('contradiction is reported once and scores low', () => {
  const audit = auditClaimAndSource(
    'The new policy reduced dropout rates.',
    'In a randomized controlled trial of 1,000 students, the new policy did not reduce dropout rates compared with the old policy.'
  );
  assert.equal(audit.verdict, 'Contradicts source');
  assert.deepEqual(
    audit.issues.map((i) => i.code),
    ['CONTRADICTS_SOURCE']
  );
  assert.ok(audit.score <= 25);
});

test('a negated claim that agrees with a null result is not a contradiction', () => {
  const audit = auditClaimAndSource(
    'Energy drinks do not cause anxiety in teenagers.',
    'In a cross-sectional survey of 2,140 high school students, researchers found no association between energy drinks and anxiety symptoms.'
  );
  assert.equal(audit.verdict, 'Supported with limits');
  assert.ok(!audit.issues.some((i) => i.code === 'CONTRADICTS_SOURCE'));
});

test('quote and number mismatches produce the right issue codes', () => {
  const quoteAudit = auditClaimAndSource(
    'The trial found that the program "reduced missed appointments by about 18 percent."',
    RCT_SOURCE
  );
  assert.equal(quoteAudit.verdict, 'Needs a check');
  assert.ok(quoteAudit.issues.some((i) => i.code === 'QUOTE_PARAPHRASE'));

  const numberAudit = auditClaimAndSource('The reminder program reduced missed appointments by 25%.', RCT_SOURCE);
  assert.equal(numberAudit.verdict, 'Needs a check');
  assert.ok(numberAudit.issues.some((i) => i.code === 'NUMBER_NOT_FOUND'));
});

test('an unnamed design with a finding adds a low issue, not a high one', () => {
  const audit = auditClaimAndSource(
    'The program was associated with better attendance.',
    'The program was associated with better attendance among 300 students.'
  );
  assert.equal(audit.verdict, 'Supported with limits');
  assert.ok(audit.issues.some((i) => i.code === 'DESIGN_UNCLEAR' && i.severity === 'low'));
});

test('a passage with nothing to calibrate is Not enough evidence to tell', () => {
  const audit = auditClaimAndSource(
    'The program reduces dropout rates.',
    'The new policy was announced in March and will start next fall.'
  );
  assert.equal(audit.verdict, 'Not enough evidence to tell');
  assert.deepEqual(
    audit.issues.map((i) => i.code),
    ['SOURCE_UNCLEAR']
  );
  assert.ok(audit.score < 60);
});

test('scope words produce a scope issue without a design leap', () => {
  const audit = auditClaimAndSource(
    'The tutoring program improves grades for all students.',
    'In a randomized controlled trial of 300 ninth-grade students, the tutoring program improved math grades by 6 percentage points compared with regular classes.'
  );
  assert.equal(audit.verdict, 'Needs hedging');
  assert.deepEqual(
    audit.issues.map((i) => i.code),
    ['SCOPE_OVERREACH']
  );
});

test('an aligned animal-model claim is Supported with limits', () => {
  const text = 'In a study of 24 mice, the drug reversed memory loss in mice with brain plaques.';
  const audit = auditClaimAndSource(text, text);
  assert.equal(audit.verdict, 'Supported with limits');
  assert.equal(audit.issues.length, 0);
});

test('percentage points are compared with the same unit', () => {
  const audit = auditClaimAndSource(
    'The drug improved scores by 5 percentage points.',
    'In a randomized controlled trial of 200 adults, the drug improved scores by 5 percentage points compared with placebo.'
  );
  assert.equal(audit.verdict, 'Supported');
  assert.ok(!audit.issues.some((i) => i.code === 'NUMBER_NOT_FOUND'));
});
