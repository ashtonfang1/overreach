import { verdictTone } from '../engine/audit.ts';
import type { AuditResult } from '../engine/types.ts';
import { VerdictArt } from './Art.tsx';

function verdictCopy(audit: AuditResult): { lead: string; detail: string } {
  const { verdict, gap, source } = audit;
  switch (verdict) {
    case 'Supported':
      return {
        lead: 'The wording fits what this passage supports.',
        detail:
          'Every strength cue stays inside the study design, the quote matches, and the passage can carry this sentence as written.'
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
        detail:
          'It does not describe a study design or report a finding. Paste the results passage or abstract you plan to cite.'
      };
  }
}

export default function ResultHero({ audit }: { audit: AuditResult }) {
  const tone = verdictTone(audit.verdict);
  const copy = verdictCopy(audit);
  const filled = Math.round(audit.score / 10);

  return (
    <section className={`panel result-hero tone-${tone}`} aria-labelledby="results-title">
      <div className="result-art">
        <VerdictArt tone={tone} verdict={audit.verdict} />
      </div>
      <div className="result-copy">
        <span className="chip chip-tone">Calibration result</span>
        <h2 id="results-title" className="verdict-title">
          {audit.verdict}
        </h2>
        <p className="verdict-lead">{copy.lead}</p>
        <p className="verdict-detail">{copy.detail}</p>
        <div className="score-row">
          <span className="score-big" aria-hidden="true">
            {audit.score}
            <span>/100</span>
          </span>
          <div className="score-rail-wrap">
            <div className="score-rail" role="img" aria-label={`Calibration score ${audit.score} out of 100`}>
              {Array.from({ length: 10 }, (_, index) => (
                <span key={index} className={index < filled ? 'score-block is-filled' : 'score-block'} />
              ))}
            </div>
            <span className="score-caption">Calibration score</span>
          </div>
        </div>
      </div>
    </section>
  );
}
