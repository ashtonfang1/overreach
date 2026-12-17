// Combine claim and source analyses into a verdict, issues, and highlights.

import { analyzeClaim } from './claim.ts';
import { LEVEL_LABELS, SEVERITY_WEIGHT } from './lexicon.ts';
import { matchQuotes } from './quote.ts';
import { analyzeSource } from './source.ts';
import { extractNumbers, mergeSpans } from './text.ts';
import type { AuditIssue, AuditResult, ClaimAnalysis, PhraseMatch, Severity, Verdict, VerdictTone } from './types.ts';

const SEVERITY_ORDER: Record<Severity, number> = { high: 0, medium: 1, low: 2 };

export function withArticle(label: string): string {
  const first = String(label || '')
    .trim()
    .toLowerCase();
  const article = /^[aeiou]/.test(first) ? 'an' : 'a';
  return `${article} ${label}`;
}

function firstSurface(matches: readonly PhraseMatch[] | null | undefined): string {
  return matches && matches.length > 0 ? matches[0].surface : '';
}

function claimLabel(kind: string): string {
  const labels: Record<string, string> = {
    certainty: 'Certainty wording',
    causal: 'Causal verb',
    'hedged-causal': 'Cautious causal verb',
    association: 'Association wording',
    hedge: 'Hedge word',
    scope: 'Broad scope word',
    quote: 'Quoted words',
    number: 'Number'
  };
  if (String(kind).startsWith('population-')) return 'Population word';
  return labels[kind] || 'Cue';
}

/**
 * Audit a claim against a source passage.
 */
