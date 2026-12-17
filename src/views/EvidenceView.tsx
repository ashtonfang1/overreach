import { ArchiveArt } from '../components/Art.tsx';
import { ArrowRight, Check } from '../components/Icons.tsx';
import { CITATIONS, EVIDENCE_LIMITS } from '../data/citations.ts';
import EVAL_RESULTS from '../data/eval-results.json';
import { PRACTICE_DISCLOSURE } from '../data/examples.ts';

const VERDICT_ORDER = [
  'Supported',
  'Supported with limits',
  'Needs hedging',
  'Needs a check',
  'Overreach',
  'Contradicts source',
  'Not enough evidence to tell'
] as const;

type EvalRow = {
  id: string;
  category: string;
  expected: string;
  predicted: string;
  pass: boolean;
  question: string;
  issueCodes: string[];
  score: number;
  gap: number;
  rewriteClean: boolean;
};

type VerdictTotal = { total: number; correct: number };

const evalRows = EVAL_RESULTS.results as EvalRow[];
const byVerdict = EVAL_RESULTS.byVerdict as Record<string, VerdictTotal>;

export default function EvidenceView() {
  const accuracyPct = Math.round(EVAL_RESULTS.accuracy * 100);
  const rows = VERDICT_ORDER.map((verdict) => ({
    verdict,
    ...(byVerdict[verdict] || { total: 0, correct: 0 })
  }));

  return (
    <div className="static-view">
      <section className="page-hero split-hero" aria-labelledby="evidence-title">
        <div className="page-art">
          <ArchiveArt />
        </div>
        <div className="page-hero-copy">
          <span className="chip">Evidence</span>
          <h1 id="evidence-title">Why calibrate a sentence?</h1>
          <p>
            Overstatement is common in science news, and it often starts before the reader reaches the paper. Two
            published studies document the pattern. Overreach is a small, local response to it.
          </p>
          <div className="hero-stats">
            <div className="hero-stat">
              <strong>29</strong>
              <span>labeled cases</span>
            </div>
            <div className="hero-stat">
              <strong>{EVAL_RESULTS.correct}</strong>
              <span>verdicts matched</span>
            </div>
            <div className="hero-stat">
              <strong>{accuracyPct}%</strong>
              <span>match on this set</span>
            </div>
          </div>
          <a href="#/calibrate" className="btn btn-primary">
            Try the check <ArrowRight size={18} />
          </a>
        </div>
      </section>

      <section aria-labelledby="studies-title">
        <div className="section-heading">
          <h2 id="studies-title">Two real studies</h2>
          <p className="panel-sub">Linked by DOI. Not practice data.</p>
        </div>
        <div className="study-grid">
          {CITATIONS.map((citation) => (
            <article className="panel study-tile" key={citation.id}>
              <div className="study-top">
                <span className="journal-badge">
                  {citation.journal} {citation.year}
                </span>
                <span className="chip chip-real">Real study</span>
              </div>
              <h3>{citation.title}</h3>
              <p className="citation-authors">{citation.authors}</p>
              <p className="citation-meta">
                {citation.journal}. {citation.year};{citation.volume}
                {citation.issue ? `(${citation.issue})` : ''}:{citation.pages}. doi:{citation.doi}
              </p>
              <div className="citation-section">
                <h4>What it found</h4>
                <p>{citation.finding}</p>
              </div>
              <div className="citation-section">
                <h4>Why it matters here</h4>
                <p>{citation.whyItMatters}</p>
              </div>
              <a href={citation.url} target="_blank" rel="noopener noreferrer" className="inline-link">
                Read the study at doi.org <ArrowRight size={14} />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="panel eval-panel" aria-labelledby="eval-title">
        <div className="panel-head">
          <div>
            <h2 id="eval-title">Rule check</h2>
            <p className="panel-sub">Results on the curated regression set</p>
          </div>
          <span className="chip">{EVAL_RESULTS.averageScore} average score</span>
        </div>

        <p className="eval-note">{EVAL_RESULTS.note} Every case and label is visible in the repository.</p>

        <ol className="eval-rows" aria-label="Verdict match by label">
          {rows.map((row) => {
            const share = row.total > 0 ? Math.round((row.correct / row.total) * 100) : 0;
            return (
              <li className="eval-row" key={row.verdict}>
                <span className="eval-label">{row.verdict}</span>
                <span className="eval-count">
                  {row.correct}/{row.total}
                </span>
                <span className="eval-pct">{share}%</span>
                <div className="bar-track" aria-hidden="true">
                  <div className="bar-fill" style={{ width: `${share}%` }} />
                </div>
              </li>
            );
          })}
        </ol>

        <details className="eval-details">
          <summary>See all {EVAL_RESULTS.total} labeled cases</summary>
          <div className="table-wrap">
            <table className="eval-table">
              <thead>
                <tr>
                  <th scope="col">Claim</th>
                  <th scope="col">Expected</th>
                  <th scope="col">Engine</th>
                  <th scope="col">Issues</th>
                </tr>
              </thead>
              <tbody>
                {evalRows.map((row) => (
                  <tr key={row.id}>
                    <td>{row.question}</td>
                    <td>{row.expected}</td>
                    <td>
                      <span className={row.pass ? 'eval-pass' : 'eval-fail'}>
                        {row.pass ? <Check size={14} /> : null}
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

      <div className="note-grid">
        <section className="panel note-tile" aria-labelledby="limits-title">
          <h2 id="limits-title">What Overreach cannot see</h2>
          <ul className="limit-list">
            {EVIDENCE_LIMITS.map((limit) => (
              <li key={limit}>{limit}</li>
            ))}
          </ul>
        </section>
        <section className="panel note-tile" aria-labelledby="practice-title">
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
