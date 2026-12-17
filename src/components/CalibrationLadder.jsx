import { LEVEL_DESCRIPTIONS, LEVEL_LABELS } from '../engine/lexicon.js';

const LEVELS = [1, 2, 3, 4, 5];

export default function CalibrationLadder({ audit }) {
  const { claim, source } = audit;
  const signedGap = claim.level - source.supportLevel;
  const gap = Math.max(0, signedGap);

  let gapLabel = 'No gap: claim and passage sit together';
  if (signedGap > 0) gapLabel = `Gap: ${signedGap} level${signedGap === 1 ? '' : 's'} above the evidence`;
  else if (signedGap < 0) gapLabel = 'No gap: claim is even more cautious';

  const ariaLabel = `Strength ladder. Claim at level ${claim.level}, ${LEVEL_LABELS[claim.level]}. Passage supports level ${source.supportLevel}, ${LEVEL_LABELS[source.supportLevel]}. ${gapLabel}.`;

  return (
    <section className="card ladder-card" aria-labelledby="ladder-title">
      <div className="section-head">
        <div>
          <p className="eyebrow">Strength ladder</p>
          <h3 id="ladder-title">How strong each sentence is</h3>
        </div>
        <div className="ladder-legend" aria-hidden="true">
          <span className="legend-dot claim" />
          <span>Claim</span>
          <span className="legend-dot source" />
          <span>Passage supports</span>
        </div>
      </div>

      <div className="ladder" role="img" aria-label={ariaLabel}>
        <div className="ladder-row ladder-row-claim">
          {LEVELS.map((n) => (
            <div className="ladder-cell" key={n}>
              {claim.level === n && (
                <span className="pin pin-claim">
                  <span className="pin-tag">Claim</span>
                  {LEVEL_LABELS[n]}
                </span>
              )}
            </div>
          ))}
        </div>

        <div className="ladder-track">
          {LEVELS.map((n) => {
            const isClaim = claim.level === n;
            const isSource = source.supportLevel === n;
            return (
              <div
                key={n}
                className={`rung${isClaim ? ' rung-claim' : ''}${isSource ? ' rung-source' : ''}`}
              >
                <span className="rung-num">{n}</span>
                <span className="rung-name">{LEVEL_LABELS[n]}</span>
                <span className="rung-desc">{LEVEL_DESCRIPTIONS[n]}</span>
                <span className="rung-mobile-pins">
                  {isClaim && <span className="pin pin-claim pin-small">Claim</span>}
                  {isSource && <span className="pin pin-source pin-small">Source</span>}
                </span>
              </div>
            );
          })}
        </div>

        <div className="ladder-row ladder-row-source">
          {LEVELS.map((n) => (
            <div className="ladder-cell" key={n}>
              {source.supportLevel === n && (
                <span className="pin pin-source">
                  <span className="pin-tag">Source</span>
                  {LEVEL_LABELS[n]}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="ladder-summary">
        <span>
          <i className="dot dot-claim" />
          Claim at <strong>{claim.level}/5 {LEVEL_LABELS[claim.level]}</strong>
        </span>
        <span>
          <i className="dot dot-source" />
          Passage supports <strong>{source.supportLevel}/5 {LEVEL_LABELS[source.supportLevel]}</strong>
        </span>
        <span className={`gap-chip ${gap > 0 ? '' : 'gap-ok'}`}>{gapLabel}</span>
      </div>
    </section>
  );
}
