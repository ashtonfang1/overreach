export default function ScanPanel() {
  return (
    <section className="scan-panel panel" role="status" aria-live="polite" aria-atomic="true">
      <div className="scan-visual" aria-hidden="true">
        <span className="scan-ring scan-ring-one" />
        <span className="scan-ring scan-ring-two" />
        <span className="scan-lens" />
        <span className="scan-line" />
      </div>
      <div className="scan-copy">
        <h2>Reading the claim</h2>
        <p>Comparing wording with what the passage can carry.</p>
        <div className="scan-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </div>
    </section>
  );
}
