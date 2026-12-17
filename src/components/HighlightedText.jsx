function swatchClass(type) {
  if (type === 'certainty' || type === 'causal' || type === 'scope') return 'sw-claim';
  if (type === 'hedged-causal' || type === 'association' || type === 'hedge' || type === 'number') return 'sw-amber';
  if (type.startsWith('population')) return 'sw-pop';
  if (type === 'quote') return 'sw-quote';
  if (type === 'design' || type === 'sample') return 'sw-source';
  if (type === 'caveat' || type === 'no-effect') return 'sw-caveat';
  return 'sw-finding';
}

export default function HighlightedText({ segments, emptyText = 'No cues marked in this text.' }) {
  const marks = segments.filter((segment) => segment.type !== 'text');
  if (marks.length === 0) {
    return <p className="marked-empty">{emptyText}</p>;
  }

  const seen = new Map();
  for (const mark of marks) {
    const label = mark.label || mark.type;
    if (!seen.has(label)) seen.set(label, mark.type);
  }

  return (
    <div>
      <div className="marked-body">
        <p className="marked-text">
          {segments.map((segment, index) =>
            segment.type === 'text' ? (
              <span key={index}>{segment.text}</span>
            ) : (
              <mark
                key={index}
                className={`hl hl-${segment.type.replace(/_/g, '-')}`}
                title={segment.label || segment.type}
              >
                {segment.text}
              </mark>
            )
          )}
        </p>
      </div>
      <div className="hl-legend" aria-label="Marked phrase labels">
        {[...seen.entries()].map(([label, type]) => (
          <span className="legend-item" key={label}>
            <span className={`legend-swatch ${swatchClass(type)}`} />
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}
