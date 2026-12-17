// Evidence note builder. Produces a copyable Markdown note.

import { LEVEL_LABELS } from './lexicon.ts';
import type { AuditResult, Rewrite } from './types.ts';

function clip(text: unknown, limit = 72): string {
  const value = String(text || '')
    .replace(/\s+/g, ' ')
    .trim();
  return value.length > limit ? `${value.slice(0, limit - 1)}...` : value;
}

export function buildEvidenceNote(audit: AuditResult, rewrite: Rewrite): string {
  const { claim, source, issues, verdict, gap, score } = audit;
  const lines: string[] = [];
  lines.push(`## Evidence note: ${clip(claim.text)}`);
  lines.push('');
  lines.push(`**Verdict:** ${verdict}`);
  lines.push(`**Calibration score:** ${score}/100`);
  lines.push(`**Claim strength:** ${claim.level}/5, ${LEVEL_LABELS[claim.level]}`);
  lines.push(`**Source support:** ${source.supportLevel}/5, ${LEVEL_LABELS[source.supportLevel]}`);
  lines.push(
    `**Gap:** ${gap} level${gap === 1 ? '' : 's'}${gap > 0 ? ' above the evidence' : ' (wording fits or is more cautious)'}`
  );
  lines.push(`**Study design:** ${source.designLabel}`);
  lines.push(`**Sample:** ${source.sampleText || 'not stated in the passage'}`);
  lines.push('');

  if (issues.length > 0) {
    lines.push('### What to fix');
    for (const issue of issues) {
      lines.push(`- **${issue.title}** (${issue.severity}): ${issue.detail}`);
    }
    lines.push('');
  } else {
    lines.push('### What to fix');
    lines.push('- No wording mismatch found in this passage.');
    lines.push('');
  }

  lines.push('### Calibrated wording');
  lines.push(`> ${rewrite.sentence}`);
  lines.push('');
  lines.push(`_${rewrite.caveat}_`);
  lines.push('');

  if (rewrite.edits.length > 0) {
    lines.push('### Edits and reasons');
    for (const edit of rewrite.edits) {
      lines.push(`- \`${edit.from}\` -> \`${edit.to}\`: ${edit.why}`);
    }
    lines.push('');
  }

  if (source.caveats.length > 0) {
    lines.push('### Limits the passage admits');
    for (const caveat of source.caveats) {
      lines.push(`- ${caveat.label}`);
    }
    lines.push('');
  }

  lines.push('### Source passage');
  lines.push(`> ${source.text.replace(/\s+/g, ' ').trim()}`);
  lines.push('');
  lines.push(
    '_Generated locally by Overreach. This note checks wording against the pasted passage. It is not a truth verdict._'
  );
  return lines.join('\n');
}
