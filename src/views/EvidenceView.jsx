import { CITATIONS, EVIDENCE_LIMITS } from '../data/citations.js';
import { PRACTICE_DISCLOSURE } from '../data/examples.js';
import EVAL_RESULTS from '../data/eval-results.json';
import { ArrowRight, Check } from '../components/Icons.jsx';

const VERDICT_ORDER = [
  'Supported',
  'Supported with limits',
  'Needs hedging',
  'Needs a check',
  'Overreach',
  'Contradicts source',
  'Not enough evidence to tell'
];

export default function EvidenceView() {
  const accuracyPct = Math.round(EVAL_RESULTS.accuracy * 100);
  const rows = VERDICT_ORDER.map((verdict) => ({
    verdict,
    ...(EVAL_RESULTS.byVerdict[verdict] || { total: 0, correct: 0 })
  }));

  return (
    <div className="evidence-view">
      <section className="page-hero">
        <p className="eyebrow">Evidence</p>
        <h1>Why calibrate a sentence?</h1>
        <p>
          Overstatement is common in science news, and it often starts before the reader reaches the paper. Two published
          studies document the pattern. Overreach is a small, local response to it.
        </p>
      </section>

      <div className="evidence-grid">
        {CITATIONS.map((citation) => (
          <article className="card citation-card" key={citation.id}>
            <div className="citation-top">
              <span className="journal-badge">
                {citation.journal} {citation.year}
              </span>
              <span className="mono-tag">Real study</span>
            </div>
            <h2>{citation.title}</h2>
            <p className="citation-authors">{citation.authors}</p>
            <p className="citation-meta">
              {citation.journal}. {citation.year};{citation.volume}
              {citation.issue ? `(${citation.issue})` : ''}:{citation.pages}. doi:{citation.doi}
            </p>
            <div className="citation-section">
              <h3>What it found</h3>
              <p>{citation.finding}</p>
            </div>
            <div className="citation-section">
              <h3>Why it matters here</h3>
              <p>{citation.whyItMatters}</p>
            </div>
            <a href={citation.url} target="_blank" rel="noopener noreferrer" className="inline-link">
              Read the study at doi.org <ArrowRight size={14} />
            </a>
          </article>
        ))}
      </div>

      <section className="card eval-card" aria-labelledby="eval-title">
        <div className="eval-top">
          <div>
            <p className="eyebrow">Rule check</p>
            <h2 id="eval-title">Results on the curated regression set</h2>
          </div>
          <div className="eval-stats">
            <div className="eval-stat">
              <strong>{EVAL_RESULTS.total}</strong>
              <span>labeled cases</span>
            </div>
            <div className="eval-stat">
              <strong>{EVAL_RESULTS.correct}</strong>
              <span>verdicts matched</span>
            </div>
            <div className="eval-stat">
              <strong>{accuracyPct}%</strong>
              <span>match on this set</span>
            </div>
            <div className="eval-stat">
              <strong>{EVAL_RESULTS.averageScore}</strong>
              <span>average score</span>
            </div>
          </div>
        </div>

        <p className="eval-note">{EVAL_RESULTS.note} Every case and label is visible in the repository.</p>

        <div className="eval-table-wrap">
          <table className="eval-table">
            <thead>
              <tr>
                <th scope="col">Verdict label</th>
                <th scope="col">Cases</th>
                <th scope="col">Matched</th>
                <th scope="col">Share</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => {
                const share = row.total > 0 ? Math.round((row.correct / row.total) * 100) : 0;
                return (
                  <tr key={row.verdict}>
                    <td>
                      <strong>{row.verdict}</strong>
                    </td>
                    <td className="num">{row.total}</td>
                    <td className="num">{row.correct}</td>
                    <td>
                      <div className="eval-bar-cell">
                        <div className="bar-track" aria-hidden="true">
                          <div className="bar-fill" style={{ width: `${share}%` }} />
                        </div>
                        <span className="num eval-good">{share}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <details className="eval-details">
          <summary>See all {EVAL_RESULTS.total} labeled cases</summary>
          <div className="eval-table-wrap">
            <table className="eval-table eval-cases">
              <thead>
                <tr>
                  <th scope="col">Claim</th>
                  <th scope="col">Expected</th>
                  <th scope="col">Engine</th>
                  <th scope="col">Issues</th>
                </tr>
              </thead>
              <tbody>
                {EVAL_RESULTS.results.map((row) => (
                  <tr key={row.id}>
                    <td>{row.question}</td>
                    <td>{row.expected}</td>
                    <td>
                      <span className={row.pass ? 'eval-pass' : 'eval-fail'}>
                        {row.pass ? <Check size={13} /> : null}
                        {row.predicted}
                      </span>
                    </td>
                    <td className="code-list">{row.issueCodes.length > 0 ? row.issueCodes.join(', ') : 'none'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </section>

      <div className="evidence-limits-grid">
        <section className="card limits-card" aria-labelledby="limits-title">
          <p className="eyebrow">Read this first</p>
          <h2 id="limits-title">What Overreach cannot see</h2>
          <ul className="limit-list">
            {EVIDENCE_LIMITS.map((limit) => (
              <li key={limit}>{limit}</li>
            ))}
          </ul>
        </section>
        <section className="card practice-note-card" aria-labelledby="practice-title">
          <p className="eyebrow">Data honesty</p>
          <h2 id="practice-title">Practice data vs real citations</h2>
          <p>{PRACTICE_DISCLOSURE}</p>
          <p>
            The two studies on this page are real and linked by DOI. The numbers in the practice examples and the
            regression set are made up for testing and are never presented as findings.
          </p>
        </section>
      </div>
    </div>
  );
}
