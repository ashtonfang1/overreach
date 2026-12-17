// Calibrated rewrite generator. Deterministic templates; never invents statistics.

import { LEVEL_LABELS } from './lexicon.ts';
import type { AuditResult, ClaimAnalysis, MatchedQuote, Rewrite, RewriteEdit, SourceAnalysis } from './types.ts';

const CAUSAL_PAST: Record<string, string> = {
  causes: 'caused',
  cause: 'caused',
  caused: 'caused',
  causing: 'causing',
  reduces: 'reduced',
  reduce: 'reduced',
  reduced: 'reduced',
  increases: 'increased',
  increase: 'increased',
  increased: 'increased',
  improves: 'improved',
  improve: 'improved',
  improved: 'improved',
  prevents: 'prevented',
  prevent: 'prevented',
  prevented: 'prevented',
  boosts: 'boosted',
  boost: 'boosted',
  boosted: 'boosted',
  drives: 'drove',
  drove: 'drove',
  protects: 'protected',
  protect: 'protected',
  protected: 'protected',
  triggers: 'triggered',
  trigger: 'triggered',
  triggered: 'triggered',
  promotes: 'promoted',
  promote: 'promoted',
  promoted: 'promoted',
  inhibits: 'inhibited',
  inhibit: 'inhibited',
  inhibited: 'inhibited',
  strengthens: 'strengthened',
  strengthen: 'strengthened',
  strengthened: 'strengthened',
  weakens: 'weakened',
  weaken: 'weakened',
  weakened: 'weakened',
  worsens: 'worsened',
  worsen: 'worsened',
  worsened: 'worsened',
  lowers: 'lowered',
  lower: 'lowered',
  lowered: 'lowered',
  raises: 'raised',
  raise: 'raised',
  raised: 'raised',
  cuts: 'cut',
  cut: 'cut',
  slows: 'slowed',
  slow: 'slowed',
  slowed: 'slowed',
  stops: 'stopped',
  stop: 'stopped',
  stopped: 'stopped',
  blocks: 'blocked',
  block: 'blocked',
  blocked: 'blocked',
  kills: 'killed',
  kill: 'killed',
  killed: 'killed',
  reverses: 'reversed',
  reverse: 'reversed',
  reversed: 'reversed',
  makes: 'made',
  impacts: 'affected',
  impacted: 'affected',
  affects: 'affected',
  affected: 'affected',
  'leads to': 'led to',
  'lead to': 'led to',
  'led to': 'led to',
  'results in': 'resulted in',
  'resulted in': 'resulted in',
  'result in': 'resulted in',
  'contributes to': 'contributed to',
  'contributed to': 'contributed to',
  'contribute to': 'contributed to'
};

