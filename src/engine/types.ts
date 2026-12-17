// Shared strict types for the Overreach calibration engine.

export type Severity = 'high' | 'medium' | 'low';
export type Level = 1 | 2 | 3 | 4 | 5;
export type Verdict =
  | 'Supported'
  | 'Supported with limits'
  | 'Needs hedging'
  | 'Needs a check'
  | 'Overreach'
  | 'Contradicts source'
  | 'Not enough evidence to tell';
export type VerdictTone = 'supported' | 'limited' | 'caution' | 'unknown' | 'overreach';
export type Species = 'human' | 'animal' | 'in_vitro' | 'unknown';
export type PopulationCategory = 'human_general' | 'human_group' | 'animal' | 'in_vitro';

export interface PhraseMatch {
  start: number;
  end: number;
  phrase: string;
  surface: string;
}

export interface HedgedPhraseMatch extends PhraseMatch {
  hedged?: boolean;
}

export interface PopulationMatch extends PhraseMatch {
  category: string;
}

export interface NumberMatch {
  raw: string;
  value: string;
  start: number;
  end: number;
  isPercent: boolean;
}

export interface ExtractedQuote {
  text: string;
  start: number;
  end: number;
  innerStart: number;
  innerEnd: number;
}

export type QuoteStatus = 'exact' | 'paraphrase' | 'missing';

export interface MatchedQuote extends ExtractedQuote {
  status: QuoteStatus;
  overlap: number;
}

export interface SampleInfo {
  sampleSize: number;
  sampleText: string;
  start: number;
  end: number;
  noun: string;
}

export interface ClaimTrigger {
  start: number;
  end: number;
  surface: string;
  phrase?: string;
  kind: string;
  severity: Severity;
}

export interface ClaimCategories {
  humanGeneral: PopulationMatch[];
  humanGroup: PopulationMatch[];
  animal: PopulationMatch[];
  inVitro: PopulationMatch[];
}

export interface ClaimAnalysis {
  text: string;
  level: Level;
  certainty: PhraseMatch[];
  causal: PhraseMatch[];
  hedgedCausal: HedgedPhraseMatch[];
  association: PhraseMatch[];
  hedges: PhraseMatch[];
  scope: PhraseMatch[];
  populations: PopulationMatch[];
  categories: ClaimCategories;
  numbers: NumberMatch[];
  quotes: ExtractedQuote[];
  triggers: ClaimTrigger[];
  negatedLinks: PhraseMatch[];
  hasNegatedLink: boolean;
  hasCausal: boolean;
  hasUnhedgedCausal: boolean;
}

export interface DesignRule {
  key: string;
  label: string;
  shortLabel: string;
  phrases: string[];
  baseLevel: number;
  causalWith?: string[];
  supportMaxWithCausal?: number;
}

export interface DesignHit {
  key: string;
  label: string;
  shortLabel: string;
  baseLevel: number;
  hits: PhraseMatch[];
  randomized?: boolean;
}

export interface CaveatRule {
  key: string;
  label: string;
  phrases: string[];
  capLevel: number | null;
  blocksCausal: boolean;
}

export interface CaveatMatch {
  key: string;
  label: string;
  capLevel: number | null;
  blocksCausal: boolean;
  hits: PhraseMatch[];
}

export interface CaveatSummary {
  key: string;
  label: string;
  hits: PhraseMatch[];
}

export interface SourceSignal {
  start: number;
  end: number;
  surface: string;
  phrase?: string;
  kind: string;
  severity: Severity;
  label: string;
}

export interface SourceAnalysis {
  text: string;
  design: string;
  designLabel: string;
  designHit: DesignHit | null;
  supportLevel: number;
  canSupportCausal: boolean;
  sample: SampleInfo | null;
  sampleSize: number | null;
  sampleText: string | null;
  species: Species;
  speciesLabel: string;
  populations: PopulationMatch[];
  caveats: CaveatSummary[];
  caveatKeys: Set<string>;
  hasNoEffect: boolean;
  noEffectHits: PhraseMatch[];
  hasFinding: boolean;
  findingHits: PhraseMatch[];
  signals: SourceSignal[];
  randomized: boolean;
}

export interface AuditIssue {
  code: string;
  severity: Severity;
  title: string;
  detail: string;
  claimQuote: string;
  sourceQuote: string;
}

export interface SpanInput {
  start: number;
  end: number;
  kind?: string;
  label?: string;
  severity?: string;
}

export interface MergedSegment {
  type: string;
  text: string;
  label?: string;
  severity?: string;
}

export interface AuditResult {
  claim: ClaimAnalysis;
  source: SourceAnalysis;
  quotes: MatchedQuote[];
  issues: AuditIssue[];
  verdict: Verdict;
  gap: number;
  score: number;
  claimSegments: MergedSegment[];
  sourceSegments: MergedSegment[];
}

export interface RewriteEdit {
  from: string;
  to: string;
  why: string;
}

export interface Rewrite {
  sentence: string;
  edits: RewriteEdit[];
  caveat: string;
  supported: boolean;
}
