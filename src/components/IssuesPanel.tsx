import type { AuditIssue, AuditResult } from '../engine/types.ts';
import { AlertTriangle, Check, Hash, Info, LayersIcon, Quote, ScaleIcon, Spark, Users } from './Icons.tsx';

const SEVERITY_LABEL: Record<string, string> = { high: 'High', medium: 'Medium', low: 'Low' };

function IssueIcon({ code }: { code: string }) {
  if (code === 'CAUSAL_OVERREACH' || code === 'CONTRADICTS_SOURCE') return <ScaleIcon size={20} />;
  if (code === 'POPULATION_LEAP' || code === 'SCOPE_OVERREACH') return <Users size={20} />;
  if (code.startsWith('QUOTE')) return <Quote size={20} />;
  if (code.startsWith('NUMBER')) return <Hash size={20} />;
  if (code === 'CERTAINTY_OVERREACH') return <Spark size={20} />;
  if (code === 'DESIGN_UNCLEAR') return <LayersIcon size={20} />;
  if (code === 'SOURCE_UNCLEAR') return <Info size={20} />;
  return <AlertTriangle size={20} />;
}

function IssueTile({ issue, index }: { issue: AuditIssue; index: number }) {
  return (
    <li className={`issue-tile is-${issue.severity}`}>
      <div className="issue-top">
        <span className="issue-icon">
          <IssueIcon code={issue.code} />
        </span>
        <span className={`sev sev-${issue.severity}`}>{SEVERITY_LABEL[issue.severity] || issue.severity}</span>
        <span className="issue-index">{String(index + 1).padStart(2, '0')}</span>
      </div>
      <h4>{issue.title}</h4>
      <p>{issue.detail}</p>
      {(issue.claimQuote || issue.sourceQuote) && (
        <dl className="issue-quotes">
          {issue.claimQuote && (
            <div>
              <dt>In the claim</dt>
              <dd>&ldquo;{issue.claimQuote}&rdquo;</dd>
            </div>
          )}
          {issue.sourceQuote && (
            <div>
              <dt>In the passage</dt>
              <dd>&ldquo;{issue.sourceQuote}&rdquo;</dd>
            </div>
          )}
        </dl>
      )}
    </li>
  );
}

export default function IssuesPanel({ audit }: { audit: AuditResult }) {
  const { issues } = audit;
  return (
    <section className="panel issues-panel" aria-labelledby="issues-title">
      <div className="panel-head">
        <div>
          <h3 id="issues-title">Why this verdict</h3>
          <p className="panel-sub">
            {issues.length === 0
              ? 'No mismatch found'
              : `${issues.length} pull${issues.length === 1 ? '' : 's'} the sentence up`}
          </p>
        </div>
        <span className="count-pill">{issues.length}</span>
      </div>

      {issues.length === 0 ? (
        <div className="clean-state">
          <span className="clean-mark" aria-hidden="true">
            <Check size={26} />
          </span>
          <div>
            <strong>No wording mismatch found.</strong>
            <p>The passage can carry this sentence as written. Keep the study limits in view.</p>
          </div>
        </div>
      ) : (
        <ol className="issue-grid">
          {issues.map((issue, index) => (
            <IssueTile key={`${issue.code}-${index}`} issue={issue} index={index} />
          ))}
        </ol>
      )}
    </section>
  );
}
