import assert from 'node:assert/strict';
import test from 'node:test';
import { extractQuotes } from '../src/engine/claim.ts';
import { matchQuotes } from '../src/engine/quote.ts';

const SOURCE =
  'In a randomized controlled trial of 480 adults, a text-message reminder program reduced missed appointments by 18% compared with usual care.';

test('exact quotes match despite trailing punctuation differences', () => {
  const quotes = extractQuotes('The trial reported that the program "reduced missed appointments by 18%."');
  const [match] = matchQuotes(quotes, SOURCE);
  assert.equal(match.status, 'exact');
  assert.equal(match.overlap, 1);
});

test('close paraphrases are flagged as paraphrase', () => {
  const quotes = extractQuotes('The trial found that the program "reduced missed appointments by about 18 percent."');
  const [match] = matchQuotes(quotes, SOURCE);
  assert.equal(match.status, 'paraphrase');
});

test('quotes that are not in the passage are flagged as missing', () => {
  const quotes = extractQuotes(
    'Researchers wrote that "participants cancelled at least one visit because of the reminders."'
  );
  const [match] = matchQuotes(quotes, SOURCE);
  assert.equal(match.status, 'missing');
});