export function auditClaimAndSource(claimText: string, sourceText: string): AuditResult {
  const claim = analyzeClaim(claimText);
  const source = analyzeSource(sourceText);
  const quotes = matchQuotes(claim.quotes, source.text);
  const issues: AuditIssue[] = [];

  const designQuote = source.designHit && source.designHit.hits.length > 0 ? source.designHit.hits[0].surface : '';
  const sampleQuote = source.sampleText || '';
  const humanClaim = claim.categories.humanGeneral.length + claim.categories.humanGroup.length > 0;
  const animalClaim = claim.categories.animal.length > 0;
  const labClaim = claim.categories.inVitro.length > 0;

  // 1. Passage with no study details or findings.
  const sourceUnclear = source.design === 'unknown' && !source.hasFinding;
  if (sourceUnclear) {
    issues.push({
      code: 'SOURCE_UNCLEAR',
      severity: 'medium',
      title: 'Passage does not describe a study or result',
      detail:
        'The passage does not name a study design or report a finding, so there is not enough information to judge the claim.',
      claimQuote: '',
      sourceQuote: source.text.slice(0, 90) + (source.text.length > 90 ? '...' : '')
    });
  }

  // 2. Claim says there is an effect, source reports no effect.
  const contradictionCue =
    firstSurface(claim.causal) ||
    firstSurface(claim.hedgedCausal) ||
    firstSurface(claim.association) ||
    (claim.level >= 3 ? claim.text : '');
  const hasContradiction =
    !claim.hasNegatedLink &&
    source.hasNoEffect &&
    Boolean(contradictionCue) &&
    (claim.hasCausal || claim.association.length > 0 || claim.level >= 3);
  if (hasContradiction) {
    issues.push({
      code: 'CONTRADICTS_SOURCE',
      severity: 'high',
      title: 'Claim points the other way',
      detail: `The passage reports no significant effect or association ("${firstSurface(source.noEffectHits)}"), but the claim says there is one.`,
      claimQuote: contradictionCue,
      sourceQuote: firstSurface(source.noEffectHits)
    });
  }

  // 3. Causal wording from a design that cannot support it.
  const causalAllowedInAnimalModel = source.species === 'animal' && animalClaim && !humanClaim;
  const causalAllowedInLabModel = source.species === 'in_vitro' && labClaim && !humanClaim;
  if (
    !hasContradiction &&
    !sourceUnclear &&
    claim.hasCausal &&
    !source.canSupportCausal &&
    !causalAllowedInAnimalModel &&
    !causalAllowedInLabModel
  ) {
    const unhedged = claim.hasUnhedgedCausal;
    const trigger = unhedged ? claim.causal[0] : claim.hedgedCausal[0];
    issues.push({
      code: 'CAUSAL_OVERREACH',
      severity: unhedged ? 'high' : 'medium',
      title: 'Causal wording outruns the design',
      detail: unhedged
        ? `The claim says "${trigger.surface}". ${sentenceCase(withArticle(source.designLabel))} can show an association; it cannot show cause and effect.`
        : `The claim says "${trigger.surface}" after a hedge. Even "may cause" goes beyond what ${withArticle(source.designLabel)} can test. Use "may be associated with".`,
      claimQuote: trigger.surface,
      sourceQuote: designQuote || source.designLabel
    });
  }

  // 4. Certainty words beyond the support level.
  if (!hasContradiction && !sourceUnclear && claim.certainty.length > 0 && source.supportLevel < 5) {
    const trigger = claim.certainty[0];
    issues.push({
      code: 'CERTAINTY_OVERREACH',
      severity: 'high',
      title: 'Certainty words go past the evidence',
      detail: `The claim uses "${trigger.surface}". The passage can support at most: ${LEVEL_LABELS[source.supportLevel]} (${source.designLabel}).`,
      claimQuote: trigger.surface,
      sourceQuote: designQuote || source.designLabel
    });
  }

  // 5. Population or species leap.
  let populationQuote = '';
  if (humanClaim && source.species === 'animal') {
    populationQuote = firstSurface(claim.categories.humanGeneral) || firstSurface(claim.categories.humanGroup);
    issues.push({
      code: 'POPULATION_LEAP',
      severity: 'high',
      title: 'The claim jumps from animals to people',
      detail: `The claim describes people, but the passage studies ${source.speciesLabel}${source.sampleText ? ` (${source.sampleText})` : ''}.`,
      claimQuote: populationQuote,
      sourceQuote: sampleQuote || source.speciesLabel
    });
  } else if (humanClaim && source.species === 'in_vitro') {
    populationQuote = firstSurface(claim.categories.humanGeneral) || firstSurface(claim.categories.humanGroup);
    issues.push({
      code: 'POPULATION_LEAP',
      severity: 'high',
      title: 'The claim jumps from cells to people',
      detail: 'The claim describes people, but the passage is a cell or lab study, not a study in people.',
      claimQuote: populationQuote,
      sourceQuote: sampleQuote || source.speciesLabel
    });
  } else if (animalClaim && source.species === 'human') {
    populationQuote = firstSurface(claim.categories.animal);
    issues.push({
      code: 'POPULATION_LEAP',
      severity: 'high',
      title: 'The claim names animals, but the passage studies people',
      detail: `The claim refers to ${populationQuote}, but the passage studies people${source.sampleText ? ` (${source.sampleText})` : ''}.`,
      claimQuote: populationQuote,
      sourceQuote: sampleQuote || source.speciesLabel
    });
  } else if (labClaim && source.species === 'human') {
    populationQuote = firstSurface(claim.categories.inVitro);
    issues.push({
      code: 'POPULATION_LEAP',
      severity: 'high',
      title: 'The claim describes cells, but the passage studies people',
      detail: `The claim refers to ${populationQuote}, but the passage studies people${source.sampleText ? ` (${source.sampleText})` : ''}.`,
      claimQuote: populationQuote,
      sourceQuote: sampleQuote || source.speciesLabel
    });
  }

  // 6. Scope: broad absolute words or "people" for a narrow sample.
  const certaintyWords = new Set(['always', 'never', 'completely', 'totally']);
  const scopeHits = claim.scope.filter((s) => !certaintyWords.has(s.phrase.toLowerCase()));
  let scopeIssue: AuditIssue | null = null;
  const scopeAllowed = !sourceUnclear && !hasContradiction;
  if (scopeAllowed && scopeHits.length > 0 && source.design !== 'synthesis') {
    scopeIssue = {
      code: 'SCOPE_OVERREACH',
      severity: 'medium',
      title: 'The claim covers more than the study did',
      detail: source.sampleText
        ? `The claim uses "${scopeHits[0].surface}", but the passage studies ${source.sampleText}.`
        : `The claim uses "${scopeHits[0].surface}", but one ${source.designLabel} cannot cover every case.`,
      claimQuote: scopeHits[0].surface,
      sourceQuote: sampleQuote || designQuote || source.designLabel
    };
  } else if (
    scopeAllowed &&
    !scopeIssue &&
    source.species === 'human' &&
    source.sampleText &&
    claim.categories.humanGeneral.length > 0 &&
    !humanClaimNarrowOnly(claim)
  ) {
    const broad = firstSurface(claim.categories.humanGeneral);
    scopeIssue = {
      code: 'SCOPE_OVERREACH',
      severity: 'medium',
      title: 'The claim covers more people than the study did',
      detail: `The passage studies ${source.sampleText}. The claim refers to "${broad}". Keep the finding inside the group that was studied.`,
      claimQuote: broad,
      sourceQuote: sampleQuote
    };
  }
  if (scopeIssue) issues.push(scopeIssue);

  // 7. Quotes.
  for (const quote of quotes) {
    if (quote.status === 'missing') {
      issues.push({
        code: 'QUOTE_NOT_FOUND',
        severity: 'high',
        title: 'Quoted words are not in the passage',
        detail: `"${quote.text}" does not appear in the passage. Quotation marks promise exact words. Remove them or copy the exact wording.`,
        claimQuote: quote.text,
        sourceQuote: ''
      });
    } else if (quote.status === 'paraphrase') {
      issues.push({
        code: 'QUOTE_PARAPHRASE',
        severity: 'medium',
        title: 'Quotation is a close paraphrase, not exact',
        detail: `"${quote.text}" is close to the passage but not word for word. Remove the quotation marks or quote exactly.`,
        claimQuote: quote.text,
        sourceQuote: ''
      });
    }
  }

  // 8. Numbers in the claim that are absent from the passage.
  const sourceNumberValues = new Set(extractNumbers(source.text).map((n) => n.value));
  const flaggedNumbers = new Set<string>();
  for (const num of claim.numbers) {
    if (sourceUnclear || hasContradiction) break;
    if (sourceNumberValues.has(num.value) || flaggedNumbers.has(num.value)) continue;
    flaggedNumbers.add(num.value);
    issues.push({
      code: 'NUMBER_NOT_FOUND',
      severity: 'medium',
      title: 'A number is missing from the passage',
      detail: `The claim includes ${num.raw}, which does not appear in the passage. Check the full paper before keeping it.`,
      claimQuote: num.raw,
      sourceQuote: ''
    });
    if (flaggedNumbers.size >= 2) break;
  }

  // 9. Study design is not named, even though a result is reported.
  if (source.design === 'unknown' && source.hasFinding) {
    issues.push({
      code: 'DESIGN_UNCLEAR',
      severity: 'low',
      title: 'Study design is not named',
      detail:
        'The passage reports a result but does not name the study design. Check how the study was done before using causal wording.',
      claimQuote: '',
      sourceQuote: source.text.slice(0, 90)
    });
  }

  issues.sort((a, b) => SEVERITY_ORDER[a.severity] - SEVERITY_ORDER[b.severity]);

  const gap = Math.max(0, claim.level - source.supportLevel);
  const hasHigh = issues.some((i) => i.severity === 'high');
  const hasMedium = issues.some((i) => i.severity === 'medium');
  const mediumCodes = new Set(issues.filter((i) => i.severity === 'medium').map((i) => i.code));
  const wordingMedium = ['CAUSAL_OVERREACH', 'SCOPE_OVERREACH', 'SOURCE_UNCLEAR'].some((c) => mediumCodes.has(c));
  const modelAligned =
    !hasHigh &&
    !hasMedium &&
    ((source.species === 'animal' && animalClaim && !humanClaim) ||
      (source.species === 'in_vitro' && labClaim && !humanClaim));

  let verdict: Verdict;
  if (hasContradiction) verdict = 'Contradicts source';
  else if (sourceUnclear) verdict = 'Not enough evidence to tell';
  else if (hasHigh || gap >= 2) verdict = 'Overreach';
  else if ((gap === 1 && !modelAligned) || wordingMedium) verdict = 'Needs hedging';
  else if (hasMedium) verdict = 'Needs a check';
  else if (
    issues.length === 0 &&
    source.caveats.length === 0 &&
    source.design !== 'unknown' &&
    source.supportLevel >= 4
  )
    verdict = 'Supported';
  else if (gap <= 0 || modelAligned) verdict = 'Supported with limits';
  else verdict = 'Needs hedging';

  let penalty = issues.reduce((sum, issue) => sum + (SEVERITY_WEIGHT[issue.severity] || 0), 0);
  penalty += (modelAligned ? 0 : gap) * 8;
  if (sourceUnclear) penalty = Math.max(penalty, 55);
  if (hasContradiction) penalty = Math.max(penalty, 75);
  const score = Math.max(0, Math.min(100, Math.round(100 - penalty)));

  const claimSegments = mergeSpans(
    claim.text,
    claim.triggers.map((t) => ({ ...t, label: claimLabel(t.kind) }))
  );
  const sourceSegments = mergeSpans(source.text, source.signals);

  return {
    claim,
    source,
    quotes,
    issues,
    verdict,
    gap,
    score,
    claimSegments,
    sourceSegments
  };
}

function sentenceCase(value: string): string {
  const s = String(value || '');
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function humanClaimNarrowOnly(claim: ClaimAnalysis): boolean {
  return claim.categories.humanGeneral.length === 0 && claim.categories.humanGroup.length > 0;
}

export function verdictTone(verdict: Verdict | string): VerdictTone {
  switch (verdict) {
    case 'Supported':
      return 'supported';
    case 'Supported with limits':
      return 'limited';
    case 'Needs hedging':
    case 'Needs a check':
      return 'caution';
    case 'Not enough evidence to tell':
      return 'unknown';
    default:
      return 'overreach';
  }
}
