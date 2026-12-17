// Source passage profiling: design, sample, population, caveats, support level.

import {
  ANIMAL_TERMS,
  CAVEAT_RULES,
  DESIGN_RULES,
  FINDING_CUES,
  HUMAN_GENERAL_TERMS,
  HUMAN_GROUP_TERMS,
  IN_VITRO_TERMS,
  NO_EFFECT_CUES
} from './lexicon.ts';
import { detectDesign, extractSample, findCaveats, findPhraseMatches, findPopulationMatches } from './text.ts';
import type { PhraseMatch, SourceAnalysis, SourceSignal, Species } from './types.ts';

export function analyzeSource(text: string): SourceAnalysis {
  const source = String(text || '').trim();
  const designHit = detectDesign(source);
  const sample = extractSample(source);
  const caveats = findCaveats(source);
  const noEffectHits: PhraseMatch[] = findPhraseMatches(source, NO_EFFECT_CUES);
  const hasNoEffect = noEffectHits.length > 0;
  const findingHits: PhraseMatch[] = findPhraseMatches(source, FINDING_CUES);
  const hasFinding = findingHits.length > 0 || hasNoEffect;

  const animalHits = findPhraseMatches(source, ANIMAL_TERMS);
  const inVitroHits = findPhraseMatches(source, IN_VITRO_TERMS);
  const humanGeneralHits = findPhraseMatches(source, HUMAN_GENERAL_TERMS);
  const humanGroupHits = findPhraseMatches(source, HUMAN_GROUP_TERMS);
  const humanHits: PhraseMatch[] = [...humanGeneralHits, ...humanGroupHits].sort((a, b) => a.start - b.start);

  let species: Species = 'unknown';
  if (animalHits.length > 0 || (designHit && designHit.key === 'animal')) species = 'animal';
  else if (inVitroHits.length > 0 || (designHit && designHit.key === 'in_vitro')) species = 'in_vitro';
  else if (
    humanHits.length > 0 ||
    (designHit &&
      ['rct', 'cohort', 'case_control', 'cross_sectional', 'synthesis', 'qualitative', 'case_report'].includes(
        designHit.key
      ))
  )
    species = 'human';

  const designKey = designHit ? designHit.key : 'unknown';
  let designLabel = designHit ? designHit.label : 'study with an unclear design';
  let baseLevel = designHit ? designHit.baseLevel : 2;
  if (!designHit && !hasFinding) {
    designLabel = 'unclear design';
    baseLevel = 1;
  } else if (!designHit) {
    designLabel = 'study with an unclear design';
    baseLevel = 2;
  }

  // If species is clearly animal but the design was classed as a human design,
  // keep the design words but cap causal support because the model is animals.
  let canSupportCausal = Boolean(
    designHit && (designHit.key === 'rct' || (designHit.key === 'synthesis' && designHit.randomized))
  );
  if (species === 'animal' || species === 'in_vitro') canSupportCausal = false;
  if (!designHit) canSupportCausal = false;

  let supportLevel = baseLevel;
  const caveatKeys = new Set(caveats.map((c) => c.key));
  for (const caveat of caveats) {
    if (caveat.blocksCausal) canSupportCausal = false;
    if (caveat.capLevel) supportLevel = Math.min(supportLevel, caveat.capLevel);
  }
  if (hasNoEffect) {
    supportLevel = Math.min(supportLevel, 1);
    canSupportCausal = false;
  }
  // A very small human trial cannot carry a "Causes" level unless it is a synthesis.
  if (sample && species === 'human' && sample.sampleSize > 0 && sample.sampleSize < 50 && designKey === 'rct') {
    supportLevel = Math.min(supportLevel, 3);
  }
  if (designKey === 'unknown' && !hasFinding) supportLevel = 1;

  // Animal and lab studies top out at "Predicts" for general support.
  if (species === 'animal') supportLevel = Math.min(Math.max(supportLevel, 2), 3);
  if (species === 'in_vitro') supportLevel = Math.min(Math.max(supportLevel, 1), 2);

  let speciesLabel = 'people';
  if (species === 'animal') {
    const sampleAnimal = sample ? ANIMAL_TERMS.find((t) => sample.sampleText.toLowerCase().includes(t)) : null;
    speciesLabel = sampleAnimal || (animalHits[0] ? animalHits[0].surface.toLowerCase() : 'animals');
  } else if (species === 'in_vitro') {
    speciesLabel = 'cells or lab samples';
  } else if (species === 'human') {
    speciesLabel = sample ? sample.sampleText : 'people';
  } else {
    speciesLabel = 'an unspecified group';
  }

  const signals: SourceSignal[] = [];
  if (designHit) {
    for (const hit of designHit.hits.slice(0, 3)) {
      signals.push({ ...hit, kind: 'design', severity: 'high', label: designLabel });
    }
  }
  if (sample) {
    signals.push({
      start: sample.start,
      end: sample.end,
      surface: sample.sampleText,
      kind: 'sample',
      severity: 'high',
      label: `Sample: ${sample.sampleText}`
    });
  }
  for (const hit of humanHits.slice(0, 2)) {
    signals.push({ ...hit, kind: 'population', severity: 'medium', label: 'Population word' });
  }
  for (const caveat of caveats) {
    for (const hit of caveat.hits.slice(0, 2)) {
      signals.push({ ...hit, kind: 'caveat', severity: 'medium', label: caveat.label });
    }
  }
  for (const hit of noEffectHits.slice(0, 2)) {
    signals.push({
      ...hit,
      kind: 'no-effect',
      severity: 'high',
      label: 'Reports no effect or no significant difference'
    });
  }
  for (const hit of findingHits.slice(0, 2)) {
    if (!noEffectHits.some((n) => hit.start < n.end && hit.end > n.start)) {
      signals.push({ ...hit, kind: 'finding', severity: 'low', label: 'Finding language' });
    }
  }

  return {
    text: source,
    design: designKey,
    designLabel,
    designHit,
    supportLevel,
    canSupportCausal,
    sample,
    sampleSize: sample ? sample.sampleSize : null,
    sampleText: sample ? sample.sampleText : null,
    species,
    speciesLabel,
    populations: findPopulationMatches(source),
    caveats: caveats.map(({ key, label, hits }) => ({ key, label, hits })),
    caveatKeys,
    hasNoEffect,
    noEffectHits,
    hasFinding,
    findingHits,
    signals,
    randomized: Boolean(designHit?.randomized)
  };
}

export { CAVEAT_RULES, DESIGN_RULES };
