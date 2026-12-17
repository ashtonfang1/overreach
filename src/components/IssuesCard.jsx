import { Check } from './Icons.jsx';

const SEVERITY_LABEL = { high: 'High', medium: 'Medium', low: 'Low' };

export default function IssuesCard({ audit }) {
  const { issues } = audit;
  return (
    <section className="card issues-card" aria-labelledby="issues-title">
      <div className="section-head">
        <div>
          <p className="eyebrow">What pulls the sentence up</p>
          <h3 id="issues-title">Why this verdict</h3>
        </div>
        <span className="count-pill">
          {issues.length} {issues.length === 1 ? 'issue' : 'issues'}
        </span>
      </div>

      {issues.length === 0 ? (
        <div className="clean-state">
          <span className="clean-mark" aria-hidden="true">
            <Check size={18} />
          </span>
          <div>
            <strong>No wording mismatch found.</strong>
            <p>The passage can carry this sentence as written. Keep the study limits in view.</p>
          </div>
        </div>
      ) : (
        <ol className="issue-list">
          {issues.map((issue, index) => (
            <li key={`${issue.code}-${index}`} className={`issue issue-${issue.severity}`}>
              <div className="issue-top">
                <span className={`sev sev-${issue.severity}`}>{SEVERITY_LABEL[issue.severity] || issue.severity}</span>
                <h4>{issue.title}</h4>
              </div>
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
          ))}
        </ol>
      )}
    </section>
  );
}
