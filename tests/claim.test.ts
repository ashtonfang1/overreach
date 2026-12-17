import assert from 'node:assert/strict';
import test from 'node:test';
import { analyzeClaim, extractQuotes } from '../src/engine/claim.ts';

test('unhedged causal verb lands at level 4', () => {
  const result = analyzeClaim('Energy drinks cause anxiety in teenagers.');
  assert.equal(result.level, 4);
  assert.equal(result.hasCausal, true);
  assert.equal(result.hasUnhedgedCausal, true);
  assert.deepEqual(
    result.causal.map((c) => c.phrase),
    ['cause']
  );
});

test('hedged causal verb lands at level 3 and is marked hedged', () => {
  const result = analyzeClaim('Coffee may cause headaches in adults.');
  assert.equal(result.level, 3);
  assert.equal(result.hasCausal, true);
  assert.equal(result.hasUnhedgedCausal, false);
  assert.deepEqual(
    result.hedgedCausal.map((c) => c.phrase),
    ['cause']
  );
});

test('certainty words push the claim to level 5', () => {
  const result = analyzeClaim('The survey proves that homework causes stress.');
  assert.equal(result.level, 5);
  assert.ok(result.certainty.some((c) => c.phrase === 'proves that'));
});

test('association wording stays at level 2 even with extra words', () => {
  const result = analyzeClaim('Heavy social media use was associated with shorter sleep.');
  assert.equal(result.level, 2);
  assert.equal(result.hasCausal, false);
  assert.deepEqual(
    result.association.map((c) => c.phrase),
    ['was associated with']
  );
});

test('negated causal verbs are not counted as causal', () => {
  const result = analyzeClaim('Energy drinks do not cause anxiety in teenagers.');
  assert.equal(result.hasCausal, false);
  assert.equal(result.hasNegatedLink, true);
  assert.equal(result.level, 1);
});

test('numbers are extracted and calendar years are skipped', () => {
  const result = analyzeClaim('In 2024, 18% of 2,140 students missed 3 days.');
  const values = result.numbers.map((n) => n.value);
  assert.ok(values.includes('18%'));
  assert.ok(values.includes('2140'));
  assert.ok(values.includes('3'));
  assert.ok(!values.includes('2024'));
});

test('quotes of at least eight characters are extracted', () => {
  const quotes = extractQuotes('The trial reported that the program "reduced missed appointments by 18%."');
  assert.equal(quotes.length, 1);
  assert.equal(quotes[0].text, 'reduced missed appointments by 18%.');
});

test('population words are split by category', () => {
  const result = analyzeClaim('The drug helps patients and harms mice while humans wait.');
  assert.ok(result.categories.humanGroup.some((p) => p.phrase === 'patients'));
  assert.ok(result.categories.animal.some((p) => p.phrase === 'mice'));
  assert.ok(result.categories.humanGeneral.some((p) => p.phrase === 'humans'));
});