const CAUSAL_ASSOCIATION: Record<string, { replacement: string; text: string }> = {
  causes: { replacement: 'associated with', text: 'was associated with' },
  cause: { replacement: 'associated with', text: 'was associated with' },
  caused: { replacement: 'associated with', text: 'was associated with' },
  causing: { replacement: 'associated with', text: 'was associated with' },
  reduces: { replacement: 'associated with lower', text: 'was associated with lower' },
  reduce: { replacement: 'associated with lower', text: 'was associated with lower' },
  reduced: { replacement: 'associated with lower', text: 'was associated with lower' },
  increases: { replacement: 'associated with higher', text: 'was associated with higher' },
  increase: { replacement: 'associated with higher', text: 'was associated with higher' },
  increased: { replacement: 'associated with higher', text: 'was associated with higher' },
  improves: { replacement: 'associated with better', text: 'was associated with better' },
  improve: { replacement: 'associated with better', text: 'was associated with better' },
  improved: { replacement: 'associated with better', text: 'was associated with better' },
  worsens: { replacement: 'associated with worse', text: 'was associated with worse' },
  worsen: { replacement: 'associated with worse', text: 'was associated with worse' },
  worsened: { replacement: 'associated with worse', text: 'was associated with worse' },
  prevents: { replacement: 'associated with lower rates of', text: 'was associated with lower rates of' },
  prevent: { replacement: 'associated with lower rates of', text: 'was associated with lower rates of' },
  prevented: { replacement: 'associated with lower rates of', text: 'was associated with lower rates of' },
  protects: { replacement: 'associated with lower risk of', text: 'was associated with lower risk of' },
  protect: { replacement: 'associated with lower risk of', text: 'was associated with lower risk of' },
  protected: { replacement: 'associated with lower risk of', text: 'was associated with lower risk of' },
  boosts: { replacement: 'associated with higher', text: 'was associated with higher' },
  boost: { replacement: 'associated with higher', text: 'was associated with higher' },
  boosted: { replacement: 'associated with higher', text: 'was associated with higher' },
  lowers: { replacement: 'associated with lower', text: 'was associated with lower' },
  lower: { replacement: 'associated with lower', text: 'was associated with lower' },
  lowered: { replacement: 'associated with lower', text: 'was associated with lower' },
  raises: { replacement: 'associated with higher', text: 'was associated with higher' },
  raise: { replacement: 'associated with higher', text: 'was associated with higher' },
  raised: { replacement: 'associated with higher', text: 'was associated with higher' },
  cuts: { replacement: 'associated with lower', text: 'was associated with lower' },
  cut: { replacement: 'associated with lower', text: 'was associated with lower' },
  slows: { replacement: 'associated with slower', text: 'was associated with slower' },
  slow: { replacement: 'associated with slower', text: 'was associated with slower' },
  slowed: { replacement: 'associated with slower', text: 'was associated with slower' },
  stops: { replacement: 'associated with lower', text: 'was associated with lower' },
  stop: { replacement: 'associated with lower', text: 'was associated with lower' },
  stopped: { replacement: 'associated with lower', text: 'was associated with lower' },
  blocks: { replacement: 'associated with lower', text: 'was associated with lower' },
  block: { replacement: 'associated with lower', text: 'was associated with lower' },
  blocked: { replacement: 'associated with lower', text: 'was associated with lower' },
  kills: { replacement: 'associated with lower', text: 'was associated with lower' },
  kill: { replacement: 'associated with lower', text: 'was associated with lower' },
  killed: { replacement: 'associated with lower', text: 'was associated with lower' },
  reverses: { replacement: 'associated with improvements in', text: 'was associated with improvements in' },
  reverse: { replacement: 'associated with improvements in', text: 'was associated with improvements in' },
  reversed: { replacement: 'associated with improvements in', text: 'was associated with improvements in' },
  makes: { replacement: 'associated with', text: 'was associated with' },
  triggers: { replacement: 'associated with', text: 'was associated with' },
  trigger: { replacement: 'associated with', text: 'was associated with' },
  triggered: { replacement: 'associated with', text: 'was associated with' },
  promotes: { replacement: 'associated with', text: 'was associated with' },
  promote: { replacement: 'associated with', text: 'was associated with' },
  promoted: { replacement: 'associated with', text: 'was associated with' },
  inhibits: { replacement: 'associated with', text: 'was associated with' },
  inhibit: { replacement: 'associated with', text: 'was associated with' },
  inhibited: { replacement: 'associated with', text: 'was associated with' },
  strengthens: { replacement: 'associated with', text: 'was associated with' },
  strengthen: { replacement: 'associated with', text: 'was associated with' },
  strengthened: { replacement: 'associated with', text: 'was associated with' },
  weakens: { replacement: 'associated with', text: 'was associated with' },
  weaken: { replacement: 'associated with', text: 'was associated with' },
  weakened: { replacement: 'associated with', text: 'was associated with' },
  drives: { replacement: 'associated with', text: 'was associated with' },
  drove: { replacement: 'associated with', text: 'was associated with' },
  impacts: { replacement: 'associated with changes in', text: 'was associated with changes in' },
  impacted: { replacement: 'associated with changes in', text: 'was associated with changes in' },
  affects: { replacement: 'associated with changes in', text: 'was associated with changes in' },
  affected: { replacement: 'associated with changes in', text: 'was associated with changes in' },
  'leads to': { replacement: 'associated with', text: 'was associated with' },
  'lead to': { replacement: 'associated with', text: 'was associated with' },
  'led to': { replacement: 'associated with', text: 'was associated with' },
  'results in': { replacement: 'associated with', text: 'was associated with' },
  'resulted in': { replacement: 'associated with', text: 'was associated with' },
  'result in': { replacement: 'associated with', text: 'was associated with' },
  'contributes to': { replacement: 'associated with', text: 'was associated with' },
  'contributed to': { replacement: 'associated with', text: 'was associated with' },
  'contribute to': { replacement: 'associated with', text: 'was associated with' }
};

