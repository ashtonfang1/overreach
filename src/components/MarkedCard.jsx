import HighlightedText from './HighlightedText.jsx';

export default function MarkedCard({ audit }) {
  return (
    <section className="card marked-card" aria-labelledby="marked-title">
      <div className="section-head">
        <div>
          <p className="eyebrow">What the engine saw</p>
          <h3 id="marked-title">Marked-up text</h3>
        </div>
        <span className="soft-note">Hover or tap a marked phrase for its label.</span>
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
