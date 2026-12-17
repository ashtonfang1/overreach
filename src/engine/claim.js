// Claim analysis: strength level, cues, population, scope, numbers, quotes.

import {
  ASSOCIATION_CUES,
  CAUSAL_CUES,
  CERTAINTY_CUES,
  HEDGE_CUES,
  SCOPE_CUES
} from './lexicon.js';
import {
  extractNumbers,
  findPopulationMatches,
  findPhraseMatches,
  isHedgedBefore,
  isNegated
} from './text.js';

export function extractQuotes(text) {
  const haystack = String(text || '');
  const regex = /["\u201C]([^"\u201C\u201D\n]{8,300})["\u201D]/g;
  const quotes = [];
  let match;
  while ((match = regex.exec(haystack)) !== null) {
    const content = match[1].trim();
    if (!content) continue;
    quotes.push({
      text: content,
      start: match.index,
      end: match.index + match[0].length,
      innerStart: match.index + 1,
      innerEnd: match.index + 1 + match[1].length
    });
  }
  return quotes;
}

/**
 * Analyze one claim sentence or short paragraph.
 * @param {string} text
 */
export function analyzeClaim(text) {
  const source = String(text || '').trim();
  const certainty = findPhraseMatches(source, CERTAINTY_CUES).filter((m) => !isNegated(source, m.start));
  const allCausal = findPhraseMatches(source, CAUSAL_CUES).filter((m) => !isNegated(source, m.start));
  const causal = [];
  const hedgedCausal = [];
  for (const match of allCausal) {
    if (isHedgedBefore(source, match.start)) hedgedCausal.push({ ...match, hedged: true });
    else causal.push(match);
  }
  const association = findPhraseMatches(source, ASSOCIATION_CUES)
    .filter((m) => !isNegated(source, m.start))
    .filter((m) => !allCausal.some((c) => m.start < c.end && m.end > c.start));
  const hedges = findPhraseMatches(source, HEDGE_CUES).filter((m) => !isNegated(source, m.start));
  const scope = findPhraseMatches(source, SCOPE_CUES);
  const negatedLinks = findPhraseMatches(source, [...CAUSAL_CUES, ...ASSOCIATION_CUES]).filter((m) => isNegated(source, m.start));
  const populations = findPopulationMatches(source);
  const numbers = extractNumbers(source);
  const quotes = extractQuotes(source);

  let level = 1;
  if (certainty.length > 0) level = 5;
  else if (causal.length > 0) level = 4;
  else if (hedgedCausal.length > 0) level = 3;
  else if (association.length > 0) level = 2;
  else if (hedges.length > 0) level = 3;

  const triggers = [];
  const pushTriggers = (matches, kind) => {
    for (const m of matches) {
      triggers.push({ start: m.start, end: m.end, surface: m.surface, phrase: m.phrase, kind, severity: kind === 'certainty' || kind === 'causal' ? 'high' : 'medium' });
    }
  };
  pushTriggers(certainty, 'certainty');
  pushTriggers(causal, 'causal');
  pushTriggers(hedgedCausal, 'hedged-causal');
  pushTriggers(association, 'association');
  if (association.length === 0 && hedgedCausal.length === 0 && certainty.length === 0 && causal.length === 0) pushTriggers(hedges, 'hedge');
  pushTriggers(scope, 'scope');
  for (const p of populations) {
    triggers.push({ start: p.start, end: p.end, surface: p.surface, phrase: p.phrase, kind: `population-${p.category}`, severity: 'medium' });
  }
  for (const q of quotes) {
    triggers.push({ start: q.innerStart, end: q.innerEnd, surface: q.text, kind: 'quote', severity: 'medium' });
  }
  for (const n of numbers) {
    triggers.push({ start: n.start, end: n.end, surface: n.raw, kind: 'number', severity: 'low' });
  }

  return {
    text: source,
    level,
    certainty,
    causal,
    hedgedCausal,
    association,
    hedges,
    scope,
    populations,
    categories: {
      humanGeneral: populations.filter((p) => p.category === 'human_general'),
      humanGroup: populations.filter((p) => p.category === 'human_group'),
      animal: populations.filter((p) => p.category === 'animal'),
      inVitro: populations.filter((p) => p.category === 'in_vitro')
    },
    numbers,
    quotes,
    triggers,
    negatedLinks,
    hasNegatedLink: negatedLinks.length > 0 && causal.length === 0 && hedgedCausal.length === 0 && association.length === 0,
    hasCausal: causal.length > 0 || hedgedCausal.length > 0,
    hasUnhedgedCausal: causal.length > 0
  };
}
