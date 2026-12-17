// Shared text helpers. Pure functions, no DOM access.

import {
  ANIMAL_TERMS,
  CAVEAT_RULES,
  CERTAINTY_CUES,
  CAUSAL_CUES,
  DESIGN_RULES,
  FINDING_CUES,
  HEDGE_CUES,
  IN_VITRO_TERMS,
  NO_EFFECT_CUES,
  POPULATION_CATEGORIES,
  SAMPLE_NOUNS
} from './lexicon.js';

export function escapeRegex(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function normalizeWhitespace(text) {
  return String(text || '')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Find phrase matches with word boundaries. Longer phrases win when they overlap.
 * @param {string} text
 * @param {string[]} phrases
 * @returns {{start:number,end:number,phrase:string,surface:string}[]}
 */
export function findPhraseMatches(text, phrases) {
  const haystack = String(text || '');
  const sorted = [...new Set(phrases)].sort((a, b) => b.length - a.length);
  const found = [];
  for (const phrase of sorted) {
    const body = escapeRegex(phrase).replace(/\s+/g, '\\s+');
    const regex = new RegExp(`(?<![A-Za-z0-9])${body}(?![A-Za-z0-9])`, 'gi');
    let match;
    while ((match = regex.exec(haystack)) !== null) {
      found.push({
        start: match.index,
        end: match.index + match[0].length,
        phrase: phrase.toLowerCase(),
        surface: match[0]
      });
      if (match[0].length === 0) regex.lastIndex += 1;
    }
  }
  // Prefer earlier, then longer, non-overlapping matches.
  found.sort((a, b) => a.start - b.start || b.end - b.start);
  const selected = [];
  for (const item of found) {
    const overlaps = selected.some((s) => item.start < s.end && item.end > s.start);
    if (!overlaps) selected.push(item);
  }
  return selected;
}

/**
 * True when a cue is directly preceded by a negation within a short window.
 */
export function isNegated(text, startIndex) {
  const before = String(text || '').slice(Math.max(0, startIndex - 42), startIndex).toLowerCase();
  return /(?:\b(?:not|no|never|without|neither|nor|cannot|can't|don't|doesn't|didn't|isn't|aren't|wasn't|weren't|won't|wouldn't|couldn't|shouldn't)\b|n't\b)(?:\s+[a-z']+){0,2}\s*$/.test(
    before
  );
}

/**
 * True when a hedge appears just before a cue (for example "may cause").
 */
export function isHedgedBefore(text, startIndex) {
  const before = String(text || '').slice(Math.max(0, startIndex - 38), startIndex).toLowerCase();
  return /(?:\b(?:may|might|could|can|suggests?|indicates?|likely|possibly|potentially|probably|appears?\s+to|seems?\s+to)\b)(?:\s+[a-z']+){0,2}\s*$/.test(
    before
  );
}

/**
 * Extract numbers with optional percent markers. Years are skipped.
 */
export function extractNumbers(text) {
  const haystack = String(text || '');
  const regex = /\b\d[\d,]*(?:\.\d+)?\s*(?:%|percent\b|percentage points?\b)?/gi;
  const results = [];
  let match;
  while ((match = regex.exec(haystack)) !== null) {
    const raw = match[0].trim();
    const isPercent = /%|percent|percentage/i.test(raw);
    const value = raw.replace(/,/g, '').replace(/\s*(?:%|percent|percentage points?).*$/i, '');
    if (!isPercent && /^\d{4}$/.test(value)) {
      const year = Number(value);
      if (year >= 1900 && year <= 2099) continue;
    }
    results.push({
      raw,
      value: isPercent ? `${value}%` : value,
      start: match.index,
      end: match.index + match[0].length,
      isPercent
    });
  }
  return results;
}

/**
 * Pull a sample description like "2,140 high school students" or "24 mice".
 */
export function extractSample(text) {
  const haystack = String(text || '');
  const nounGroup = SAMPLE_NOUNS.map(escapeRegex).join('|');
  const stop = new Set([
    'of',
    'in',
    'with',
    'who',
    'and',
    'the',
    'a',
    'an',
    'to',
    'from',
    'for',
    'at',
    'on',
    'by',
    'were',
    'was',
    'are',
    'is',
    'that',
    'which',
    'who',
    'among',
    'across',
    'including',
    'aged',
    'about',
    'than',
    'as',
    'after',
    'before',
    'during',
    'into',
    'over',
    'under',
    'their',
    'his',
    'her',
    'its',
    'our',
    'these',
    'those',
    'this'
  ]);
  const regex = new RegExp(`\\b(\\d[\\d,]*(?:\\.\\d+)?)\\s+((?:[A-Za-z][A-Za-z-]*\\s+){0,3})(${nounGroup})\\b`, 'gi');
  const candidates = [];
  let match;
  while ((match = regex.exec(haystack)) !== null) {
    const rawNumber = match[1];
    const modifierWords = match[2].trim().split(/\s+/).filter(Boolean);
    let keptModifiers = [];
    for (let i = modifierWords.length - 1; i >= 0; i -= 1) {
      const w = modifierWords[i];
      if (stop.has(w.toLowerCase())) break;
      keptModifiers.unshift(w);
      if (keptModifiers.length >= 2) break;
    }
    // Do not treat a lone article or stop word as a modifier.
    const modifier = keptModifiers.join(' ');
    const sampleText = [rawNumber, modifier, match[3]].filter(Boolean).join(' ').replace(/\s+/g, ' ').trim();
    const start = match.index + match[0].indexOf(rawNumber);
    const end = start + sampleText.length;
    candidates.push({
      sampleSize: Number(rawNumber.replace(/,/g, '')),
      sampleText,
      start,
      end,
      noun: match[3].toLowerCase()
    });
  }
  // Prefer a candidate in the first 260 characters (usually the methods sentence).
  if (candidates.length === 0) return null;
  const early = candidates.find((c) => c.start <= 260);
  return early || candidates[0];
}

/**
 * Find population term matches with categories. Longer phrases win.
 */
export function findPopulationMatches(text) {
  const all = [];
  for (const [category, phrases] of Object.entries(POPULATION_CATEGORIES)) {
    const matches = findPhraseMatches(text, phrases);
    for (const match of matches) all.push({ ...match, category });
  }
  // Re-run selection by length over combined list.
  all.sort((a, b) => a.start - b.start || b.end - b.start);
  const selected = [];
  for (const item of all) {
    if (!selected.some((s) => item.start < s.end && item.end > s.start)) selected.push(item);
  }
  return selected;
}

/**
 * Find caveat matches with labels and level caps.
 */
export function findCaveats(text) {
  const matches = [];
  for (const rule of CAVEAT_RULES) {
    const hits = findPhraseMatches(text, rule.phrases);
    if (hits.length > 0) {
      matches.push({
        key: rule.key,
        label: rule.label,
        capLevel: rule.capLevel,
        blocksCausal: rule.blocksCausal,
        hits
      });
    }
  }
  return matches;
}

/**
 * Find the first design rule whose phrases or species appear in the passage.
 */
export function detectDesign(text) {
  const haystack = String(text || '');
  for (const rule of DESIGN_RULES) {
    if (rule.key === 'animal') {
      const hits = findPhraseMatches(haystack, ANIMAL_TERMS);
      if (hits.length > 0) {
        return {
          key: 'animal',
          label: rule.label,
          shortLabel: rule.shortLabel,
          baseLevel: rule.baseLevel,
          hits
        };
      }
      continue;
    }
    const hits = findPhraseMatches(haystack, rule.phrases);
    if (hits.length > 0) {
      const causalHits = rule.causalWith ? findPhraseMatches(haystack, rule.causalWith) : [];
      const hasRandomized = /randomi[sz]ed|\brct\b|clinical trial|controlled trial/i.test(haystack);
      const baseLevel = rule.key === 'synthesis' && (causalHits.length > 0 || hasRandomized) ? rule.supportMaxWithCausal : rule.baseLevel;
      return {
        key: rule.key,
        label: rule.label,
        shortLabel: rule.shortLabel,
        baseLevel,
        hits,
        randomized: rule.key === 'rct' || (rule.key === 'synthesis' && (causalHits.length > 0 || hasRandomized))
      };
    }
  }
  return null;
}

export function findFirst(field, phrases, text) {
  const hits = findPhraseMatches(text, phrases);
  return hits.length > 0 ? hits : [];
}

export { CERTAINTY_CUES, CAUSAL_CUES, HEDGE_CUES, NO_EFFECT_CUES, FINDING_CUES, ANIMAL_TERMS, IN_VITRO_TERMS, CAVEAT_RULES };

/**
 * Merge overlapping highlight spans into a list of non-overlapping ranges.
 * Priority: high > medium > low, then earlier, then longer.
 */
export function mergeSpans(text, spans, priority = { high: 3, medium: 2, low: 1 }) {
  const clean = (spans || [])
    .filter((s) => s && Number.isFinite(s.start) && Number.isFinite(s.end) && s.end > s.start)
    .map((s) => ({ ...s, priority: priority[s.severity] || 1 }));
  clean.sort((a, b) => b.priority - a.priority || a.start - b.start || b.end - a.end);
  const kept = [];
  for (const span of clean) {
    if (!kept.some((k) => span.start < k.end && span.end > k.start)) kept.push(span);
  }
  kept.sort((a, b) => a.start - b.start);
  const segments = [];
  let cursor = 0;
  const source = String(text || '');
  for (const span of kept) {
    if (span.start > cursor) segments.push({ type: 'text', text: source.slice(cursor, span.start) });
    segments.push({ type: span.kind || 'mark', text: source.slice(span.start, span.end), label: span.label, severity: span.severity });
    cursor = span.end;
  }
  if (cursor < source.length) segments.push({ type: 'text', text: source.slice(cursor) });
  return segments;
}
