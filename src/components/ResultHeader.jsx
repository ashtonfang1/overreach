import { verdictTone } from '../engine/audit.js';

function verdictCopy(audit) {
  const { verdict, gap, source } = audit;
  switch (verdict) {
    case 'Supported':
      return {
        lead: 'The wording fits what this passage supports.',
        detail: 'Every strength cue stays inside the study design, the quote matches, and the passage can carry this sentence as written.'
      };
    case 'Supported with limits':
      return {
        lead: 'The wording fits the passage. Keep its limits in view.',
        detail:
          source.caveats.length > 0
            ? 'No phrase overreaches. The passage names limits you should keep beside the claim.'
            : 'No phrase overreaches. One study is still one study, so keep its design and sample in view.'
      };
    case 'Needs hedging':
      if (gap > 0) {
        return {
          lead: 'One phrase is a level stronger than the passage supports.',
          detail: 'A small change in wording closes the gap without losing the point.'
        };
      }
      return {
        lead: 'A few words reach past what the study can cover.',
        detail: 'The core claim fits, but the marked wording needs a narrower scope or a careful check.'
      };
    case 'Needs a check':
      return {
        lead: 'The core wording fits. One detail needs a check first.',
        detail: 'Check the marked detail against the full paper before you cite it.'
      };
    case 'Overreach':
      if (gap >= 2) {
        return {
          lead: `The sentence is ${gap} levels stronger than the passage supports.`,
          detail: 'The study can carry a more careful version. Read the marked cues and the draft rewrite.'
        };
      }
      return {
        lead: 'A marked phrase goes past what the study can support.',
        detail: 'At least one wording cue claims more than the design, sample, or quote can carry.'
      };
    case 'Contradicts source':
      return {
        lead: 'The passage points the other way.',
        detail: 'It reports no significant effect or association, while the claim says there is one.'
      };
    default:
      return {
        lead: 'The passage gives nothing to calibrate against.',
        detail: 'It does not describe a study design or report a finding. Paste the results passage or abstract you plan to cite.'
      };
  }
}

export default function ResultHeader({ audit }) {
  const tone = verdictTone(audit.verdict);
  const copy = verdictCopy(audit);

  return (
    <section className={`card verdict-card tone-${tone}`} aria-labelledby="results-title">
      <div className="verdict-main">
        <p className="eyebrow">Calibration result</p>
        <div className="verdict-line">
          <span className="verdict-badge">{audit.verdict}</span>
          <span className="verdict-score-inline">score {audit.score}/100</span>
        </div>
        <h2 id="results-title" className="verdict-lead">
          {copy.lead}
        </h2>
        <p className="verdict-detail">{copy.detail}</p>
      </div>
      <div
        className="score-ring"
        style={{ '--score': audit.score }}
        role="img"
        aria-label={`Calibration score ${audit.score} out of 100`}
      >
        <div className="score-inner">
          <span className="score-num">{audit.score}</span>
          <span className="score-label">
            calibration
            <br />
            score
          </span>
        </div>
      </div>
    </section>
  );
}