const CERTAINTY_REPLACEMENTS: [string, string][] = [
  ['proves that', 'suggests that'],
  ['proved that', 'suggested that'],
  ['proven to', 'linked to'],
  ['proves', 'suggests'],
  ['proved', 'suggested'],
  ['proven', 'suggested'],
  ['proof that', 'evidence that'],
  ['proof', 'evidence'],
  ['without a doubt', ''],
  ['without doubt', ''],
  ['no doubt', ''],
  ['definitely', ''],
  ['certainly', ''],
  ['undoubtedly', ''],
  ['conclusively', ''],
  ['completely eliminates', 'may reduce'],
  ['totally eliminates', 'may reduce'],
  ['eliminates', 'may reduce'],
  ['eliminated', 'may have reduced'],
  ['eliminate', 'may reduce'],
  ['completely', ''],
  ['totally', ''],
  ['guarantees', 'may help'],
  ['guaranteed', 'may help'],
  ['guarantee', 'may help'],
  ['cures', 'may help treat'],
  ['cured', 'may have helped treat'],
  ['cure', 'may help treat'],
  ['confirms that', 'suggests that'],
  ['confirms', 'suggests'],
  ['confirm', 'suggest'],
  ['always', ''],
  ['never', 'may not']
];

function escapeRegex(value: unknown): string {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function replacePhrase(text: string, phrase: string, replacement: string): string {
  const regex = new RegExp(`(?<![A-Za-z0-9])${escapeRegex(phrase).replace(/\s+/g, '\\s+')}(?![A-Za-z0-9])`, 'gi');
  return text.replace(regex, replacement);
}

function collapse(text: unknown): string {
  return String(text)
    .replace(/\s+/g, ' ')
    .replace(/\s+([,.;:!?])/g, '$1')
    .replace(/,\s*,/g, ',')
    .trim();
}

function lowerFirst(text: string): string {
  const trimmed = text.trim();
  if (!trimmed) return trimmed;
  const firstWord = trimmed.split(/\s+/)[0].replace(/[^A-Za-z]/g, '');
  if (!firstWord) return trimmed;
  if (firstWord === 'I' || /^[A-Z]{2,}$/.test(firstWord) || /[a-z][A-Z]/.test(firstWord)) return trimmed;
  return trimmed.charAt(0).toLowerCase() + trimmed.slice(1);
}

function capitalize(text: string): string {
  const trimmed = text.trim();
  if (!trimmed) return trimmed;
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}

function pluralSubject(prefix: string): boolean {
  if (/\band\b/i.test(prefix)) return true;
  const words = prefix.trim().split(/\s+/).slice(-3);
  const last = (words[words.length - 1] || '').replace(/[^A-Za-z]/g, '').toLowerCase();
  if (!last) return false;
  if (
    [
      'people',
      'children',
      'mice',
      'women',
      'men',
      'data',
      'they',
      'patients',
      'students',
      'adults',
      'teens',
      'teenagers',
      'workers',
      'users'
    ].includes(last)
  )
    return true;
  if (['this', 'is', 'was', 'has', 'does', 'it', 'that', 'there'].includes(last)) return false;
  return /[^s]s$/.test(last);
}

function softenCertainty(working: string, edits: RewriteEdit[]): string {
  for (const [phrase, replacement] of CERTAINTY_REPLACEMENTS) {
    const regex = new RegExp(`(?<![A-Za-z0-9])${escapeRegex(phrase).replace(/\s+/g, '\\s+')}(?![A-Za-z0-9])`, 'gi');
    if (regex.test(working)) {
      const before = working;
      working = working.replace(regex, (match) => {
        if (!replacement) return '';
        if (match[0] === match[0].toUpperCase() && match.length > 1) {
          return replacement.charAt(0).toUpperCase() + replacement.slice(1);
        }
        return replacement;
      });
      if (before !== working) {
        edits.push({
          from: phrase,
          to: replacement || '(removed)',
          why: `Softens "${phrase}". A single passage can support at most "${LEVEL_LABELS[4]}" or lower, not proof or certainty.`
        });
      }
    }
  }
  return working;
}

function applyAssociationRewrite(working: string, causalWords: readonly string[], edits: RewriteEdit[]): string {
  const sorted = [...causalWords].sort((a, b) => b.length - a.length);
  for (const cue of sorted) {
    const info = CAUSAL_ASSOCIATION[cue];
    if (!info) continue;
    const regex = new RegExp(`(?<![A-Za-z0-9])${escapeRegex(cue).replace(/\s+/g, '\\s+')}(?![A-Za-z0-9])`, 'gi');
    const before = working;
    working = working.replace(regex, (_match: string, offset: number, full: string) => {
      const prefix = full.slice(0, offset);
      const beforeText = prefix.toLowerCase();
      const modalBefore = /\b(?:may|might|could|can)\b(?:\s+(?:also|still|not|well|often)){0,2}\s*$/.test(beforeText);
      if (modalBefore) {
        return `be ${info.replacement}`;
      }
      const be = pluralSubject(prefix) ? 'were' : 'was';
      return info.text.replace(/^was/, be);
    });
    if (before !== working) {
      edits.push({
        from: cue,
        to: info.replacement,
        why: 'The design can show an association, not cause and effect. Choose a verb that matches what the study measured.'
      });
    }
  }
  return working;
}

const HEDGE_FORMS: Record<string, string> = {
  cause: 'may contribute to',
  causes: 'may contribute to',
  caused: 'may contribute to',
  causing: 'may contribute to',
  reduce: 'may reduce',
  reduces: 'may reduce',
  reduced: 'may reduce',
  increase: 'may increase',
  increases: 'may increase',
  increased: 'may increase',
  improve: 'may improve',
  improves: 'may improve',
  improved: 'may improve',
  prevent: 'may help prevent',
  prevents: 'may help prevent',
  prevented: 'may help prevent',
  protect: 'may help protect against',
  protects: 'may help protect against',
  protected: 'may help protect against',
  boost: 'may boost',
  boosts: 'may boost',
  boosted: 'may boost',
  lower: 'may lower',
  lowers: 'may lower',
  lowered: 'may lower',
  raise: 'may raise',
  raises: 'may raise',
  raised: 'may raise',
  cut: 'may cut',
  cuts: 'may cut',
  slow: 'may slow',
  slows: 'may slow',
  slowed: 'may slow',
  stop: 'may stop',
  stops: 'may stop',
  stopped: 'may stop',
  block: 'may block',
  blocks: 'may block',
  blocked: 'may block',
  kill: 'may kill',
  kills: 'may kill',
  killed: 'may kill',
  reverse: 'may reverse',
  reverses: 'may reverse',
  reversed: 'may reverse',
  drive: 'may drive',
  drives: 'may drive',
  drove: 'may drive',
  trigger: 'may trigger',
  triggers: 'may trigger',
  triggered: 'may trigger',
  promote: 'may promote',
  promotes: 'may promote',
  promoted: 'may promote',
  inhibit: 'may inhibit',
  inhibits: 'may inhibit',
  inhibited: 'may inhibit',
  strengthen: 'may strengthen',
  strengthens: 'may strengthen',
  strengthened: 'may strengthen',
  weaken: 'may weaken',
  weakens: 'may weaken',
  weakened: 'may weaken',
  worsen: 'may worsen',
  worsens: 'may worsen',
  worsened: 'may worsen',
  impact: 'may affect',
  impacts: 'may affect',
  impacted: 'may affect',
  affect: 'may affect',
  affects: 'may affect',
  affected: 'may affect',
  'lead to': 'may be linked to',
  'leads to': 'may be linked to',
  'led to': 'may be linked to',
  'result in': 'may be linked to',
  'results in': 'may be linked to',
  'resulted in': 'may be linked to',
  'contribute to': 'may contribute to',
  'contributes to': 'may contribute to',
  'contributed to': 'may contribute to'
};

function addHedgeForGap(
  working: string,
  causalWords: readonly string[],
  edits: RewriteEdit[]
): { working: string; changed: boolean } {
  const sorted = [...causalWords].sort((a, b) => b.length - a.length);
  let changed = false;
  for (const cue of sorted) {
    const hedged = HEDGE_FORMS[cue];
    if (!hedged) continue;
    const regex = new RegExp(`(?<![A-Za-z0-9])${escapeRegex(cue).replace(/\s+/g, '\\s+')}(?![A-Za-z0-9])`, 'gi');
    const before = working;
    working = working.replace(regex, hedged);
    if (before !== working) {
      changed = true;
      edits.push({
        from: cue,
        to: hedged,
        why: 'Adds a hedge because the passage supports a cautious prediction at most, not a firm causal claim.'
      });
    }
  }
  return { working, changed };
}

function applyModelCausalPast(working: string, causalWords: readonly string[], edits: RewriteEdit[]): string {
  const sorted = [...causalWords].sort((a, b) => b.length - a.length);
  for (const cue of sorted) {
    const past = CAUSAL_PAST[cue];
    if (!past) continue;
    const regex = new RegExp(`(?<![A-Za-z0-9])${escapeRegex(cue).replace(/\s+/g, '\\s+')}(?![A-Za-z0-9])`, 'gi');
    const before = working;
    working = working.replace(regex, past);
    if (before !== working) {
      edits.push({
        from: cue,
        to: past,
        why: 'Past tense matches what the study reported, and the wording stays inside the model that was tested.'
      });
    }
  }
  return working;
}

function replacePopulation(
  working: string,
  claim: ClaimAnalysis,
  source: SourceAnalysis,
  edits: RewriteEdit[],
  replacementLabel?: string
): string {
  const speciesLabel = replacementLabel || source.speciesLabel;
  const humanMatches = [...claim.categories.humanGeneral, ...claim.categories.humanGroup].sort(
    (a, b) => b.phrase.length - a.phrase.length
  );
  if (humanMatches.length === 0) return working;
  let changed = false;
  const seen = new Set<string>();
  for (const match of humanMatches) {
    if (seen.has(match.phrase)) continue;
    seen.add(match.phrase);
    const regex = new RegExp(
      `(?<![A-Za-z0-9])${escapeRegex(match.phrase).replace(/\s+/g, '\\s+')}(?![A-Za-z0-9])`,
      'gi'
    );
    const before = working;
    working = working.replace(regex, speciesLabel);
    if (before !== working) {
      changed = true;
      edits.push({
        from: match.surface,
        to: speciesLabel,
        why: `The passage studied ${speciesLabel}, not the group named in the claim.`
      });
    }
  }
  if (changed) {
    // Fix "in mice mice" or duplicated species phrase.
    working = working.replace(new RegExp(`\\b(${escapeRegex(speciesLabel)})\\s+\\1\\b`, 'gi'), '$1');
  }
  return working;
}

function narrowPopulation(working: string, claim: ClaimAnalysis, source: SourceAnalysis, edits: RewriteEdit[]): string {
  if (!source.sampleText || source.species !== 'human') return working;
  const group = source.sampleText.replace(/^\d[\d,.]*\s+/, '').trim();
  if (!group) return working;
  for (const match of claim.categories.humanGeneral) {
    const regex = new RegExp(
      `(?<![A-Za-z0-9])${escapeRegex(match.phrase).replace(/\s+/g, '\\s+')}(?![A-Za-z0-9])`,
      'gi'
    );
    const before = working;
    working = working.replace(regex, group);
    if (before !== working) {
      edits.push({
        from: match.surface,
        to: group,
        why: `Keeps the claim inside the group that was studied (${source.sampleText}).`
      });
    }
  }
  return working;
}

function shortQuote(text: unknown, limit = 46): string {
  const value = String(text || '').trim();
  return value.length > limit ? `${value.slice(0, limit - 1)}...` : value;
}

function stripBadQuotes(working: string, quotes: readonly MatchedQuote[], edits: RewriteEdit[]): string {
  for (const quote of quotes) {
    if (quote.status === 'exact') continue;
    const pattern = new RegExp(`["\\u201C]${escapeRegex(quote.text)}["\\u201D]`);
    if (quote.status === 'missing') {
      const before = working;
      working = working.replace(pattern, '[quotation not found in passage]');
      if (before !== working) {
        edits.push({
          from: `"${shortQuote(quote.text)}"`,
          to: '[quotation not found in passage]',
          why: 'These words do not appear in the passage. Replace them with the exact wording or remove the quotation.'
        });
      }
    } else {
      const before = working;
      working = working.replace(pattern, quote.text);
      if (before !== working) {
        edits.push({
          from: 'quotation marks',
          to: '(removed)',
          why: 'The quoted wording is a close paraphrase, not exact. Paraphrase without quotation marks or quote the exact words.'
        });
      }
    }
  }
  return working;
}

function designPrefix(source: SourceAnalysis): string {
  if (source.design === 'unknown') return '';
  const design = source.designLabel;
  const article = /^[aeiou]/i.test(design) ? 'An' : 'A';
  if (source.sampleText) return `In ${article.toLowerCase()} ${design} of ${source.sampleText}, `;
  return `In ${article.toLowerCase()} ${design}, `;
}

function addScopePrefix(working: string, claim: ClaimAnalysis, source: SourceAnalysis, edits: RewriteEdit[]): string {
  if (/^(in\s+(a|an|one)\b|according to\b)/i.test(working)) return working;
  if (/^the\s+(survey|study|trial|analysis|report|review)\b/i.test(working)) return working;
  const prefix = designPrefix(source);
  if (!prefix) return working;
  if (claim.text.toLowerCase().includes(source.designLabel.toLowerCase())) return working;
  edits.push({
    from: '(no study context)',
    to: prefix.trim().replace(/,$/, ''),
    why: 'Names the study design and sample so readers can see what the finding is based on.'
  });
  return prefix + lowerFirst(working);
}

const CAVEAT_NOTES: Record<string, string> = {
  cannot_establish_causation: 'the study cannot establish cause and effect',
  preliminary: 'the study is preliminary or small',
  self_report: 'the outcomes are self-reported',
  generalizability: 'the findings may have limited generalizability'
};

function caveatFor(source: SourceAnalysis): string {
  switch (source.design) {
    case 'cross_sectional':
      return 'This kind of study can show an association, not cause and effect.';
    case 'cohort':
    case 'case_control':
      return 'This observational study can show an association, not prove cause and effect.';
    case 'qualitative':
      return 'This qualitative study describes experiences; it cannot establish cause and effect.';
    case 'modeling':
      return 'This is a modeling study, not a direct test in people.';
    case 'case_report':
      return 'A single case report cannot establish cause and effect.';
    case 'commentary':
      return 'A commentary cannot establish cause and effect.';
    default:
      return 'The passage does not establish cause and effect.';
  }
}

function sentenceParts(working: string): string {
  let text = collapse(working);
  if (!/[.!?]$/.test(text)) text += '.';
  return capitalize(text);
}

/**
 * Build a calibrated rewrite and a list of edits.
 */
export function buildRewrite(audit: AuditResult): Rewrite {
  const { claim, source, quotes, issues, verdict, gap } = audit;
  const original = claim.text;
  const edits: RewriteEdit[] = [];

  const has = (code: string): boolean => issues.some((i) => i.code === code);

  if (verdict === 'Supported' || verdict === 'Supported with limits') {
    const limitNote =
      source.caveats.length > 0
        ? `No change needed. Keep the passage's limits in view: ${source.caveats
            .map((c) => CAVEAT_NOTES[c.key] || c.label.toLowerCase())
            .join('; ')}.`
        : gap === 0 && verdict === 'Supported with limits'
          ? 'No change needed. The wording fits the passage, but one study is not the whole field.'
          : 'No change needed. The wording matches what the passage supports.';
    return {
      sentence: original,
      edits: [],
      caveat: limitNote,
      supported: true
    };
  }

  if (has('CONTRADICTS_SOURCE')) {
    const reframed = `The passage reports no significant effect or association, so it does not support the claim that ${lowerFirst(
      original.replace(/[.!?]+$/, '')
    )}.`;
    return {
      sentence: sentenceParts(reframed),
      edits: [
        {
          from: original,
          to: 'passage reports no significant effect',
          why: 'The source reports no significant difference. The rewrite states what the passage found instead of repeating the claim.'
        }
      ],
      caveat: 'This rewrite only reflects the passage you pasted. Check the full paper for the outcome and analysis.',
      supported: false
    };
  }

  if (has('SOURCE_UNCLEAR')) {
    let working = stripBadQuotes(original, quotes, edits);
    working = softenCertainty(working, edits);
    if (claim.hasCausal) {
      const words = [...claim.causal, ...claim.hedgedCausal].map((c) => c.phrase);
      working = applyAssociationRewrite(working, words, edits);
    }
    working = sentenceParts(working);
    return {
      sentence: `${working} The available passage does not describe the study design, so this wording is provisional.`,
      edits,
      caveat:
        'The passage does not give enough detail to judge the claim. Read the full paper before keeping strong wording.',
      supported: false
    };
  }

  let working = original;
  working = stripBadQuotes(working, quotes, edits);
  working = softenCertainty(working, edits);
  for (const issue of issues) {
    if (issue.code !== 'NUMBER_NOT_FOUND' || !issue.claimQuote) continue;
    if (working.includes(issue.claimQuote)) {
      working = working.replace(issue.claimQuote, '[number not in passage]');
      edits.push({
        from: issue.claimQuote,
        to: '[number not in passage]',
        why: 'This number does not appear in the passage. Check the full paper and fill in the right value.'
      });
    }
  }

  const humanClaim = claim.categories.humanGeneral.length + claim.categories.humanGroup.length > 0;
  const animalSource = source.species === 'animal';
  const labSource = source.species === 'in_vitro';
  const humanLeap = humanClaim && (animalSource || labSource);
  const animalModelClaim = animalSource && claim.categories.animal.length > 0 && !humanClaim;

  if (humanLeap) {
    working = replacePopulation(working, claim, source, edits, animalSource ? source.speciesLabel : 'lab samples');
  } else if (!animalModelClaim) {
    working = narrowPopulation(working, claim, source, edits);
  }

  const causalWords = [...new Set([...claim.causal, ...claim.hedgedCausal].map((c) => c.phrase))];
  if (causalWords.length > 0) {
    if (humanLeap) {
      working = applyModelCausalPast(working, causalWords, edits);
    } else if (!source.canSupportCausal && !(animalModelClaim || (labSource && claim.categories.inVitro.length > 0))) {
      working = applyAssociationRewrite(working, causalWords, edits);
    } else if (gap > 0 && claim.hasUnhedgedCausal && !has('CAUSAL_OVERREACH') && !animalModelClaim) {
      working = addHedgeForGap(working, causalWords, edits).working;
    }
  }

  // Remove absolute scope words that remain.
  const absoluteReplacements: [string, string][] = [
    ['without exception', ''],
    ['all people', ''],
    ['all humans', ''],
    ['all students', 'students'],
    ['all adults', 'adults'],
    ['all children', 'children'],
    ['all users', 'users'],
    ['all women', 'women'],
    ['all men', 'men'],
    ['every person', 'each person'],
    ['everyone', 'the people in the study'],
    ['everybody', 'the people in the study'],
    ['every ', ''],
    ['most people', 'participants'],
    ['the majority of', 'many'],
    ['entire', ''],
    ['anyone', 'someone']
  ];
  const scopeIssue = has('SCOPE_OVERREACH');
  if (scopeIssue) {
    for (const [phrase, replacement] of absoluteReplacements) {
      const before = working;
      working = replacePhrase(working, phrase, replacement);
      if (before !== working) {
        edits.push({
          from: phrase.trim(),
          to: replacement || '(removed)',
          why: source.sampleText
            ? `Drops the absolute scope word. The passage studied ${source.sampleText}.`
            : 'Drops an absolute scope word that one study cannot support.'
        });
      }
    }
    // Handle "every <noun>" that the fixed phrase list cannot match cleanly.
    const everyMatch = working.match(/\bevery\s+([A-Za-z][A-Za-z-]*)\b/i);
    if (everyMatch) {
      const group =
        source.species === 'human' && source.sampleText ? source.sampleText.replace(/^\d[\d,.]*\s+/, '').trim() : '';
      const replacement = group ? `each of the ${group}` : `each ${everyMatch[1].toLowerCase()}`;
      working = working.replace(/\bevery\s+([A-Za-z][A-Za-z-]*)\b/gi, replacement);
      edits.push({
        from: everyMatch[0],
        to: replacement,
        why: source.sampleText
          ? `Drops the absolute scope word and ties the claim to ${source.sampleText}.`
          : 'Drops an absolute scope word that one study cannot support.'
      });
    }
  }

  // Add design/sample context for causal overreach and species leaps.
  if ((has('CAUSAL_OVERREACH') || humanLeap) && source.design !== 'unknown') {
    working = addScopePrefix(lowerFirst(working), claim, source, edits);
  }

  let caveat = '';
  if (humanLeap) {
    if (animalSource) {
      caveat = `The study was in ${source.speciesLabel}, so the result may not apply to humans.`;
    } else {
      caveat = 'This was a cell or lab study, not a study in people.';
    }
  } else if (has('CAUSAL_OVERREACH')) {
    caveat = caveatFor(source);
  } else if (has('SCOPE_OVERREACH')) {
    caveat = source.sampleText
      ? `This finding comes from ${source.sampleText}; it may not hold for other groups.`
      : 'One study cannot cover every case.';
  } else if (has('NUMBER_NOT_FOUND')) {
    caveat = 'Check any numbers that do not appear in the passage against the full paper.';
  } else if (has('QUOTE_PARAPHRASE')) {
    caveat = 'Quotation marks were removed because the wording is a close paraphrase, not an exact quote.';
  } else if (has('QUOTE_NOT_FOUND')) {
    caveat =
      'The passage does not contain the quoted words. Copy the exact wording or remove the quotation before using this sentence.';
  } else if (gap > 0) {
    caveat = `The wording was brought down from "${LEVEL_LABELS[claim.level]}" to match what the passage supports ("${LEVEL_LABELS[source.supportLevel]}").`;
  }

  let sentence = sentenceParts(working);
  if (caveat) {
    const cleanCaveat = /[.!?]$/.test(caveat) ? caveat : `${caveat}.`;
    const lastWord = sentence.slice(0, -1).split(/\s+/).slice(-1)[0] || '';
    if (!sentence.toLowerCase().includes(cleanCaveat.toLowerCase().slice(0, 35))) {
      if (lastWord.toLowerCase() === 'because') {
        sentence = sentence.replace(/\s*because\.$/i, '.');
      }
      sentence = `${sentence} ${cleanCaveat}`;
    }
  }

  if (edits.length === 0 && sentence === original) {
    edits.push({
      from: original,
      to: sentence,
      why: 'Kept the wording but noted the limits in the passage.'
    });
  }

  return {
    sentence: collapse(sentence),
    edits,
    caveat: caveat || 'Calibrated to the passage you pasted. Read the full paper before publishing.',
    supported: false
  };
}
