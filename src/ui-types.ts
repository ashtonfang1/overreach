import type { AuditResult, Rewrite, Verdict } from './engine/types.ts';

export type Route = 'calibrate' | 'evidence' | 'method';

export type RecentItem = {
  id: string;
  createdAt: number;
  claim: string;
  source: string;
  verdict: Verdict;
  score: number;
  gap: number;
};

export type ResultBundle = {
  audit: AuditResult;
  rewrite: Rewrite;
  note: string;
  exampleId: string | null;
  claimRaw: string;
  sourceRaw: string;
  ranAt: number;
};
