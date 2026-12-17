import assert from 'node:assert/strict';
import test from 'node:test';
import { analyzeSource } from '../src/engine/source.ts';

test('detects a randomized controlled trial and its sample', () => {
  const source = analyzeSource(
    'In a randomized controlled trial of 480 adults, a text-message reminder program reduced missed appointments by 18% compared with usual care.'
  );
  assert.equal(source.design, 'rct');
  assert.equal(source.supportLevel, 4);
  assert.equal(source.canSupportCausal, true);
  assert.equal(source.sampleText, '480 adults');
  assert.equal(source.sampleSize, 480);
  assert.equal(source.species, 'human');
});

test('animal studies cap support at Predicts and block causal support', () => {
  const source = analyzeSource('In a study of 24 mice, a new drug reversed memory loss in mice with brain plaques.');
  assert.equal(source.species, 'animal');
  assert.equal(source.design, 'animal');
  assert.equal(source.supportLevel, 3);
  assert.equal(source.canSupportCausal, false);
  assert.equal(source.sampleText, '24 mice');
  assert.equal(source.speciesLabel, 'mice');
});

test('a cross-sectional caveat caps support and blocks causal support', () => {
  const source = analyzeSource(
    'In a cross-sectional survey of 2,140 high school students, researchers found that teenagers who drank energy drinks were more likely to report anxiety. The survey cannot establish cause and effect.'
  );
  assert.equal(source.design, 'cross_sectional');
  assert.equal(source.supportLevel, 2);
  assert.equal(source.canSupportCausal, false);
  assert.equal(source.sampleText, '2,140 high school students');
  assert.ok(source.caveats.some((c) => c.key === 'cannot_establish_causation'));
});

test('no-effect language lowers support and is recorded', () => {
  const source = analyzeSource(
    'In a randomized controlled trial of 1,000 students, the new policy did not reduce dropout rates.'
  );
  assert.equal(source.hasNoEffect, true);
  assert.equal(source.supportLevel, 1);
  assert.equal(source.canSupportCausal, false);
  assert.ok(source.noEffectHits.length > 0);
});

test('qualitative studies support mentions only', () => {
  const source = analyzeSource(
    'In interviews with 18 college students, participants described feeling overwhelmed by deadlines.'
  );
  assert.equal(source.design, 'qualitative');
  assert.equal(source.supportLevel, 1);
  assert.equal(source.canSupportCausal, false);
});

test('a passage with no design and no finding is unclear', () => {
  const source = analyzeSource('The new policy was announced in March and will start next fall.');
  assert.equal(source.design, 'unknown');
  assert.equal(source.hasFinding, false);
  assert.equal(source.supportLevel, 1);
  assert.equal(source.species, 'unknown');
});

test('a synthesis of randomized trials can support causal wording', () => {
  const source = analyzeSource(
    'In a systematic review and meta-analysis of 12 randomized controlled trials, the drug reduced blood pressure compared with placebo.'
  );
  assert.equal(source.design, 'synthesis');
  assert.equal(source.supportLevel, 4);
  assert.equal(source.canSupportCausal, true);
});

test('cell culture studies are marked as lab work, not human studies', () => {
  const source = analyzeSource('In a cell culture study, the compound killed 70% of cancer cells.');
  assert.equal(source.species, 'in_vitro');
  assert.equal(source.design, 'in_vitro');
  assert.equal(source.canSupportCausal, false);
  assert.ok(source.supportLevel <= 2);
});

test('a small pilot trial is capped at Predicts', () => {
  const source = analyzeSource(
    'In a small pilot randomized controlled trial of 30 older adults, the drug improved memory scores. The authors call the result preliminary and say it may not generalize.'
  );
  assert.equal(source.supportLevel, 3);
  assert.ok(source.caveats.some((c) => c.key === 'preliminary'));
  assert.ok(source.caveats.some((c) => c.key === 'generalizability'));
});
