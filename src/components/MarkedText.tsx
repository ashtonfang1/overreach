import type { AuditResult } from '../engine/types.ts';
import HighlightedText from './HighlightedText.tsx';

export default function MarkedText({ audit }: { audit: AuditResult }) {
  return (
    <section className="panel marked-panel" aria-labelledby="marked-title">
      <div className="panel-head">
        <div>
          <h3 id="marked-title">What the engine saw</h3>
          <p className="panel-sub">Tap or hover a marked phrase for its label</p>
        </div>
      </div>
      <div className="marked-grid">
        <div className="marked-pane">
          <h4>Your sentence</h4>
          <HighlightedText segments={audit.claimSegments} emptyText="No wording cues marked in the claim." />
        </div>
        <div className="marked-pane">
          <h4>Source passage</h4>
          <HighlightedText segments={audit.sourceSegments} emptyText="No study cues marked in the passage." />
        </div>
      </div>
    </section>
  );
}
