import { LEVEL_DESCRIPTIONS, LEVEL_LABELS } from '../engine/lexicon.ts';
import type { AuditResult } from '../engine/types.ts';

const LEVELS = [1, 2, 3, 4, 5] as const;

export default function CalibrationLadder({ audit }: { audit: AuditResult }) {
  const { claim, source } = audit;
  const signedGap = claim.level - source.supportLevel;
  const gap = Math.max(0, signedGap);

  let gapLabel = 'No gap: claim and passage sit together';
  if (signedGap > 0) gapLabel = `Gap: ${signedGap} level${signedGap === 1 ? '' : 's'} above the evidence`;
  else if (signedGap < 0) gapLabel = 'No gap: claim is even more cautious';

  const ariaLabel = `Strength ladder. Claim at level ${claim.level}, ${LEVEL_LABELS[claim.level]}. Passage supports level ${source.supportLevel}, ${LEVEL_LABELS[source.supportLevel]}. ${gapLabel}.`;

  return (
    <section className="panel ladder-panel" aria-labelledby="ladder-title">
      <div className="panel-head">
        <div>
          <h3 id="ladder-title">Strength ladder</h3>
          <p className="panel-sub">How strong each sentence is</p>
        </div>
        <span className={`gap-chip${gap > 0 ? ' is-gap' : ''}`}>{gapLabel}</span>
      </div>

      <p className="sr-only">{ariaLabel}</p>

      <div className="ladder-desktop" aria-hidden="true">
        <div className="ladder-pins">
          {LEVELS.map((n) => (
            <div key={n} className="ladder-pin-cell">
              {claim.level === n && <span className="pin pin-claim">Your sentence</span>}
            </div>
          ))}
        </div>
        <div className="ladder-rungs">
          {LEVELS.map((n) => {
            const isClaim = claim.level === n;
            const isSource = source.supportLevel === n;
            return (
              <div key={n} className={`rung${isClaim ? ' is-claim' : ''}${isSource ? ' is-source' : ''}`}>
                <span className="rung-num">{n}</span>
                <span className="rung-name">{LEVEL_LABELS[n]}</span>
                <span className="rung-desc">{LEVEL_DESCRIPTIONS[n]}</span>
              </div>
            );
          })}
        </div>
        <div className="ladder-pins">
          {LEVELS.map((n) => (
            <div key={n} className="ladder-pin-cell">
              {source.supportLevel === n && <span className="pin pin-source">Passage supports</span>}
            </div>
          ))}
        </div>
      </div>

      <ol className="ladder-mobile" aria-hidden="true">
        {LEVELS.map((n) => (
          <li
            key={n}
            className={`mobile-rung${claim.level === n ? ' is-claim' : ''}${source.supportLevel === n ? ' is-source' : ''}`}
          >
            <span className="rung-num">{n}</span>
            <div className="mobile-rung-body">
              <span className="rung-name">{LEVEL_LABELS[n]}</span>
              <span className="rung-desc">{LEVEL_DESCRIPTIONS[n]}</span>
              <span className="mobile-pins">
                {claim.level === n && <span className="pin pin-claim">Your sentence</span>}
                {source.supportLevel === n && <span className="pin pin-source">Passage supports</span>}
              </span>
            </div>
          </li>
        ))}
      </ol>

      <div className="ladder-summary">
        <span className="legend-item">
          <i className="dot dot-claim" />
          Your sentence at <strong>{LEVEL_LABELS[claim.level]}</strong>
        </span>
        <span className="legend-item">
          <i className="dot dot-source" />
          Passage supports <strong>{LEVEL_LABELS[source.supportLevel]}</strong>
        </span>
      </div>
    </section>
  );
}
