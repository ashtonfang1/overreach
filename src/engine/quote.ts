// Quote matching between claim and source.

import { normalizeWhitespace } from './text.ts';
import type { ExtractedQuote, MatchedQuote } from './types.ts';

function tokenize(text: string): string[] {
  return normalizeWhitespace(text)
    .toLowerCase()
    .replace(/[^a-z0-9%.\s-]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

function normalizeForMatch(text: string): string {
  return normalizeWhitespace(text)
    .toLowerCase()
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[.,;:!?]+$/g, '');
}

/**
 * Compare each quoted string in the claim against the source.
 * Returns states: exact, paraphrase, or missing.
 */
export function matchQuotes(quotes: readonly ExtractedQuote[] | null | undefined, sourceText: string): MatchedQuote[] {
  const normalizedSource = normalizeForMatch(sourceText);
  return (quotes || []).map((quote): MatchedQuote => {
    const normalizedQuote = normalizeForMatch(quote.text);
    if (normalizedQuote.length > 0 && normalizedSource.includes(normalizedQuote)) {
      return { ...quote, status: 'exact', overlap: 1 };
    }
    const quoteTokens = tokenize(quote.text);
    const sourceTokens = new Set(tokenize(sourceText));
    const matched = quoteTokens.filter((t) => sourceTokens.has(t)).length;
    const overlap = quoteTokens.length > 0 ? matched / quoteTokens.length : 0;
    if (overlap >= 0.85) return { ...quote, status: 'exact', overlap };
    if (overlap >= 0.55) return { ...quote, status: 'paraphrase', overlap };
    return { ...quote, status: 'missing', overlap };
  });
}
